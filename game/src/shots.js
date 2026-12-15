// Deterministic screenshot staging (?shot=cover|raking|vault|certificate)
// driving the real game rules and renderer for the 4 exhibition screenshots.

import { TABLEAUX } from './tableaux.js';

export function stageShot(shotName, engine) {
  const { state, loadCase, inspectPoint, triggerRakingLight, triggerHint } = engine;

  if (shotName === 'cover') {
    // 1. Set I Horologist's Sunlit Atelier w/ active 2.5x Brass Loupe + Twin MIRROR reticle,
    //    3 found markers, named bottom Evidence chips, volumetric sunbeams, zero modal overlay.
    loadCase(0, 'campaign');
    const t = TABLEAUX[0];
    inspectPoint(t.diffs[0].x, t.diffs[0].y, 'orig'); // Clock XII->IX
    inspectPoint(t.diffs[5].x, t.diffs[5].y, 'forg'); // Escapement Gem
    inspectPoint(t.diffs[9].x, t.diffs[9].y, 'forg'); // Wax Ledger
    state.timeLeft = 152;
    state.findPulses = [];
    state.popups = [];
    state.loupeEnabled = true;
    state.cursorActive = true;
    state.activeSide = 'forg';
    // Position loupe directly over the Open Gold Pocket Watch difference so zoom magnifies it richly!
    state.cursorX = t.diffs[7].x;
    state.cursorY = t.diffs[7].y;
    state.clueMessage = 'Inspecting Pocket Watch with 2.5× Loupe [M] — Twin MIRROR tracks Original Plate.';
    return;
  }

  if (shotName === 'raking') {
    // 2. Set II Celestial Orrery Chamber w/ glowing Raking-Light Conservation Beam
    //    + Lantern Clue Hint + combo streak!
    loadCase(5, 'campaign');
    const t = TABLEAUX[5];
    inspectPoint(t.diffs[1].x, t.diffs[1].y, 'forg'); // Vaulted Oculus
    inspectPoint(t.diffs[4].x, t.diffs[4].y, 'orig'); // Astrolabe Hand
    inspectPoint(t.diffs[7].x, t.diffs[7].y, 'forg'); // Orrery Rings
    inspectPoint(t.diffs[9].x, t.diffs[9].y, 'forg'); // Desk Lantern
    state.findPulses = [];
    state.popups = [];
    triggerHint(); // Lights Lantern Clue on unfound #1 Oak Cornice
    triggerRakingLight();
    state.rakingTimer = 2.85; // Sweeps golden oblique beam right across center Orrery/Zodiac!
    state.timeLeft = 178;
    state.loupeEnabled = false;
    state.cursorActive = false;
    return;
  }

  if (shotName === 'vault') {
    // 3. Set III Alchemist's Candlelit Vault w/ candlelit chiaroscuro, BELLADONNA->MANDRAKE,
    //    alembic loupe/reticle, and -5s false-tap crimson X!
    loadCase(8, 'campaign');
    const t = TABLEAUX[8];
    inspectPoint(t.diffs[3].x, t.diffs[3].y, 'forg'); // BELLADONNA Tag
    inspectPoint(t.diffs[7].x, t.diffs[7].y, 'orig'); // Reagent Phials
    inspectPoint(t.diffs[11].x, t.diffs[11].y, 'forg'); // Crate XII->VII
    state.findPulses = [];
    state.popups = [];
    // Deliberate false tap at empty flagstone area for crimson wax X + -5s popup
    inspectPoint(0.37, 0.25, 'forg');
    state.missBlots[0].age = 0.22;
    state.popups[state.popups.length - 1].age = 0.22;
    state.shakeTimer = 0;
    state.timeLeft = 194;
    state.loupeEnabled = true;
    state.cursorActive = true;
    state.activeSide = 'forg';
    // Loupe inspecting Emerald Alembic!
    state.cursorX = t.diffs[5].x;
    state.cursorY = t.diffs[5].y - 0.045;
    state.clueMessage = 'False tap (-5s penalty). Loupe magnifying Emerald Alembic coils [M].';
    return;
  }

  if (shotName === 'certificate') {
    // 4. Split-Panel AUTHENTICATED · 3-STAR CONSERVATOR Certificate docked inside RIGHT frame
    //    listing #1-#10 Evidence Notes while leaving marked Original Atelier visible on LEFT!
    loadCase(0, 'campaign');
    const t = TABLEAUX[0];
    state.timeLeft = 148;
    for (const diff of t.diffs) {
      inspectPoint(diff.x, diff.y, 'forg');
    }
    state.cursorActive = false;
    return;
  }
}
