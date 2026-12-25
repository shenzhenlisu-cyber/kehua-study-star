import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import compression from 'compression';
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));

if (!getApps().length) {
  initializeApp({
    credential: applicationDefault(),
    projectId: firebaseConfig.projectId
  });
}

const firestoreDb = getFirestore(firebaseConfig.firestoreDatabaseId);
const WORKSPACE_COLLECTION = 'sharedWorkspaces';
const LEARNER_DOC_ID = 'li-jiaying';

const EXPECTED_PASSCODE = (process.env.ACCESS_PASSCODE || '6005').trim();

const VALID_GRADES = new Set(['g5', 'g6', 'g7', 'g8', 'g9', 'g10', 'g11', 'g12']);
const VALID_SUBJECTS = new Set([
  'chinese', 'math', 'english', 'morality',
  'science', 'physics', 'chemistry', 'biology'
]);
const VALID_STAGES = new Set(['diagnostic', 'quiz', 'correction', 'retest', 'mastered']);
const STATUS_RANK = { unstarted: 0, red: 1, yellow: 2, green: 3 };

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getChinaDateStr(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return formatter.format(date);
}

function computeStreakDays(activeDates) {
  const unique = Array.from(new Set(activeDates || [])).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  if (unique.length === 0) return 1;
  let streak = 1;
  for (let i = unique.length - 1; i > 0; i -= 1) {
    const curr = new Date(`${unique[i]}T00:00:00Z`).getTime();
    const prev = new Date(`${unique[i - 1]}T00:00:00Z`).getTime();
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      break;
    }
  }
  return Math.max(1, streak);
}

