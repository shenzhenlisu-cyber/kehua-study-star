import type { GradeId, KnowledgeNode, SubjectId, TextbookMapping } from '../types/learning';
import { GRADES, TEXTBOOK_MATRIX } from './curriculumMeta';
import { PRIMARY_NODES } from './curriculumPrimary';
import { PRIMARY_EXTENDED_NODES } from './curriculumPrimaryExtended';
import { G5_ENGLISH_FULL_NODES } from './curriculumG5EnglishFull';
import { G5_MORALITY_FULL_NODES } from './curriculumG5MoralityFull';
import { G5_CHINESE_KHS_NODES } from './curriculumG5ChineseFull';
import { MIDDLE_NODES } from './curriculumMiddle';
import { HIGH_NODES } from './curriculumHigh';
import { ADVANCED_MIDDLE_HIGH_NODES } from './curriculumAdvancedMiddleHigh';

// For Grade 5 English, replace earlier generic placeholders with the complete uploaded
// Shenzhen textbook Unit 1-8 + Kehua Study Guide Unit 2-6 units, while keeping the
// G5S/KET reading extension node as unit 14.
// For Grade 5 Chinese, prioritize the school teacher's KHS 2026-2027 review booklet
// (Units 1-9) at the top while keeping earlier Grade 5 Chinese nodes below as
// supplementary / extension units with preserved IDs.
const FILTERED_PRIMARY_NODES = PRIMARY_NODES.filter(
  (n) => !(n.gradeId === 'g5' && n.subjectId === 'english')
).map((n) => {
  if (n.gradeId === 'g5' && n.subjectId === 'chinese') {
    return {
      ...n,
      unitNumber: n.unitNumber + 10,
      priority: 'normal' as const,
      priorityLabel: '原同步补充'
    };
  }
  return n;
});

const FILTERED_PRIMARY_EXTENDED_NODES = PRIMARY_EXTENDED_NODES.filter(
  (n) => !(n.gradeId === 'g5' && n.subjectId === 'english' && n.id !== 'g5-english-u5-adv')
).map((n) => {
  if (n.id === 'g5-english-u5-adv') return { ...n, unitNumber: 14 };
  if (n.gradeId === 'g5' && n.subjectId === 'chinese') {
    return {
      ...n,
      unitNumber: n.id === 'g5-chinese-u8-adv' ? 10 : n.unitNumber + 11,
      priority: 'normal' as const,
      priorityLabel: n.tier === 'advanced' ? '思辨进阶' : '原同步补充'
    };
  }
  if (n.id === 'g5-morality-1') {
    return {
      ...n,
      unitNumber: 11,
      priority: 'normal' as const,
      priorityLabel: '课本常规'
    };
  }
  if (n.id === 'g5-morality-2') {
    return {
      ...n,
      unitNumber: 12,
      priority: 'normal' as const,
      priorityLabel: '课本拓展'
    };
  }
  return n;
});

const CHINESE_BASE_XP: Record<GradeId, number> = {
  g5: 140,
  g6: 140,
  g7: 140,
  g8: 150,
  g9: 170,
  g10: 180,
  g11: 190,
  g12: 220
};

const G5_MORALITY_BASE_XP = 120;

function applyXpAndTierRules(node: KnowledgeNode): KnowledgeNode {
  // 1. 五上道法：必背题目 XP 权重为普通的 1.5 倍（120 -> 180，阶段 XP 同步 1.5×）
  if (node.gradeId === 'g5' && node.subjectId === 'morality') {
    const isMust = node.priority === 'must-memorize';
    const xpMultiplier = isMust ? 1.5 : 1;
    return {
      ...node,
      xpMultiplier,
      xpReward: Math.round(G5_MORALITY_BASE_XP * xpMultiplier)
    };
  }

  // 2. 所有年级（五年级至高三）数学：XP 权重提升为目前的 3 倍，鼓励多刷数学题
  if (node.subjectId === 'math') {
    const xpMultiplier = 3;
    return {
      ...node,
      xpMultiplier,
      xpReward: Math.round(node.xpReward * xpMultiplier)
    };
  }

  // 3. 所有年级（五年级至高三）语文：明确区分「普通」和「进阶」，进阶 XP 权重为普通的 2 倍
  if (node.subjectId === 'chinese') {
    const isAdvanced =
      node.tier === 'advanced' || node.id === 'g5-zh-khs-recite';
    const baseXp = CHINESE_BASE_XP[node.gradeId] ?? 140;
    const xpMultiplier = isAdvanced ? 2 : 1;
    return {
      ...node,
      tier: isAdvanced ? 'advanced' : 'sync',
      tierLabel: isAdvanced ? '进阶' : '普通',
      xpMultiplier,
      xpReward: Math.round(baseXp * xpMultiplier)
    };
  }

  return {
    ...node,
    xpMultiplier: node.xpMultiplier ?? 1
  };
}

export const ALL_KNOWLEDGE_NODES: KnowledgeNode[] = [
  ...FILTERED_PRIMARY_NODES,
  ...FILTERED_PRIMARY_EXTENDED_NODES,
  ...G5_CHINESE_KHS_NODES,
  ...G5_ENGLISH_FULL_NODES,
  ...G5_MORALITY_FULL_NODES,
  ...MIDDLE_NODES,
  ...HIGH_NODES,
  ...ADVANCED_MIDDLE_HIGH_NODES
].map(applyXpAndTierRules);

export function getNodesByGradeAndSubject(
  gradeId: GradeId,
  subjectId: SubjectId
): KnowledgeNode[] {
  return ALL_KNOWLEDGE_NODES.filter(
    (node) => node.gradeId === gradeId && node.subjectId === subjectId
  ).sort((a, b) => {
    const pa = a.priority === 'must-memorize' ? 0 : 1;
    const pb = b.priority === 'must-memorize' ? 0 : 1;
    if (pa !== pb) return pa - pb;
    return a.unitNumber - b.unitNumber;
  });
}

export function getNodesByGrade(gradeId: GradeId): KnowledgeNode[] {
  return ALL_KNOWLEDGE_NODES.filter((node) => node.gradeId === gradeId);
}

export function getNodeById(nodeId: string): KnowledgeNode | undefined {
  return ALL_KNOWLEDGE_NODES.find((node) => node.id === nodeId);
}

export function getGradeInfo(gradeId: GradeId) {
  return GRADES.find((g) => g.id === gradeId) || GRADES[0];
}

export function getTextbookMapping(
  gradeId: GradeId,
  subjectId: SubjectId
): TextbookMapping {
  const grade = getGradeInfo(gradeId);
  return TEXTBOOK_MATRIX[grade.stage][subjectId];
}
