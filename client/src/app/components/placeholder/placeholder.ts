import { Component } from '@angular/core';

@Component({
  selector: 'app-placeholder',
  
  template: `
    <div class="aura-placeholder" aria-hidden="true">
      <div class="aura-skeleton aura-placeholder__media"></div>
      <div class="aura-skeleton aura-placeholder__line" style="width: 62%"></div>
      <div class="aura-skeleton aura-placeholder__line" style="width: 40%"></div>
    </div>
  `,
  styles: [`
    .aura-placeholder {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 10px;
      border-radius: var(--aura-radius-lg);
      border: 1px solid var(--aura-line);
      background-color: var(--aura-surface);
    }
    .aura-placeholder__media { aspect-ratio: 1 / 1; width: 100%; }
    .aura-placeholder__line { height: 12px; border-radius: 999px; }
  `],
})
export class Placeholder {} 
