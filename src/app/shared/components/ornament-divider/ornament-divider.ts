import { Component } from '@angular/core';

@Component({
  selector: 'app-ornament-divider',
  standalone: true,
  template: `
    <div class="ornament-divider" aria-hidden="true">
      <span class="line"></span>
      <span class="diamond"></span>
      <span class="diamond center"></span>
      <span class="diamond"></span>
      <span class="line"></span>
    </div>
  `,
  styles: `
    .ornament-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.65rem;
      max-width: 240px;
      margin: 1.2rem auto;
      opacity: 0.85;
    }
    .line {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--brand-olive-gold), transparent);
    }
    .diamond {
      width: 5px;
      height: 5px;
      background: var(--brand-olive-gold);
      transform: rotate(45deg);
    }
    .diamond.center {
      width: 7px;
      height: 7px;
      background: var(--brand-terracotta);
    }
  `,
})
export class OrnamentDividerComponent {}
