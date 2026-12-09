import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

import { API_ENDPOINTS } from '../../../shared/constants/api.constants';
import { WorkspaceDropdownStore } from '../../workspace/services/workspace-dropdown.store';
import { UsageService } from '../services/usage.service';
import { UsageComponent } from './usage';

describe('UsageComponent', () => {
  let component: UsageComponent;
  let fixture: ComponentFixture<UsageComponent>;
  let usageService: UsageService;
  let httpTesting: HttpTestingController;

  const mockEntitlement = {
    planName: 'Pro Plan',
    planCode: 'PRO_MONTHLY',
    accessState: 'ACTIVE',
    currentPeriodEnd: '2027-01-15T00:00:00.000Z',
    cancelAtPeriodEnd: false,
    resources: {
      MAX_ACTIVE_STICKY_NOTES: { limit: 100, used: 80, remaining: 20, percentage: 80 },
      MAX_WORKSPACES: { limit: 5, used: 2, remaining: 3, percentage: 40 },
      MAX_STORAGE_BYTES: {
        limit: 1024 * 1024 * 100,
        used: 1024 * 1024 * 96,
        remaining: 1024 * 1024 * 4,
        percentage: 96,
      },
      MAX_USERS: { limit: null, used: 3, unlimited: true },
      MAX_FOLDERS_PER_WORKSPACE: { limit: 20, used: 4, remaining: 16, percentage: 20 },
    },
    features: {
      REALTIME_SYNC: true,
      CUSTOM_ROLES: false,
    },
  };

  const mockUsage = {
    workspacesUsed: 2,
    activeStickyNotesUsed: 80,
    storageBytesUsed: 1024 * 1024 * 96,
    usersUsed: 3,
    calculatedAt: '2026-12-08T04:00:00.000Z',
  };

  const mockWorkspaceUsage = {
    workspaceId: 'ws-1',
    foldersUsed: 4,
    activeStickyNotesUsed: 35,
    storageBytesUsed: 1024 * 1024 * 24,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    usageService = TestBed.inject(UsageService);
    httpTesting = TestBed.inject(HttpTestingController);

    const dropdownStore = TestBed.inject(WorkspaceDropdownStore);
    const wsItems = [
      { id: 'ws-1', name: 'Design Team', folders: [] },
      { id: 'ws-2', name: 'Personal', folders: [] },
    ] as any[];
    dropdownStore.setItems(wsItems);
    vi.spyOn(dropdownStore, 'load').mockReturnValue(of(wsItems));

    vi.spyOn(usageService, 'getAccountOverview').mockReturnValue(
      of({ entitlement: mockEntitlement, usage: mockUsage }),
    );
    vi.spyOn(usageService, 'getWorkspaceOverview').mockReturnValue(
      of({ usage: mockWorkspaceUsage, entitlement: mockEntitlement }),
    );

    fixture = TestBed.createComponent(UsageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
    vi.restoreAllMocks();
  });

  it('renders plan banner, 4 quota cards with status tones, workspace breakdown, and features', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Pro Plan');
    expect(text).toContain('ACTIVE');
    expect(text).toContain('Sticky Notes');
    expect(text).toContain('Workspaces');
    expect(text).toContain('Cloud Storage');
    expect(text).toContain('Team Members');
    expect(text).toContain('Realtime Sync');
    expect(text).toContain('Custom Roles');

    const cards = component.quotaCards();
    expect(cards.find((c) => c.key === 'MAX_ACTIVE_STICKY_NOTES')?.statusTone).toBe('warning');
    expect(cards.find((c) => c.key === 'MAX_WORKSPACES')?.statusTone).toBe('success');
    expect(cards.find((c) => c.key === 'MAX_STORAGE_BYTES')?.statusTone).toBe('danger');
    expect(cards.find((c) => c.key === 'MAX_USERS')?.unlimited).toBe(true);
  });

  it('loads workspace breakdown when switching workspaces', () => {
    const spy = vi.spyOn(usageService, 'getWorkspaceOverview');
    component.onWorkspaceChange('ws-2');
    expect(spy).toHaveBeenCalledWith('ws-2');
    expect(component.selectedWorkspaceId()).toBe('ws-2');
  });

  it('displays error card when initial overview load fails', () => {
    vi.spyOn(usageService, 'getAccountOverview').mockReturnValue(
      throwError(() => new Error('Network unavailable')),
    );
    component.reload();
    fixture.detectChanges();

    expect(component.loadError()).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Usage details could not be loaded');
  });

  it('calls the expected subscription usage and entitlement HTTP endpoints', () => {
    vi.restoreAllMocks();

    usageService.getMyEntitlement().subscribe();
    const entReq = httpTesting.expectOne(API_ENDPOINTS.subscriptionEntitlement.me);
    expect(entReq.request.method).toBe('GET');
    entReq.flush({ success: true, data: mockEntitlement });

    usageService.getMyUsage().subscribe();
    const usageReq = httpTesting.expectOne(API_ENDPOINTS.subscriptionUsage.me);
    expect(usageReq.request.method).toBe('GET');
    usageReq.flush({ success: true, data: mockUsage });

    usageService.getWorkspaceUsage('ws-1').subscribe();
    const wsUsageReq = httpTesting.expectOne(API_ENDPOINTS.subscriptionUsage.workspace('ws-1'));
    expect(wsUsageReq.request.method).toBe('GET');
    wsUsageReq.flush({ success: true, data: mockWorkspaceUsage });

    usageService.getCurrentSubscription().subscribe();
    const subReq = httpTesting.expectOne(API_ENDPOINTS.userSubscription.current);
    expect(subReq.request.method).toBe('GET');
    subReq.flush({ success: true, data: {} });
  });
});
