import type {
  GradeId,
  KnowledgeProgressDoc,
  MistakeCardDoc,
  StudentProfileDoc,
  StudyLogDoc,
  SubjectId
} from '../types/learning';

export interface CloudWorkspaceResponse {
  ok: boolean;
  revision: number;
  serverUpdatedAt: string;
  profile: Omit<StudentProfileDoc, 'ownerId'> & {
    activeDates?: string[];
    preferenceUpdatedAt?: string;
  };
  progressMap: Record<string, KnowledgeProgressDoc>;
  mistakes: MistakeCardDoc[];
  logs: StudyLogDoc[];
  studiedSchoolIds: Record<string, boolean>;
}

export interface MergeSyncPayload {
  preferenceUpdate?: {
    currentGradeId: GradeId;
    currentSubjectId: SubjectId;
    updatedAt: string;
  };
  progressUpdates?: Record<
    string,
    Omit<KnowledgeProgressDoc, 'ownerId'> & { incrementAttempt?: boolean }
  >;
  mistakeUpdates?: Array<Omit<MistakeCardDoc, 'id' | 'ownerId'>>;
  newLogs?: Array<Omit<StudyLogDoc, 'ownerId'> & { id: string }>;
  studiedSchoolsUpdates?: Record<string, { studied: boolean; updatedAt: string }>;
}

export async function fetchCloudWorkspace(
  passcode: string
): Promise<CloudWorkspaceResponse> {
  const res = await fetch('/api/sync/state', {
    method: 'GET',
    headers: {
      'X-Access-Passcode': passcode
    }
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.message || '拉取云端数据失败');
  }
  return data as CloudWorkspaceResponse;
}

export async function mergeCloudWorkspace(
  passcode: string,
  payload: MergeSyncPayload
): Promise<CloudWorkspaceResponse> {
  const res = await fetch('/api/sync/merge', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Passcode': passcode
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.message || '云端合并同步失败');
  }
  return data as CloudWorkspaceResponse;
}

export function createSyncEventId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}
