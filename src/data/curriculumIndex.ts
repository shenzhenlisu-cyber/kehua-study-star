import type { GradeId, KnowledgeNode, SubjectId, TextbookMapping } from '../types/learning';
import { GRADES, TEXTBOOK_MATRIX } from './curriculumMeta';
import { PRIMARY_NODES } from './curriculumPrimary';
import { PRIMARY_EXTENDED_NODES } from './curriculumPrimaryExtended';
import { MIDDLE_NODES } from './curriculumMiddle';
import { HIGH_NODES } from './curriculumHigh';
import { ADVANCED_MIDDLE_HIGH_NODES } from './curriculumAdvancedMiddleHigh';

export const ALL_KNOWLEDGE_NODES: KnowledgeNode[] = [
  ...PRIMARY_NODES,
  ...PRIMARY_EXTENDED_NODES,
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
  ).sort((a, b) => a.unitNumber - b.unitNumber);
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
