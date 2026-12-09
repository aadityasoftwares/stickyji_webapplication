import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import {
  LucideAlertTriangle,
  LucideArrowUpRight,
  LucideCalendarDays,
  LucideCheck,
  LucideClock3,
  LucideCrown,
  LucideFolderOpen,
  LucideGauge,
  LucideHardDrive,
  LucideLayers,
  LucidePanelsTopLeft,
  LucidePlus,
  LucideRefreshCw,
  LucideSparkles,
  LucideStickyNote,
  LucideUsersRound,
  LucideX,
} from '@lucide/angular';

import { Badge, type BadgeVariant } from '../../../shared/components/badge/badge';
import { Button } from '../../../shared/components/button/button';
import { Divider } from '../../../shared/components/divider/divider';
import { AppIcon, type AppIconDefinition } from '../../../shared/components/icon/icon';
import { Select, type SelectOption, type SelectValue } from '../../../shared/components/select/select';
import { StickyCard } from '../../../shared/components/sticky-card/sticky-card';
import { ToastService } from '../../../shared/components/toast/services/toast.service';
import { APP_ROUTES, routeCommands } from '../../../shared/constants/route.constants';
import { extractErrorMessage } from '../../../shared/functions/api.functions';
import { entityNameOf, idOf } from '../../../shared/functions/common.function';
import { UserDateTimeFormatterService } from '../../../shared/services/user-date-time-formatter.service';
import { WorkspaceDropdownStore } from '../../workspace/services/workspace-dropdown.store';
import type {
  ResourceEntitlement,
  SubscriptionEntitlement,
  SubscriptionUsage,
  UsageResourceKey,
  WorkspaceUsage,
} from '../interfaces/usage.interface';
import { UsageService } from '../services/usage.service';

export type UsageStatusTone = 'success' | 'warning' | 'danger' | 'neutral';

export interface QuotaCardView {
  key: UsageResourceKey;
  label: string;
  description: string;
  icon: AppIconDefinition;
  cardVariant: 'noteYellow' | 'noteBlue' | 'noteGreen' | 'notePink';
  used: number;
  limit: number | null;
  remaining: number | null;
  unlimited: boolean;
  overLimit: boolean;
  percentage: number;
  usedDisplay: string;
  limitDisplay: string;
  remainingDisplay: string;
  statusTone: UsageStatusTone;
  statusLabel: string;
}

export interface FeatureItemView {
  key: string;
  label: string;
  enabled: boolean;
}

