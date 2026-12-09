import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { API_ENDPOINTS } from '../../../shared/constants/api.constants';
import type { ApiDataResponse } from '../../../shared/interfaces/api.interface';
import type {
  SubscriptionEntitlement,
  SubscriptionUsage,
  UserSubscriptionSummary,
  WorkspaceUsage,
} from '../interfaces/usage.interface';

export interface AccountUsageOverview {
  entitlement: SubscriptionEntitlement;
  usage: SubscriptionUsage;
}

export interface WorkspaceUsageOverview {
  usage: WorkspaceUsage;
  entitlement: SubscriptionEntitlement;
}

@Injectable({
  providedIn: 'root',
})
export class UsageService {
  private readonly http = inject(HttpClient);

  getMyEntitlement(): Observable<SubscriptionEntitlement> {
    return this.http
      .get<ApiDataResponse<SubscriptionEntitlement>>(API_ENDPOINTS.subscriptionEntitlement.me)
      .pipe(map((response) => response?.data ?? {}));
  }

  getMyUsage(): Observable<SubscriptionUsage> {
    return this.http
      .get<ApiDataResponse<SubscriptionUsage>>(API_ENDPOINTS.subscriptionUsage.me)
      .pipe(map((response) => response?.data ?? {}));
  }

  getUsageSummary(): Observable<Record<string, unknown>> {
    return this.http
      .get<ApiDataResponse<Record<string, unknown>>>(API_ENDPOINTS.subscriptionUsage.summary)
      .pipe(map((response) => response?.data ?? {}));
  }

  getCurrentSubscription(): Observable<UserSubscriptionSummary> {
    return this.http
      .get<ApiDataResponse<UserSubscriptionSummary>>(API_ENDPOINTS.userSubscription.current)
      .pipe(map((response) => response?.data ?? {}));
  }

  getWorkspaceUsage(workspaceId: string): Observable<WorkspaceUsage> {
    return this.http
      .get<ApiDataResponse<WorkspaceUsage>>(
        API_ENDPOINTS.subscriptionUsage.workspace(workspaceId),
      )
      .pipe(map((response) => response?.data ?? {}));
  }

  getWorkspaceEntitlement(workspaceId: string): Observable<SubscriptionEntitlement> {
    return this.http
      .get<ApiDataResponse<SubscriptionEntitlement>>(
        API_ENDPOINTS.subscriptionEntitlement.workspace(workspaceId),
      )
      .pipe(map((response) => response?.data ?? {}));
  }

  getAccountOverview(): Observable<AccountUsageOverview> {
    return forkJoin({
      entitlement: this.getMyEntitlement(),
      usage: this.getMyUsage(),
    });
  }

  getWorkspaceOverview(workspaceId: string): Observable<WorkspaceUsageOverview> {
    return forkJoin({
      usage: this.getWorkspaceUsage(workspaceId),
      entitlement: this.getWorkspaceEntitlement(workspaceId),
    });
  }
}
