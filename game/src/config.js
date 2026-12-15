// Tunables, modes, wing metadata, and forensic storage keys for The Restorer's Glass.

export const PLATE_W = 840;
export const PLATE_H = 700;

export const LOUPE_ZOOM = 2.5;
export const LOUPE_RADIUS = 80;

export const MISS_PENALTY_SEC = 5;
export const RAKING_CHARGES = 2;
export const RAKING_DURATION = 6.0;
export const HINT_CHARGES = 3;
export const MAX_STREAK = 6;
export const BLITZ_SECONDS = 90;

export const STORAGE_KEY = 'restorers-glass.archive.v1';

export const PLAY_MODES = {
  campaign: { id: 'campaign', label: 'Campaign', timed: true, penalty: true },
  daily: { id: 'daily', label: 'Daily Case', timed: true, penalty: true },
  blitz: { id: 'blitz', label: 'Blitz 90s', timed: true, penalty: true },
  zen: { id: 'zen', label: 'Zen Study', timed: false, penalty: false },
};

export const WINGS = [
  { id: 1, name: 'Wing I · Guild Studio', diffTarget: 10, timerSec: 180 },
  { id: 2, name: 'Wing II · Grand Gallery', diffTarget: 12, timerSec: 210 },
  { id: 3, name: 'Wing III · Vault of Forgeries', diffTarget: 14, timerSec: 240 },
];