function clampInt(val, min, max, fallback = min) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function cleanStr(val, maxLen, fallback = '') {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function cleanIso(val, fallback) {
  if (typeof val === 'string' && val.length >= 19 && val.length <= 40 && !Number.isNaN(Date.parse(val))) {
    return val;
  }
  return fallback;
}

function createDefaultWorkspace() {
  const now = new Date().toISOString();
  const today = getChinaDateStr();
  return {
    learnerId: LEARNER_DOC_ID,
    profile: {
      studentName: '李嘉英',
      schoolName: '深圳市南山区南外集团科华学校',
      currentGradeId: 'g5',
      currentSubjectId: 'math',
      preferenceUpdatedAt: now,
      totalXp: 0,
      streakDays: 1,
      activeDates: [today],
      completedNodesCount: 0,
      updatedAt: now
    },
    progressMap: {},
    mistakesMap: {},
    logs: [],
    studiedSchools: {},
    revision: 1,
    serverUpdatedAt: now
  };
}

function formatWorkspaceResponse(ws) {
  const mistakes = Object.values(ws.mistakesMap || {}).sort((a, b) =>
    String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
  );
  const logs = Array.isArray(ws.logs) ? ws.logs : [];
  const studiedSchoolIds = {};
  for (const [sid, entry] of Object.entries(ws.studiedSchools || {})) {
    if (entry && entry.studied) studiedSchoolIds[sid] = true;
  }
  return {
    ok: true,
    revision: ws.revision || 1,
    serverUpdatedAt: ws.serverUpdatedAt || new Date().toISOString(),
    profile: ws.profile,
    progressMap: ws.progressMap || {},
    mistakes,
    logs,
    studiedSchoolIds
  };
}

function mergeWorkspaceState(existing, payload) {
  const now = new Date().toISOString();
  const today = getChinaDateStr();
  const base = existing && existing.profile ? existing : createDefaultWorkspace();

  const nextProgressMap = { ...(base.progressMap || {}) };
  const incomingProgress = payload && typeof payload.progressUpdates === 'object' && payload.progressUpdates !== null
    ? payload.progressUpdates
    : {};

  for (const [rawNodeId, rawItem] of Object.entries(incomingProgress)) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const nodeId = cleanStr(rawItem.nodeId || rawNodeId, 80);
    if (!nodeId || !VALID_GRADES.has(rawItem.gradeId) || !VALID_SUBJECTS.has(rawItem.subjectId)) {
      continue;
    }
    const incomingStatus = rawItem.status in STATUS_RANK ? rawItem.status : 'unstarted';
    const prev = nextProgressMap[nodeId];
    const incomingUpdatedAt = cleanIso(rawItem.updatedAt, now);

    if (!prev) {
      nextProgressMap[nodeId] = {
        ownerId: LEARNER_DOC_ID,
        nodeId,
        gradeId: rawItem.gradeId,
        subjectId: rawItem.subjectId,
        status: incomingStatus,
        currentStep: clampInt(rawItem.currentStep, 1, 6, 1),
        stars: clampInt(rawItem.stars, 0, 3, 0),
        diagnosticScore: clampInt(rawItem.diagnosticScore, 0, 100, 0),
        firstQuizScore: clampInt(rawItem.firstQuizScore, 0, 100, 0),
        retestScore: clampInt(rawItem.retestScore, 0, 100, 0),
        attempts: clampInt(rawItem.attempts, 1, 1000, 1),
        updatedAt: incomingUpdatedAt
      };
    } else {
      const prevRank = STATUS_RANK[prev.status] ?? 0;
      const incRank = STATUS_RANK[incomingStatus] ?? 0;
      const mergedStatus = incRank >= prevRank ? incomingStatus : prev.status;
      const isNewer = incomingUpdatedAt >= (prev.updatedAt || '');
      const nextAttempts = rawItem.incrementAttempt
        ? clampInt((prev.attempts || 0) + 1, 1, 1000, 1)
        : Math.max(prev.attempts || 0, clampInt(rawItem.attempts, 0, 1000, 0));

      nextProgressMap[nodeId] = {
        ...prev,
        status: mergedStatus,
        currentStep: Math.max(prev.currentStep || 1, clampInt(rawItem.currentStep, 1, 6, 1)),
        stars: Math.max(prev.stars || 0, clampInt(rawItem.stars, 0, 3, 0)),
        diagnosticScore: Math.max(prev.diagnosticScore || 0, clampInt(rawItem.diagnosticScore, 0, 100, 0)),
        firstQuizScore: Math.max(prev.firstQuizScore || 0, clampInt(rawItem.firstQuizScore, 0, 100, 0)),
        retestScore: Math.max(prev.retestScore || 0, clampInt(rawItem.retestScore, 0, 100, 0)),
        attempts: nextAttempts,
        updatedAt: isNewer ? incomingUpdatedAt : prev.updatedAt
      };
    }
  }

  // Merge mistake cards by Last-Write-Wins timestamp per (nodeId__questionId)
  const nextMistakesMap = { ...(base.mistakesMap || {}) };
  const incomingMistakes = Array.isArray(payload?.mistakeUpdates) ? payload.mistakeUpdates : [];
  for (const rawCard of incomingMistakes) {
    if (!rawCard || typeof rawCard !== 'object') continue;
    const nodeId = cleanStr(rawCard.nodeId, 80);
    const questionId = cleanStr(rawCard.questionId, 64);
    if (!nodeId || !questionId || !VALID_GRADES.has(rawCard.gradeId) || !VALID_SUBJECTS.has(rawCard.subjectId)) {
      continue;
    }
    const key = `${nodeId}__${questionId}`;
    const incomingUpdatedAt = cleanIso(rawCard.updatedAt, now);
    const prev = nextMistakesMap[key];
    if (!prev || incomingUpdatedAt >= (prev.updatedAt || '')) {
      nextMistakesMap[key] = {
        id: key,
        ownerId: LEARNER_DOC_ID,
        nodeId,
        gradeId: rawCard.gradeId,
        subjectId: rawCard.subjectId,
        nodeTitle: cleanStr(rawCard.nodeTitle, 120, prev?.nodeTitle || nodeId),
        questionId,
        prompt: cleanStr(rawCard.prompt, 600, prev?.prompt || ''),
        wrongAnswer: cleanStr(rawCard.wrongAnswer, 300, prev?.wrongAnswer || ''),
        correctAnswer: cleanStr(rawCard.correctAnswer, 300, prev?.correctAnswer || ''),
        errorTag: cleanStr(rawCard.errorTag, 60, prev?.errorTag || '知识点薄弱'),
        explanation: cleanStr(rawCard.explanation, 800, prev?.explanation || ''),
        resolved: Boolean(rawCard.resolved),
        updatedAt: incomingUpdatedAt
      };
    }
  }

  // Keep latest 200 mistake cards to bound document size
  const mistakeEntries = Object.entries(nextMistakesMap).sort((a, b) =>
    String(b[1].updatedAt || '').localeCompare(String(a[1].updatedAt || ''))
  );
  const boundedMistakesMap = Object.fromEntries(mistakeEntries.slice(0, 200));

  // Deduplicate & merge study logs by id, summing XP only for genuinely new log IDs
  const existingLogs = Array.isArray(base.logs) ? base.logs : [];
  const logById = new Map();
  for (const item of existingLogs) {
    if (item && item.id) logById.set(item.id, item);
  }

  let xpAddedFromNewLogs = 0;
  let hadLearningActivity = false;
  const incomingLogs = Array.isArray(payload?.newLogs) ? payload.newLogs : [];
  for (const rawLog of incomingLogs) {
    if (!rawLog || typeof rawLog !== 'object') continue;
    const logId = cleanStr(rawLog.id, 96);
    const nodeId = cleanStr(rawLog.nodeId, 80);
    if (
      !logId ||
      !nodeId ||
      !VALID_GRADES.has(rawLog.gradeId) ||
      !VALID_SUBJECTS.has(rawLog.subjectId) ||
      !VALID_STAGES.has(rawLog.stage)
    ) {
      continue;
    }
    if (!logById.has(logId)) {
      const xpEarned = clampInt(rawLog.xpEarned, 0, 1000, 0);
      const entry = {
        id: logId,
        ownerId: LEARNER_DOC_ID,
        gradeId: rawLog.gradeId,
        subjectId: rawLog.subjectId,
        nodeId,
        nodeTitle: cleanStr(rawLog.nodeTitle, 120, nodeId),
        stage: rawLog.stage,
        score: clampInt(rawLog.score, 0, 100, 0),
        xpEarned,
        createdAt: cleanIso(rawLog.createdAt, now)
      };
      logById.set(logId, entry);
      xpAddedFromNewLogs += xpEarned;
      hadLearningActivity = true;
    }
  }

  const mergedLogs = Array.from(logById.values())
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
    .slice(0, 60);

  // Merge Top 30 studied schools by Last-Write-Wins per schoolId
  const nextStudiedSchools = { ...(base.studiedSchools || {}) };
  const incomingSchools = payload && typeof payload.studiedSchoolsUpdates === 'object' && payload.studiedSchoolsUpdates !== null
    ? payload.studiedSchoolsUpdates
    : {};
  for (const [rawSchoolId, rawState] of Object.entries(incomingSchools)) {
    const sid = cleanStr(rawSchoolId, 64);
    if (!sid || !rawState || typeof rawState !== 'object') continue;
    const incomingUpdatedAt = cleanIso(rawState.updatedAt, now);
    const prev = nextStudiedSchools[sid];
    if (!prev || incomingUpdatedAt >= (prev.updatedAt || '')) {
      nextStudiedSchools[sid] = {
        studied: Boolean(rawState.studied),
        updatedAt: incomingUpdatedAt
      };
    }
  }

  // Merge preferences (latest timestamp wins)
  const prevProfile = base.profile || createDefaultWorkspace().profile;
  let currentGradeId = prevProfile.currentGradeId || 'g5';
  let currentSubjectId = prevProfile.currentSubjectId || 'math';
  let preferenceUpdatedAt = prevProfile.preferenceUpdatedAt || prevProfile.updatedAt || now;

  if (payload?.preferenceUpdate && typeof payload.preferenceUpdate === 'object') {
    const prefTs = cleanIso(payload.preferenceUpdate.updatedAt, now);
    if (prefTs >= preferenceUpdatedAt) {
      if (VALID_GRADES.has(payload.preferenceUpdate.currentGradeId)) {
        currentGradeId = payload.preferenceUpdate.currentGradeId;
      }
      if (VALID_SUBJECTS.has(payload.preferenceUpdate.currentSubjectId)) {
        currentSubjectId = payload.preferenceUpdate.currentSubjectId;
      }
      preferenceUpdatedAt = prefTs;
    }
  }

  const activeDatesSet = new Set(Array.isArray(prevProfile.activeDates) ? prevProfile.activeDates : [today]);
  if (hadLearningActivity || Object.keys(incomingProgress).length > 0) {
    activeDatesSet.add(today);
  }
  const activeDates = Array.from(activeDatesSet).sort().slice(-365);

  const completedNodesCount = Object.values(nextProgressMap).filter(
    (p) => p && p.status === 'green'
  ).length;
  const totalXp = clampInt((prevProfile.totalXp || 0) + xpAddedFromNewLogs, 0, 1000000, 0);

  return {
    learnerId: LEARNER_DOC_ID,
    profile: {
      studentName: '李嘉英',
      schoolName: '深圳市南山区南外集团科华学校',
      currentGradeId,
      currentSubjectId,
      preferenceUpdatedAt,
      totalXp,
      streakDays: computeStreakDays(activeDates),
      activeDates,
      completedNodesCount,
      updatedAt: now
    },
    progressMap: nextProgressMap,
    mistakesMap: boundedMistakesMap,
    logs: mergedLogs,
    studiedSchools: nextStudiedSchools,
    legacyMigratedAt: base.legacyMigratedAt || null,
    revision: (base.revision || 0) + 1,
    serverUpdatedAt: now
  };
}

