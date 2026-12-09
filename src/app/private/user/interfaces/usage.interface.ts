export type UsageResourceKey =
  | 'MAX_ACTIVE_STICKY_NOTES'
  | 'MAX_WORKSPACES'
  | 'MAX_STORAGE_BYTES'
  | 'MAX_USERS'
  | 'MAX_FOLDERS_PER_WORKSPACE'
  | (string & {});

export interface ResourceEntitlement {
  limit?: number | null;
  used?: number;
  remaining?: number | null;
  unlimited?: boolean;
  overLimit?: boolean;
  percentage?: number;
}

export interface SubscriptionEntitlement {
  planName?: string;
  planCode?: string;
  accessState?: string;
  currentPeriodEnd?: string | null;
  cancelAtPeriodEnd?: boolean;
  resources?: Partial<Record<UsageResourceKey, ResourceEntitlement>>;
  features?: Record<string, boolean>;
}

export interface SubscriptionUsage {
  workspacesUsed?: number;
  activeStickyNotesUsed?: number;
  storageBytesUsed?: number;
  usersUsed?: number;
  foldersUsed?: number;
  calculatedAt?: string | null;
}

export interface WorkspaceUsage {
  workspaceId?: string;
  workspaceName?: string;
  foldersUsed?: number;
  activeStickyNotesUsed?: number;
  storageBytesUsed?: number;
  usersUsed?: number;
  calculatedAt?: string | null;
}

export interface UserSubscriptionSummary {
  id?: string;
  planName?: string;
  planCode?: string;
  status?: string;
  accessState?: string;
  currentPeriodStart?: string | null;
  currentPeriodEnd?: string | null;
  cancelAtPeriodEnd?: boolean;
}