@Component({
  selector: 'app-usage',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AppIcon,
    Badge,
    Button,
    Divider,
    Select,
    StickyCard,
  ],
  templateUrl: './usage.html',
  styleUrl: './usage.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsageComponent implements OnInit {
  private readonly usageService = inject(UsageService);
  private readonly workspaceDropdownStore = inject(WorkspaceDropdownStore);
  private readonly dateTimeFormatter = inject(UserDateTimeFormatterService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  // Icons
  readonly LucideAlertTriangle = LucideAlertTriangle;
  readonly LucideArrowUpRight = LucideArrowUpRight;
  readonly LucideCalendarDays = LucideCalendarDays;
  readonly LucideCheck = LucideCheck;
  readonly LucideClock3 = LucideClock3;
  readonly LucideCrown = LucideCrown;
  readonly LucideFolderOpen = LucideFolderOpen;
  readonly LucideGauge = LucideGauge;
  readonly LucideHardDrive = LucideHardDrive;
  readonly LucideLayers = LucideLayers;
  readonly LucidePanelsTopLeft = LucidePanelsTopLeft;
  readonly LucidePlus = LucidePlus;
  readonly LucideRefreshCw = LucideRefreshCw;
  readonly LucideSparkles = LucideSparkles;
  readonly LucideStickyNote = LucideStickyNote;
  readonly LucideUsersRound = LucideUsersRound;
  readonly LucideX = LucideX;

  // State signals
  readonly loading = signal(true);
  readonly refreshing = signal(false);
  readonly loadError = signal<string | null>(null);

  readonly entitlement = signal<SubscriptionEntitlement>({});
  readonly usage = signal<SubscriptionUsage>({});

  readonly selectedWorkspaceId = signal<string>('');
  readonly workspaceLoading = signal(false);
  readonly workspaceError = signal<string | null>(null);
  readonly workspaceUsage = signal<WorkspaceUsage>({});
  readonly workspaceEntitlement = signal<SubscriptionEntitlement>({});

  readonly workspaceOptions = computed<SelectOption[]>(() =>
    this.workspaceDropdownStore.items().map((ws) => ({
      label: entityNameOf(ws, 'Untitled workspace'),
      value: idOf(ws),
    })),
  );

  readonly planName = computed(() => {
    const ent = this.entitlement();
    return String(ent.planName || ent.planCode || 'Free Plan').trim();
  });

  readonly planCode = computed(() => String(this.entitlement().planCode || '').trim());

  readonly accessState = computed(() =>
    String(this.entitlement().accessState || 'ACTIVE')
      .trim()
      .toUpperCase(),
  );

  readonly accessStateBadgeVariant = computed<BadgeVariant>(() => {
    const state = this.accessState();
    if (state === 'ACTIVE') return 'success';
    if (state === 'TRIAL' || state === 'TRIALING') return 'noteBlue';
    if (state === 'PAST_DUE' || state === 'GRACE') return 'warning';
    if (state === 'EXPIRED' || state === 'CANCELED' || state === 'CANCELLED') return 'danger';
    return 'neutral';
  });

  readonly periodEndFormatted = computed(() => {
    const raw = this.entitlement().currentPeriodEnd;
    if (!raw) return '';
    return this.dateTimeFormatter.formatDate(raw, '') || '';
  });

  readonly cancelAtPeriodEnd = computed(() => Boolean(this.entitlement().cancelAtPeriodEnd));

  readonly calculatedAtFormatted = computed(() => {
    const raw = this.usage().calculatedAt;
    if (!raw) return '';
    return this.dateTimeFormatter.formatDateTime(raw, '') || '';
  });

  readonly quotaCards = computed<readonly QuotaCardView[]>(() => {
    const resources = this.entitlement().resources ?? {};
    const rawUsage = this.usage();

    return [
      this.buildQuotaCard({
        key: 'MAX_ACTIVE_STICKY_NOTES',
        label: 'Sticky Notes',
        description: 'Active notes across all your workspaces',
        icon: LucideStickyNote,
        cardVariant: 'noteYellow',
        resource: resources.MAX_ACTIVE_STICKY_NOTES,
        fallbackUsed: rawUsage.activeStickyNotesUsed,
        isBytes: false,
      }),
      this.buildQuotaCard({
        key: 'MAX_WORKSPACES',
        label: 'Workspaces',
        description: 'Collaborative spaces in your account',
        icon: LucidePanelsTopLeft,
        cardVariant: 'noteBlue',
        resource: resources.MAX_WORKSPACES,
        fallbackUsed: rawUsage.workspacesUsed,
        isBytes: false,
      }),
      this.buildQuotaCard({
        key: 'MAX_STORAGE_BYTES',
        label: 'Cloud Storage',
        description: 'Attachments and uploaded files storage',
        icon: LucideHardDrive,
        cardVariant: 'noteGreen',
        resource: resources.MAX_STORAGE_BYTES,
        fallbackUsed: rawUsage.storageBytesUsed,
        isBytes: true,
      }),
      this.buildQuotaCard({
        key: 'MAX_USERS',
        label: 'Team Members',
        description: 'Collaborators & invited users',
        icon: LucideUsersRound,
        cardVariant: 'notePink',
        resource: resources.MAX_USERS,
        fallbackUsed: rawUsage.usersUsed,
        isBytes: false,
      }),
    ];
  });

  readonly workspaceFolderLimit = computed<ResourceEntitlement | undefined>(
    () =>
      this.workspaceEntitlement().resources?.MAX_FOLDERS_PER_WORKSPACE ??
      this.entitlement().resources?.MAX_FOLDERS_PER_WORKSPACE,
  );

  readonly workspaceNoteLimit = computed<ResourceEntitlement | undefined>(
    () =>
      this.workspaceEntitlement().resources?.MAX_ACTIVE_STICKY_NOTES ??
      this.entitlement().resources?.MAX_ACTIVE_STICKY_NOTES,
  );

  readonly workspaceStorageLimit = computed<ResourceEntitlement | undefined>(
    () =>
      this.workspaceEntitlement().resources?.MAX_STORAGE_BYTES ??
      this.entitlement().resources?.MAX_STORAGE_BYTES,
  );

  readonly workspaceMetrics = computed(() => {
    const wsUsage = this.workspaceUsage();
    const foldersUsed = Number(wsUsage.foldersUsed ?? 0);
    const notesUsed = Number(wsUsage.activeStickyNotesUsed ?? 0);
    const storageBytes = Number(wsUsage.storageBytesUsed ?? 0);

    const folderRes = this.workspaceFolderLimit();
    const folderUnlimited = Boolean(folderRes?.unlimited) || folderRes?.limit === null;
    const folderLimit =
      typeof folderRes?.limit === 'number' && !folderUnlimited ? folderRes.limit : null;

    return {
      foldersUsed,
      folderLimitLabel: folderUnlimited
        ? 'Unlimited'
        : folderLimit !== null
          ? `${folderLimit}`
          : '—',
      notesUsed,
      storageFormatted: this.formatBytes(storageBytes),
    };
  });

  readonly featureList = computed<readonly FeatureItemView[]>(() => {
    const featuresMap = this.entitlement().features ?? {};
    return Object.entries(featuresMap)
      .map(([key, enabled]) => ({
        key,
        label: this.formatFeatureLabel(key),
        enabled: Boolean(enabled),
      }))
      .sort((a, b) => Number(b.enabled) - Number(a.enabled) || a.label.localeCompare(b.label));
  });

  ngOnInit(): void {
    this.loadOverview();
    this.loadWorkspaces();
  }

  refreshUsage(): void {
    if (this.refreshing()) return;
    this.loadOverview(true);
    const wsId = this.selectedWorkspaceId();
    if (wsId) {
      this.loadWorkspaceBreakdown(wsId);
    }
  }

  reload(): void {
    this.loadOverview(false);
    this.loadWorkspaces();
  }

  onWorkspaceChange(value: SelectValue | null): void {
    const nextId = String(value ?? '').trim();
    if (!nextId || nextId === this.selectedWorkspaceId()) return;
    this.selectedWorkspaceId.set(nextId);
    this.loadWorkspaceBreakdown(nextId);
  }

  navigateToWorkspaces(): void {
    this.router.navigate(routeCommands(APP_ROUTES.WORKSPACES));
  }

  navigateToUpgrade(): void {
    this.router.navigate(['/pricing']);
  }

  formatBytes(bytes?: number | null): string {
    const value = Number(bytes ?? 0);
    if (!Number.isFinite(value) || value <= 0) return '0 MB';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const exponent = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1);
    const scaled = value / Math.pow(1024, exponent);
    const decimals = exponent <= 1 ? 0 : scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
    return `${scaled.toFixed(decimals)} ${units[exponent]}`;
  }

  private loadOverview(isManualRefresh = false): void {
    if (isManualRefresh) {
      this.refreshing.set(true);
    } else {
      this.loading.set(true);
      this.loadError.set(null);
    }

    this.usageService
      .getAccountOverview()
      .pipe(
        finalize(() => {
          this.loading.set(false);
          this.refreshing.set(false);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: ({ entitlement, usage }) => {
          this.entitlement.set(entitlement ?? {});
          this.usage.set(usage ?? {});
          this.loadError.set(null);
          if (isManualRefresh) {
            this.toast.success('Usage counters and plan limits updated.', {
              title: 'Usage refreshed',
              dedupeKey: 'usage-refresh-success',
            });
          }
        },
        error: (error) => {
          const msg = extractErrorMessage(error, 'Could not load your usage and plan limits.');
          if (isManualRefresh) {
            this.toast.error(msg, { title: 'Refresh failed', dedupeKey: 'usage-refresh-error' });
          } else {
            this.loadError.set(msg);
          }
        },
      });
  }

  private loadWorkspaces(): void {
    this.workspaceDropdownStore
      .load()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (items) => {
          const list = items ?? this.workspaceDropdownStore.items();
          if (!list.length) return;
          const preferred =
            this.workspaceDropdownStore.selectedWorkspaceId() || idOf(list[0]) || '';
          if (preferred) {
            this.selectedWorkspaceId.set(preferred);
            this.loadWorkspaceBreakdown(preferred);
          }
        },
      });
  }

  private loadWorkspaceBreakdown(workspaceId: string): void {
    if (!workspaceId) return;
    this.workspaceLoading.set(true);
    this.workspaceError.set(null);

    this.usageService
      .getWorkspaceOverview(workspaceId)
      .pipe(
        finalize(() => this.workspaceLoading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: ({ usage, entitlement }) => {
          this.workspaceUsage.set(usage ?? {});
          this.workspaceEntitlement.set(entitlement ?? {});
        },
        error: (error) => {
          this.workspaceError.set(
            extractErrorMessage(error, 'Unable to load workspace usage breakdown.'),
          );
        },
      });
  }

  private buildQuotaCard(config: {
    key: UsageResourceKey;
    label: string;
    description: string;
    icon: AppIconDefinition;
    cardVariant: 'noteYellow' | 'noteBlue' | 'noteGreen' | 'notePink';
    resource?: ResourceEntitlement;
    fallbackUsed?: number;
    isBytes: boolean;
  }): QuotaCardView {
    const res = config.resource;
    const used = Math.max(0, Number(res?.used ?? config.fallbackUsed ?? 0));
    const unlimited = Boolean(res?.unlimited) || res?.limit === null;
    const limit = !unlimited && typeof res?.limit === 'number' ? Math.max(0, res.limit) : null;
    const remaining =
      !unlimited && limit !== null
        ? Math.max(0, Number(res?.remaining ?? limit - used))
        : null;
    const rawPercent =
      typeof res?.percentage === 'number'
        ? res.percentage
        : limit && limit > 0
          ? Math.round((used / limit) * 100)
          : 0;
    const percentage = unlimited ? 0 : Math.min(100, Math.max(0, Math.round(rawPercent)));
    const overLimit = Boolean(res?.overLimit) || (limit !== null && used > limit);

    let statusTone: UsageStatusTone = 'success';
    let statusLabel = 'Healthy';
    if (unlimited) {
      statusTone = 'neutral';
      statusLabel = 'Unlimited';
    } else if (overLimit || percentage >= 95) {
      statusTone = 'danger';
      statusLabel = overLimit ? 'Over limit' : 'Almost full';
    } else if (percentage >= 75) {
      statusTone = 'warning';
      statusLabel = 'Near limit';
    }

    const fmt = (val: number) => (config.isBytes ? this.formatBytes(val) : val.toLocaleString());

    return {
      key: config.key,
      label: config.label,
      description: config.description,
      icon: config.icon,
      cardVariant: config.cardVariant,
      used,
      limit,
      remaining,
      unlimited,
      overLimit,
      percentage,
      usedDisplay: fmt(used),
      limitDisplay: unlimited ? 'Unlimited' : limit !== null ? fmt(limit) : '—',
      remainingDisplay: unlimited
        ? 'Unlimited remaining'
        : remaining !== null
          ? `${fmt(remaining)} remaining`
          : '—',
      statusTone,
      statusLabel,
    };
  }

  private formatFeatureLabel(key: string): string {
    return key
      .replace(/^FEATURE_/i, '')
      .replace(/[_-]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .trim()
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
}