const LEGACY_NODE_ID_ALIASES = {
  'g5-english-1': 'g5-en-u1',
  'g5-english-2': 'g5-en-u2',
  'g5-english-m3': 'g5-en-guide-u6',
  'g5-english-m4': 'g5-en-u6'
};

async function recoverLegacyFirestoreData() {
  const [collections, profilesSnap, progressSnap, mistakesSnap, logsSnap] = await Promise.all([
    firestoreDb.listCollections(),
    firestoreDb.collection('studentProfiles').get(),
    firestoreDb.collection('knowledgeProgress').get(),
    firestoreDb.collection('mistakeCards').get(),
    firestoreDb.collection('studyLogs').get()
  ]);

  const collectionsFound = collections.map((c) => c.id);
  const progressUpdates = {};
  let maxLegacyXp = 0;
  let maxLegacyStreak = 1;
  let latestPref = null;

  profilesSnap.forEach((docSnap) => {
    const d = docSnap.data() || {};
    maxLegacyXp = Math.max(maxLegacyXp, clampInt(d.totalXp, 0, 1000000, 0));
    maxLegacyStreak = Math.max(maxLegacyStreak, clampInt(d.streakDays, 1, 3650, 1));
    const ts = cleanIso(d.updatedAt, '1970-01-01T00:00:00.000Z');
    if (
      VALID_GRADES.has(d.currentGradeId) &&
      VALID_SUBJECTS.has(d.currentSubjectId) &&
      (!latestPref || ts >= latestPref.updatedAt)
    ) {
      latestPref = {
        currentGradeId: d.currentGradeId,
        currentSubjectId: d.currentSubjectId,
        updatedAt: ts
      };
    }
  });

  const restoredNodeIds = [];
  progressSnap.forEach((docSnap) => {
    const d = docSnap.data() || {};
    const nodeId = cleanStr(d.nodeId, 80);
    if (!nodeId || !VALID_GRADES.has(d.gradeId) || !VALID_SUBJECTS.has(d.subjectId)) {
      return;
    }
    const normalized = {
      nodeId,
      gradeId: d.gradeId,
      subjectId: d.subjectId,
      status: d.status in STATUS_RANK ? d.status : 'unstarted',
      currentStep: clampInt(d.currentStep, 1, 6, 1),
      stars: clampInt(d.stars, 0, 3, 0),
      diagnosticScore: clampInt(d.diagnosticScore, 0, 100, 0),
      firstQuizScore: clampInt(d.firstQuizScore, 0, 100, 0),
      retestScore: clampInt(d.retestScore, 0, 100, 0),
      attempts: clampInt(d.attempts, 1, 1000, 1),
      updatedAt: cleanIso(d.updatedAt, new Date().toISOString())
    };
    const prev = progressUpdates[nodeId];
    if (
      !prev ||
      (STATUS_RANK[normalized.status] ?? 0) > (STATUS_RANK[prev.status] ?? 0) ||
      normalized.stars > prev.stars
    ) {
      progressUpdates[nodeId] = normalized;
    }
    restoredNodeIds.push(nodeId);

    const mappedId = LEGACY_NODE_ID_ALIASES[nodeId];
    if (mappedId && !progressUpdates[mappedId]) {
      progressUpdates[mappedId] = { ...normalized, nodeId: mappedId };
    }
  });

  const mistakeUpdates = [];
  mistakesSnap.forEach((docSnap) => {
    const d = docSnap.data() || {};
    if (d.nodeId && d.questionId) {
      mistakeUpdates.push(d);
    }
  });

  const newLogs = [];
  logsSnap.forEach((docSnap) => {
    const d = docSnap.data() || {};
    if (d.nodeId) {
      newLogs.push({ id: `legacy_${docSnap.id}`, ...d });
    }
  });

  const docRef = firestoreDb.collection(WORKSPACE_COLLECTION).doc(LEARNER_DOC_ID);
  const migratedAt = new Date().toISOString();
  const merged = await firestoreDb.runTransaction(async (tx) => {
    const snap = await tx.get(docRef);
    const existing = snap.exists ? snap.data() : createDefaultWorkspace();
    const nextState = mergeWorkspaceState(existing, {
      preferenceUpdate: latestPref || undefined,
      progressUpdates,
      mistakeUpdates,
      newLogs
    });
    nextState.profile.totalXp = Math.max(nextState.profile.totalXp || 0, maxLegacyXp);
    nextState.profile.streakDays = Math.max(nextState.profile.streakDays || 1, maxLegacyStreak);
    nextState.legacyMigratedAt = migratedAt;
    tx.set(docRef, nextState);
    return nextState;
  });

  return {
    collectionsFound,
    legacyCounts: {
      studentProfiles: profilesSnap.size,
      knowledgeProgress: progressSnap.size,
      mistakeCards: mistakesSnap.size,
      studyLogs: logsSnap.size
    },
    restoredNodeIds: Array.from(new Set(restoredNodeIds)),
    workspace: merged
  };
}

