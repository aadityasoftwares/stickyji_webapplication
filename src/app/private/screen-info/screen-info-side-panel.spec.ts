import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { APP_ROUTES } from '../../shared/constants/route.constants';
import { DEFAULT_SCREEN_GUIDE, resolveScreenGuide } from './screen-info.data';
import { ScreenInfoSidePanel } from './screen-info-side-panel';

describe('ScreenInfoSidePanel', () => {
  let fixture: ComponentFixture<ScreenInfoSidePanel>;
  let component: ScreenInfoSidePanel;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreenInfoSidePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreenInfoSidePanel);
    component = fixture.componentInstance;
  });

  it('resolves route-specific screen guides and falls back to default', () => {
    expect(resolveScreenGuide(APP_ROUTES.TODAY).title).toBe('Today');
    expect(resolveScreenGuide(APP_ROUTES.WORKSPACES).title).toBe('Workspaces');
    expect(resolveScreenGuide(`${APP_ROUTES.USAGE}?tab=1`).title).toBe('Usage & Plan Limits');
    expect(resolveScreenGuide('/app/unknown-route')).toBe(DEFAULT_SCREEN_GUIDE);
  });

  it('renders summary, controls, and tips inside the side panel and emits closed on Got it', async () => {
    const closeSpy = vi.spyOn(component.closed, 'emit');
    fixture.componentRef.setInput('guide', resolveScreenGuide(APP_ROUTES.TODAY));
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    await fixture.whenStable();

    const panel = document.body.querySelector('.app-side-panel');
    expect(panel).toBeTruthy();
    const text = panel?.textContent ?? '';
    expect(text).toContain('Today');
    expect(text).toContain('What this screen covers');
    expect(text).toContain('Buttons & Controls');
    expect(text).toContain('How to use & Tips');

    component.close();
    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
