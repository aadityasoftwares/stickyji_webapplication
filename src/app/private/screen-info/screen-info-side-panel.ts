import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { LucideInfo, LucideLightbulb, LucideSlidersHorizontal, LucideSparkles } from '@lucide/angular';

import { Badge } from '../../shared/components/badge/badge';
import { Button } from '../../shared/components/button/button';
import { Divider } from '../../shared/components/divider/divider';
import { AppIcon } from '../../shared/components/icon/icon';
import { SidePanel } from '../../shared/components/side-panel/side-panel';
import { StickyCard } from '../../shared/components/sticky-card/sticky-card';
import { DEFAULT_SCREEN_GUIDE, type ScreenGuide } from './screen-info.data';

@Component({
  selector: 'app-screen-info-side-panel',
  standalone: true,
  imports: [SidePanel, StickyCard, Badge, Button, Divider, AppIcon],
  templateUrl: './screen-info-side-panel.html',
  styleUrl: './screen-info-side-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScreenInfoSidePanel {
  @Input() open = false;
  @Input() guide: ScreenGuide = DEFAULT_SCREEN_GUIDE;

  @Output() readonly closed = new EventEmitter<void>();

  readonly LucideInfo = LucideInfo;
  readonly LucideLightbulb = LucideLightbulb;
  readonly LucideSlidersHorizontal = LucideSlidersHorizontal;
  readonly LucideSparkles = LucideSparkles;

  close(): void {
    this.closed.emit();
  }
}
