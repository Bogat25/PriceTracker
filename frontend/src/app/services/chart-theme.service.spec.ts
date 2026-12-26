import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Chart } from 'chart.js';
import { ChartThemeService } from './chart-theme.service';
import { ThemeService } from './theme.service';

describe('ChartThemeService', () => {
  it('lets the axis colours a chart copied at creation follow the theme', () => {
    const theme = signal<'light' | 'dark'>('light');
    TestBed.configureTestingModule({ providers: [{ provide: ThemeService, useValue: { theme } }] });
    TestBed.inject(ChartThemeService);
    TestBed.tick();

    // What Chart.js keeps for the whole life of a chart.
    const copied = { ...Chart.defaults.get('scale.grid') }['color'];
    expect(copied()).toBe('#e1e7ed');

    theme.set('dark');
    TestBed.tick();
    expect(copied()).toBe('#294055');
  });
});
