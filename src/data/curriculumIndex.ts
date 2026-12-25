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

export const ALL_KNOWLEDGE_NODES: KnowledgeNode[] = [
  ...FILTERED_PRIMARY_NODES,
  ...FILTERED_PRIMARY_EXTENDED_NODES,
  ...G5_CHINESE_KHS_NODES,
  ...G5_ENGLISH_FULL_NODES,
  ...G5_MORALITY_FULL_NODES,
  ...MIDDLE_NODES,
  ...HIGH_NODES,
  ...ADVANCED_MIDDLE_HIGH_NODES
];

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