const app = express();
app.use(compression());
app.use(express.json({ limit: '256kb' }));

function requirePasscode(req, res, next) {
  const headerCode = cleanStr(req.get('X-Access-Passcode') || '', 16);
  if (!headerCode || !safeEqual(headerCode, EXPECTED_PASSCODE)) {
    return res.status(401).json({ ok: false, message: '访问口令无效，请重新输入验证密码' });
  }
  return next();
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kehua-study-star', syncMode: 'server-merge-firestore' });
});

app.post('/api/verify-passcode', (req, res) => {
  const input = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!input || input.length > 16) {
    return res.status(400).json({ ok: false, message: '请输入有效的4位访问口令' });
  }
  if (safeEqual(input, EXPECTED_PASSCODE)) {
    return res.json({
      ok: true,
      student: {
        name: '李嘉英',
        school: '深圳市南山区南外集团科华学校',
        defaultGradeId: 'g5'
      }
    });
  }
  return res.status(401).json({ ok: false, message: '访问口令不正确，请重新输入' });
});

app.get('/api/sync/state', requirePasscode, async (_req, res) => {
  try {
    const docRef = firestoreDb.collection(WORKSPACE_COLLECTION).doc(LEARNER_DOC_ID);
    const snap = await docRef.get();
    if (!snap.exists || !snap.data()?.legacyMigratedAt) {
      const recovered = await recoverLegacyFirestoreData();
      return res.json(formatWorkspaceResponse(recovered.workspace));
    }
    return res.json(formatWorkspaceResponse(snap.data()));
  } catch (err) {
    console.error('Sync state read failed:', err);
    return res.status(503).json({
      ok: false,
      message: '云端同步服务暂时不可用，请稍后重试'
    });
  }
});

