import React from 'react';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';

const calendar = vi.hoisted(() => ({load: vi.fn()}));
vi.mock('@/lib/content/cultural-calendar', () => ({publishedCalendar: calendar.load}));
vi.mock('@/lib/content/culture-calendar-grid', () => ({
  CALENDAR_PATH:'/calendar', chicagoToday:()=> '2026-11-26', compactCalendar:(value:unknown)=>value,
  upcomingObservances:(value:unknown)=>value, shortDateRange:()=> 'November 27',
}));
vi.mock('@/components/app-link', () => ({default: ({children,href}: {children:React.ReactNode;href:string}) => React.createElement('a',{href},children)}));
vi.mock('next/image', () => ({default: () => null}));
vi.mock('@/components/water-collection-feature', () => ({WaterCollectionFeature:()=>null}));
vi.mock('@/components/home-task-finder', () => ({HomeTaskFinder:()=>null}));
vi.mock('./hero-motion', () => ({HeroMotion:({children}: {children:React.ReactNode})=>children}));
import HomePage from './page';

afterEach(() => vi.unstubAllGlobals());

it('streams the main content before the calendar resolves, then includes the calendar', async () => {
  vi.stubGlobal('React', React);
  let release!: (entries: unknown[])=>void;
  calendar.load.mockReturnValue(new Promise(resolve => {release=resolve;}));
  let html = '';
  const errors: unknown[] = [];
  const sink = new PassThrough();
  sink.on('data', chunk => { html += chunk.toString(); });
  const ended = new Promise<void>(resolve => sink.on('end', resolve));
  const stream = renderToPipeableStream(React.createElement(HomePage), {
    onShellReady: () => stream.pipe(sink), onError: error => {errors.push(error);},
  });
  try {
    await vi.waitFor(() => expect(html).toContain('People, Access and Culture'));
    expect(html).toContain('Loading upcoming observances');
    expect(html).not.toContain('Test observance');
    release([{id:'test',href:'/calendar#test',name:'Test observance',start:'2026-11-27',end:'2026-11-27'}]);
    await ended;
    expect(html).toContain('Test observance');
    expect(errors).toEqual([]);
    // Owner, 2026-12-20: the home page does not reintroduce the program. No introduction video, link or heading.
    expect(html).not.toMatch(/<video\b/i);
    expect(html).not.toContain('/videos/introduction');
    expect(html).not.toMatch(/watch the introduction/i);
  } finally { stream.abort(); sink.destroy(); }
});

it('no page, component or content file links to the retired introduction video', () => {
  // The recording stays in public/videos/introduction; nothing the application serves points to it.
  const root = path.resolve(__dirname, '../..');
  const files = execFileSync('git', ['ls-files', '-z', '--', 'app', 'components', 'lib'], {cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024})
    .split('\0').filter(file => /\.(?:tsx?|json|css|mjs)$/.test(file) && !/\.test\.tsx?$/.test(file));
  expect(files.length).toBeGreaterThan(1000);
  const linking = files.filter(file => /videos\/introduction\b|introduction-video|IntroductionVideo/.test(readFileSync(path.join(root, file), 'utf8')));
  expect(linking).toEqual([]);
});
