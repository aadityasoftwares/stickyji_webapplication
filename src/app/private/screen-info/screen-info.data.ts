import {
  LucideArchive,
  LucideCalendarDays,
  LucideCheckCircle2,
  LucideCircleUserRound,
  LucideClockAlert,
  LucideCopy,
  LucideFolderOpen,
  LucideGauge,
  LucideGrip,
  LucideInfo,
  LucideKeyRound,
  LucideLayoutGrid,
  LucideMoreHorizontal,
  LucidePanelsTopLeft,
  LucidePencil,
  LucidePlus,
  LucideRefreshCw,
  LucideRotateCcw,
  LucideSearch,
  LucideShieldCheck,
  LucideStar,
  LucideStickyNote,
  LucideTrash2,
  LucideType,
  LucideUsersRound,
} from '@lucide/angular';
import type { AppIconDefinition } from '../../shared/components/icon/icon';
import { APP_ROUTES } from '../../shared/constants/route.constants';

export interface ScreenControlGuide {
  label: string;
  badge?: string;
  icon: AppIconDefinition;
  description: string;
}

export interface ScreenGuide {
  routePrefix: string;
  eyebrow: string;
  title: string;
  summary: string;
  tone: 'yellow' | 'blue' | 'pink' | 'green' | 'purple' | 'paper';
  controls: readonly ScreenControlGuide[];
  tips: readonly string[];
}

