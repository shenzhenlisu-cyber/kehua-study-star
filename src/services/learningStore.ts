import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type {
  GradeId,
  KnowledgeProgressDoc,
  MistakeCardDoc,
  StudentProfileDoc,
  StudyLogDoc,
  SubjectId
} from '../types/learning';
import { STUDENT_INFO } from '../data/curriculumMeta';

export function subscribeUserLearningData(
  uid: string,
  callbacks: {
    onProfile: (profile: StudentProfileDoc | null) => void;
    onProgress: (map: Record<string, KnowledgeProgressDoc>) => void;
    onMistakes: (cards: MistakeCardDoc[]) => void;
    onLogs: (logs: StudyLogDoc[]) => void;
    onError?: (err: Error) => void;
  }
): () => void {
  const unsubs: Unsubscribe[] = [];

  const profileRef = doc(db, 'studentProfiles', uid);
  unsubs.push(
    onSnapshot(
      profileRef,
      (snap) => {
        if (snap.exists()) {
          callbacks.onProfile(snap.data() as StudentProfileDoc);
        } else {
          callbacks.onProfile(null);
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, `studentProfiles/${uid}`);
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  const progressQuery = query(
    collection(db, 'knowledgeProgress'),
    where('ownerId', '==', uid)
  );
  unsubs.push(
    onSnapshot(
      progressQuery,
      (snap) => {
        const map: Record<string, KnowledgeProgressDoc> = {};
        snap.forEach((docSnap) => {
          const data = docSnap.data() as KnowledgeProgressDoc;
          map[data.nodeId] = data;
        });
        callbacks.onProgress(map);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'knowledgeProgress');
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  const mistakesQuery = query(
    collection(db, 'mistakeCards'),
    where('ownerId', '==', uid)
  );
  unsubs.push(
    onSnapshot(
      mistakesQuery,
      (snap) => {
        const list: MistakeCardDoc[] = [];
        snap.forEach((docSnap) => {
          list.push({
            id: docSnap.id,
            ...(docSnap.data() as MistakeCardDoc)
          });
        });
        list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        callbacks.onMistakes(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'mistakeCards');
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  const logsQuery = query(
    collection(db, 'studyLogs'),
    where('ownerId', '==', uid)
  );
  unsubs.push(
    onSnapshot(
      logsQuery,
      (snap) => {
        const list: StudyLogDoc[] = [];
        snap.forEach((docSnap) => {
          list.push({
            id: docSnap.id,
            ...(docSnap.data() as StudyLogDoc)
          });
        });
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        callbacks.onLogs(list.slice(0, 40));
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'studyLogs');
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  return () => {
    unsubs.forEach((u) => u());
  };
}

export async function saveStudentProfile(
  partial: Partial<Omit<StudentProfileDoc, 'ownerId' | 'updatedAt'>> & {
    currentGradeId: GradeId;
    currentSubjectId: SubjectId;
  }
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const payload: StudentProfileDoc = {
    ownerId: user.uid,
    studentName: (partial.studentName || STUDENT_INFO.name).slice(0, 60),
    schoolName: (partial.schoolName || STUDENT_INFO.school).slice(0, 100),
    currentGradeId: partial.currentGradeId,
    currentSubjectId: partial.currentSubjectId,
    totalXp: Math.max(0, Math.min(1000000, Math.round(partial.totalXp ?? 0))),
    streakDays: Math.max(1, Math.min(3650, Math.round(partial.streakDays ?? 1))),
    completedNodesCount: Math.max(
      0,
      Math.min(5000, Math.round(partial.completedNodesCount ?? 0))
    ),
    updatedAt: new Date().toISOString()
  };
  const path = `studentProfiles/${user.uid}`;
  try {
    await setDoc(doc(db, 'studentProfiles', user.uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveKnowledgeProgress(
  progress: Omit<KnowledgeProgressDoc, 'ownerId' | 'updatedAt'>
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const safeNodeId = progress.nodeId.slice(0, 80);
  const docId = `${user.uid}_${safeNodeId}`;
  const payload: KnowledgeProgressDoc = {
    ...progress,
    nodeId: safeNodeId,
    ownerId: user.uid,
    currentStep: Math.max(1, Math.min(6, Math.round(progress.currentStep))) as KnowledgeProgressDoc['currentStep'],
    stars: Math.max(0, Math.min(3, Math.round(progress.stars))),
    diagnosticScore: Math.max(0, Math.min(100, Math.round(progress.diagnosticScore))),
    firstQuizScore: Math.max(0, Math.min(100, Math.round(progress.firstQuizScore))),
    retestScore: Math.max(0, Math.min(100, Math.round(progress.retestScore))),
    attempts: Math.max(0, Math.min(1000, Math.round(progress.attempts))),
    updatedAt: new Date().toISOString()
  };
  const path = `knowledgeProgress/${docId}`;
  try {
    await setDoc(doc(db, 'knowledgeProgress', docId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveMistakeCard(
  card: Omit<MistakeCardDoc, 'id' | 'ownerId' | 'updatedAt'>
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const safeNodeId = card.nodeId.slice(0, 80);
  const safeQuestionId = card.questionId.slice(0, 64);
  const docId = `${user.uid}_${safeNodeId}_${safeQuestionId}`;
  const payload: Omit<MistakeCardDoc, 'id'> = {
    ownerId: user.uid,
    nodeId: safeNodeId,
    gradeId: card.gradeId,
    subjectId: card.subjectId,
    nodeTitle: card.nodeTitle.slice(0, 120),
    questionId: safeQuestionId,
    prompt: card.prompt.slice(0, 600),
    wrongAnswer: card.wrongAnswer.slice(0, 300),
    correctAnswer: card.correctAnswer.slice(0, 300),
    errorTag: card.errorTag.slice(0, 60),
    explanation: card.explanation.slice(0, 800),
    resolved: Boolean(card.resolved),
    updatedAt: new Date().toISOString()
  };
  const path = `mistakeCards/${docId}`;
  try {
    await setDoc(doc(db, 'mistakeCards', docId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function appendStudyLog(
  log: Omit<StudyLogDoc, 'id' | 'ownerId' | 'createdAt'>
): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const payload: Omit<StudyLogDoc, 'id'> = {
    ownerId: user.uid,
    gradeId: log.gradeId,
    subjectId: log.subjectId,
    nodeId: log.nodeId.slice(0, 80),
    nodeTitle: log.nodeTitle.slice(0, 120),
    stage: log.stage,
    score: Math.max(0, Math.min(100, Math.round(log.score))),
    xpEarned: Math.max(0, Math.min(500, Math.round(log.xpEarned))),
    createdAt: new Date().toISOString()
  };
  try {
    await addDoc(collection(db, 'studyLogs'), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'studyLogs');
  }
}
