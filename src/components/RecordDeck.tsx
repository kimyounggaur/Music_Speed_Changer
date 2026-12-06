/* Lucian UX/UI Prompt #055 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#055 */
import type { CSSProperties } from 'react';
import './RecordDeck.css';

const colors = [
  ['#FF8A65', '#B04FD0'],
  ['#5B8CFF', '#22C3A6'],
  ['#FFC24B', '#E5484D'],
  ['#34B6C7', '#7774D9'],
] as const;

/** Stable palette for the loaded track; decorative only, no playback state. */
function getPalette(trackId: string) {
  let hash = 0;
  for (const character of trackId) {
    hash = (Math.imul(31, hash) + character.charCodeAt(0)) >>> 0;
  }
  return colors[hash % colors.length];
}

interface RecordDeckProps {
  trackId: string;
  title: string;
  isPlaying: boolean;
  reverse: boolean;
}

export function RecordDeck({ trackId, title, isPlaying, reverse }: RecordDeckProps) {
  const [first, second] = getPalette(trackId);
  const colors = { '--record-a': first, '--record-b': second } as CSSProperties;

  return (
    <div
      className={`record-deck${isPlaying ? ' is-playing' : ''}${reverse ? ' is-reverse' : ''}`}
      style={colors}
      aria-hidden="true"
    >
      <div className="record-deck-inner">
        <div className="record-deck-disc">
          <div className="record-deck-vinyl" />
        </div>
        <div className="record-deck-sleeve" key={trackId}>
          <b>{title}</b>
          <span>TEMPOWEB</span>
        </div>
        <span className="record-deck-arm"><i /></span>
      </div>
    </div>
  );
}
