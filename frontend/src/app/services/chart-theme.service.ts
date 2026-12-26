import { Injectable, effect, inject } from '@angular/core';
import { Chart } from 'chart.js';
import { ThemeService } from './theme.service';

// Keep Chart.js out of the initial bundle. Start syncing colours on the first chart.
@Injectable({ providedIn: 'root' })
export class ChartThemeService {
  private text = '';
  private line = '';

  constructor() {
    const theme = inject(ThemeService);
    // Chart.js copies the axis defaults into every chart when it is created, so
    // a plain colour would stay after a theme change. A function is asked again
    // on each update.
    const text = () => this.text;
    const line = () => this.line;
    Chart.defaults.set('scale', {
      ticks: { color: text },
      title: { color: text },
      grid: { color: line },
      border: { color: line },
    });
    effect(() => {
      const dark = theme.theme() === 'dark';
      const styles = getComputedStyle(document.documentElement);
      this.text = styles.getPropertyValue('--text-secondary').trim();
      this.line = dark ? '#294055' : '#e1e7ed';
      Chart.defaults.font.family = styles.getPropertyValue('--font-ui').trim();
      Chart.defaults.color = this.text;
      Chart.defaults.borderColor = this.line;
      for (const chart of Object.values(Chart.instances)) chart.update('none');
    });
  }
}
