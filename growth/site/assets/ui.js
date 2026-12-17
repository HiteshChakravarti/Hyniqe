// Shared helpers for the dashboard preview and the free check.
import { AGENTS } from './data.js';

export const $ = (s, root = document) => root.querySelector(s);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Event lines from the product use **bold** markdown; escape first, then bold.
export const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
export const agentName = (id) => AGENTS.find((a) => a.id === id)?.name ?? id;
export const STATUS = { published: 'Published', done: 'Done', pending_approval: 'Needs approval', changes_requested: 'Changes requested', rejected: 'Rejected', replied: 'Replied', new: 'New', qualified: 'Qualified', disqualified: 'Ignored' };
export const tag = (s, label) => `<span class="tag s-${esc(s)}">${esc(label ?? STATUS[s] ?? s)}</span>`;
export const waiting = (c) => c.tasks.filter((t) => t.status === 'pending_approval' || t.status === 'changes_requested');

export function ring(score, verdict, track = 'rgba(159,227,242,.12)') {
  const color = verdict === 'Healthy' ? '#6fe0b3' : verdict === 'Needs work' ? '#f7c35f' : '#ff8fb5';
  const r = 40, c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 96 96" role="img" aria-label="Score ${score} out of 100">
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="${track}" stroke-width="8"/>
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - score / 100)}" transform="rotate(-90 48 48)"/>
    <text x="48" y="57" text-anchor="middle" fill="${color}" style="font:700 26px var(--sans);letter-spacing:-.04em">${score}</text></svg>`;
}