app.post('/api/sync/recover-legacy', requirePasscode, async (_req, res) => {
  try {
    const result = await recoverLegacyFirestoreData();
    return res.json({
      ...formatWorkspaceResponse(result.workspace),
      recovery: {
        collectionsFound: result.collectionsFound,
        legacyCounts: result.legacyCounts,
        restoredNodeIds: result.restoredNodeIds
      }
    });
  } catch (err) {
    console.error('Legacy recovery failed:', err);
    return res.status(503).json({
      ok: false,
      message: '历史记录检查与恢复失败，请稍后重试'
    });
  }
});

app.post('/api/sync/merge', requirePasscode, async (req, res) => {
  try {
    const docRef = firestoreDb.collection(WORKSPACE_COLLECTION).doc(LEARNER_DOC_ID);
    const merged = await firestoreDb.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      const existing = snap.exists ? snap.data() : createDefaultWorkspace();
      const nextState = mergeWorkspaceState(existing, req.body || {});
      tx.set(docRef, nextState);
      return nextState;
    });
    return res.json(formatWorkspaceResponse(merged));
  } catch (err) {
    console.error('Sync merge failed:', err);
    return res.status(503).json({
      ok: false,
      message: '云端合并写入失败，请稍后重试'
    });
  }
});

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir, { maxAge: '1h', index: false }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`科华·智学星学习系统运行于 http://localhost:${port}`);
});