export const SCREEN_GUIDES: readonly ScreenGuide[] = [
  {
    routePrefix: APP_ROUTES.TODAY,
    eyebrow: 'Daily Workspace',
    title: 'Today',
    summary:
      'Focus on the sticky notes scheduled for today. Switch between Notes canvas, Kanban columns, and Table view without leaving your current workspace or folder.',
    tone: 'yellow',
    controls: [
      {
        label: 'Notes / Kanban / Table',
        badge: 'Views',
        icon: LucideLayoutGrid,
        description:
          'Notes shows a clean Today Notes + Completed canvas; Kanban organizes by workflow columns; Table shows a structured list.',
      },
      {
        label: 'Workspace & Folder pickers',
        badge: 'Header',
        icon: LucidePanelsTopLeft,
        description: 'Switch the active workspace and folder at any time from the top-right selectors.',
      },
      {
        label: '+ New note',
        badge: 'Create',
        icon: LucidePlus,
        description: 'Opens a quick inline card in Notes view or the full note editor side panel.',
      },
      {
        label: 'Font, Size & Detail',
        badge: 'Toolbar',
        icon: LucideType,
        description: 'Customize sticky note font family, font size (11px–16px), and Detail vs Compact layout.',
      },
      {
        label: 'Copy button',
        badge: 'Note & Table',
        icon: LucideCopy,
        description: 'Copy the whole note, title only, description only, or checklist items in one click.',
      },
      {
        label: 'Overdue & Trash',
        badge: 'Utility',
        icon: LucideClockAlert,
        description: 'Review overdue notes from earlier dates and bring them to Today, or restore deleted notes from Trash.',
      },
    ],
    tips: [
      'Drag sticky notes between Today Notes and Completed (or across Kanban columns) using the grip handle.',
      'Click any note title or description directly on a card to edit it inline.',
      'Double-click a Table row or click the pencil icon to open the full editor side panel.',
    ],
  },
  {
    routePrefix: APP_ROUTES.MY_NOTES,
    eyebrow: 'Notes Explorer',
    title: 'My Notes',
    summary:
      'Browse, organize, reorder, and bulk-manage all sticky notes inside your selected workspace and folder across Grid and Table views.',
    tone: 'yellow',
    controls: [
      {
        label: 'Active / Archived tabs',
        badge: 'Filter',
        icon: LucideArchive,
        description: 'Switch between active sticky notes and archived notes.',
      },
      {
        label: 'Search & Sort',
        badge: 'Toolbar',
        icon: LucideSearch,
        description: 'Filter notes by title or content and sort by position, updated date, or title.',
      },
      {
        label: 'Copy menu',
        badge: 'Card & Table',
        icon: LucideCopy,
        description: 'Copy the entire note or individually copy its title, description, or checklist.',
      },
      {
        label: 'Favourite star',
        badge: 'Action',
        icon: LucideStar,
        description: 'Star important notes so they appear in your Favourites view.',
      },
      {
        label: 'Edit & More menu',
        badge: 'Action',
        icon: LucidePencil,
        description: 'Open the full side-panel editor (including checklists & attachments), archive, or move to Trash.',
      },
    ],
    tips: [
      'Drag notes in Grid view to reorder them within the folder.',
      'Click a note title or description on a card for fast inline editing.',
      'Use checkboxes in Table view to bulk-archive or bulk-trash multiple notes.',
    ],
  },
  {
    routePrefix: APP_ROUTES.FAVORITE_NOTES,
    eyebrow: 'Starred Collection',
    title: 'Favourites',
    summary:
      'Quickly access all sticky notes you have starred across workspaces in Grid or Table layout.',
    tone: 'yellow',
    controls: [
      {
        label: 'Star toggle',
        badge: 'Action',
        icon: LucideStar,
        description: 'Remove a note from Favourites without deleting the note itself.',
      },
      {
        label: 'Copy button',
        badge: 'Card & Table',
        icon: LucideCopy,
        description: 'Copy the whole note, title, description, or checklist directly to your clipboard.',
      },
      {
        label: 'Edit button',
        badge: 'Action',
        icon: LucidePencil,
        description: 'Open the note editor side panel to update details, checklists, or attachments.',
      },
    ],
    tips: [
      'Filter between All, Active, and Archived favourites using the top tabs.',
      'Click the title or description on any card to edit inline.',
    ],
  },
  {
    routePrefix: APP_ROUTES.TRASH,
    eyebrow: 'Recovery Bin',
    title: 'Sticky Note Trash',
    summary:
      'Recover notes moved to Trash within the 60-day retention window, or permanently delete them.',
    tone: 'pink',
    controls: [
      {
        label: 'Restore',
        badge: 'Recovery',
        icon: LucideRotateCcw,
        description: 'Return a trashed note back to its original workspace and folder.',
      },
      {
        label: 'Delete permanently',
        badge: 'Danger',
        icon: LucideTrash2,
        description: 'Permanently erase a note so it cannot be recovered.',
      },
    ],
    tips: [
      'Notes stay in Trash for up to 60 days before automatic cleanup.',
    ],
  },
  {
    routePrefix: APP_ROUTES.WORKSPACES,
    eyebrow: 'Workspace Management',
    title: 'Workspaces',
    summary:
      'Create and manage personal and team workspaces, control visibility, toggle active status, and jump straight into each workspace’s folders.',
    tone: 'blue',
    controls: [
      {
        label: '+ New workspace',
        badge: 'Create',
        icon: LucidePlus,
        description: 'Create a new workspace with name, description, and access visibility.',
      },
      {
        label: 'Status switch',
        badge: 'Toggle',
        icon: LucideCheckCircle2,
        description: 'Toggle a workspace between Active and Archived directly from its card or row.',
      },
      {
        label: 'Edit workspace',
        badge: 'Action',
        icon: LucidePencil,
        description: 'Update workspace name, description, and Access visibility (Private, Invite only, Public).',
      },
      {
        label: 'More actions',
        badge: 'Menu',
        icon: LucideMoreHorizontal,
        description: 'Open folders, manage workspace members, or move the workspace to Trash.',
      },
    ],
    tips: [
      'Double-click any workspace card or table row to open its Folders screen.',
      'Click directly on the workspace title to rename it inline.',
    ],
  },
  {
    routePrefix: APP_ROUTES.WORKSPACE_TRASH,
    eyebrow: 'Recovery Bin',
    title: 'Workspace Trash',
    summary: 'Restore deleted workspaces or permanently remove them from your account.',
    tone: 'pink',
    controls: [
      {
        label: 'Restore workspace',
        badge: 'Recovery',
        icon: LucideRotateCcw,
        description: 'Restore a trashed workspace along with its folders and notes.',
      },
      {
        label: 'Delete permanently',
        badge: 'Danger',
        icon: LucideTrash2,
        description: 'Permanently remove the workspace.',
      },
    ],
    tips: ['Restored workspaces return to your Active or Archived list.'],
  },
  {
    routePrefix: APP_ROUTES.WORKSPACE_FOLDERS,
    eyebrow: 'Folder Organization',
    title: 'Folders',
    summary:
      'Organize sticky notes inside the selected workspace into folders, manage folder status, and open any folder’s notes.',
    tone: 'green',
    controls: [
      {
        label: '+ New folder',
        badge: 'Create',
        icon: LucidePlus,
        description: 'Create a new folder inside the selected workspace.',
      },
      {
        label: 'Status switch',
        badge: 'Toggle',
        icon: LucideCheckCircle2,
        description: 'Archive or reactivate a folder with one click.',
      },
      {
        label: 'Bulk checkboxes',
        badge: 'Table & Card',
        icon: LucideFolderOpen,
        description: 'Select multiple folders to archive or move to Trash together.',
      },
      {
        label: 'Trash',
        badge: 'Recovery',
        icon: LucideTrash2,
        description: 'Open Folder Trash to restore deleted folders.',
      },
    ],
    tips: [
      'Double-click any folder card or table row to open its Sticky Notes.',
      'Click the folder title to rename it inline without opening the side panel.',
    ],
  },
  {
    routePrefix: APP_ROUTES.WORKSPACE_FOLDER_TRASH,
    eyebrow: 'Recovery Bin',
    title: 'Folder Trash',
    summary: 'Restore deleted folders back into your workspace or permanently erase them.',
    tone: 'pink',
    controls: [
      {
        label: 'Restore folder',
        badge: 'Recovery',
        icon: LucideRotateCcw,
        description: 'Return the folder to your active workspace folders.',
      },
      {
        label: 'Delete permanently',
        badge: 'Danger',
        icon: LucideTrash2,
        description: 'Permanently delete the folder.',
      },
    ],
    tips: ['Select a workspace at the top to view its trashed folders.'],
  },
  {
    routePrefix: APP_ROUTES.WORKSPACE_MEMBERS,
    eyebrow: 'Team Collaboration',
    title: 'Workspace Members',
    summary:
      'Invite collaborators by email, assign workspace roles, track pending invitations, and manage active team members.',
    tone: 'purple',
    controls: [
      {
        label: 'Invite members',
        badge: 'Create',
        icon: LucideUsersRound,
        description: 'Send email invitations with a chosen workspace role.',
      },
      {
        label: 'Role selector',
        badge: 'Permissions',
        icon: LucideShieldCheck,
        description: 'Change a member’s role or cancel pending invitations.',
      },
    ],
    tips: [
      'Switch workspaces at the top to manage members for a different team space.',
    ],
  },
  {
    routePrefix: APP_ROUTES.ROLES_PERMISSIONS,
    eyebrow: 'Access Control',
    title: 'Roles & Permissions',
    summary:
      'Review system roles, create custom roles, and fine-tune granular permissions across workspaces, folders, notes, and members.',
    tone: 'purple',
    controls: [
      {
        label: '+ New role',
        badge: 'Create',
        icon: LucideShieldCheck,
        description: 'Create a custom role and choose its permitted actions.',
      },
      {
        label: 'Permission matrix',
        badge: 'Edit',
        icon: LucidePencil,
        description: 'Toggle view, create, edit, archive, and delete permissions per resource.',
      },
    ],
    tips: ['System roles are protected; custom roles can be edited or toggled at any time.'],
  },
  {
    routePrefix: APP_ROUTES.PROFILE,
    eyebrow: 'Account Settings',
    title: 'Your Profile',
    summary:
      'Manage your display name, bio, profile photo, and regional date, time, and language preferences used across Sticky Ji.',
    tone: 'yellow',
    controls: [
      {
        label: 'Upload photo',
        badge: 'Avatar',
        icon: LucideCircleUserRound,
        description: 'Upload, crop/update, or remove your profile avatar.',
      },
      {
        label: 'Regional settings',
        badge: 'Preferences',
        icon: LucideCalendarDays,
        description: 'Set your country, timezone, and language for accurate due dates and reminders.',
      },
      {
        label: 'Save profile',
        badge: 'Action',
        icon: LucideCheckCircle2,
        description: 'Persist any changes made to your profile details.',
      },
    ],
    tips: ['Your timezone controls when daily notes and overdue reminders roll over.'],
  },
  {
    routePrefix: APP_ROUTES.SECURITY,
    eyebrow: 'Account Security',
    title: 'Password & Security',
    summary:
      'Update your account password, request a password reset email, and sign out all active sessions across devices.',
    tone: 'blue',
    controls: [
      {
        label: 'Update password',
        badge: 'Credentials',
        icon: LucideKeyRound,
        description: 'Change your password with real-time strength validation.',
      },
      {
        label: 'Send reset link',
        badge: 'Recovery',
        icon: LucideRefreshCw,
        description: 'Send a secure password reset email to your verified address.',
      },
      {
        label: 'Sign out all devices',
        badge: 'Sessions',
        icon: LucideShieldCheck,
        description: 'Immediately revoke all active sessions on other browsers and devices.',
      },
    ],
    tips: ['Changing your password automatically signs out other active sessions for safety.'],
  },
  {
    routePrefix: APP_ROUTES.USAGE,
    eyebrow: 'Plan & Quotas',
    title: 'Usage & Plan Limits',
    summary:
      'Monitor active sticky notes, workspaces, cloud storage, and team members against your subscription limits, plus inspect per-workspace usage.',
    tone: 'yellow',
    controls: [
      {
        label: 'Refresh usage',
        badge: 'Sync',
        icon: LucideRefreshCw,
        description: 'Fetch the latest real-time usage counters and entitlement limits.',
      },
      {
        label: 'Upgrade Plan',
        badge: 'Billing',
        icon: LucideGauge,
        description: 'Explore higher-tier plans when approaching quota limits.',
      },
      {
        label: 'Workspace selector',
        badge: 'Breakdown',
        icon: LucidePanelsTopLeft,
        description: 'Inspect sticky notes, folders, and storage consumed by a specific workspace.',
      },
    ],
    tips: [
      'Progress bars turn amber above 75% and red above 95% of your plan quota.',
    ],
  },
];

export const DEFAULT_SCREEN_GUIDE: ScreenGuide = {
  routePrefix: APP_ROUTES.APP,
  eyebrow: 'Sticky Ji Guide',
  title: 'Workspace Overview',
  summary:
    'Use the left sidebar to switch between Today, Notes, Favourites, Workspaces, Folders, and Account settings.',
  tone: 'yellow',
  controls: [
    {
      label: 'Primary navigation',
      badge: 'Sidebar',
      icon: LucideStickyNote,
      description: 'Jump directly to Today, Notes, Workspaces, or Account settings.',
    },
    {
      label: 'Screen guide',
      badge: 'Help',
      icon: LucideInfo,
      description: 'Open this panel anytime to see what buttons and shortcuts are available on the current screen.',
    },
  ],
  tips: [
    'Collapse the sidebar using the top-left toggle to maximize your board space.',
  ],
};

export function resolveScreenGuide(url: string): ScreenGuide {
  const cleanUrl = String(url ?? '').split('?')[0].split('#')[0];
  return (
    SCREEN_GUIDES.find(
      (guide) => cleanUrl === guide.routePrefix || cleanUrl.startsWith(`${guide.routePrefix}/`),
    ) ?? DEFAULT_SCREEN_GUIDE
  );
}
