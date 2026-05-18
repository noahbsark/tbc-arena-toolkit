/* TBC Arena Toolkit - static, local-only JavaScript */
const $ = (id) => document.getElementById(id);

const SOURCES = {
  points: 'Blizzard TBC Anniversary arena-points post: 10 games required, best eligible bracket pays, bracket multipliers 2v2=.76, 3v3=.88, 5v5=1.0.',
  comps: 'Comp tiers seeded from Skill Capped TBC Classic Anniversary Patch 2.5.5 tier lists, then condensed into practical plans.',
  macros: 'Macro syntax/patterns seeded from Skill Capped TBC macro pages, Wowhead arena macro guide, and classic focus macro references.'
};

const COMPS = {
  '2v2': [
    {
      id: 'dpr', name: 'Disc Priest / Rogue', tier: 'S', style: 'Control + setup burst',
      win: ['Force trinket with Sap/Cheap/Kidney, then Blind or fear into kill window.', 'Use Priest dispels and Mana Burn to win slower games after Rogue pressure creates space.', 'Reset when enemy cooldowns are high value; do not tunnel through bad DRs.'],
      opener: ['Sap off-target when possible.', 'Rogue opens healer or DPS based on trinket/position.', 'Priest plays near pillar, dispels kill target, looks for Psychic Scream after Sap/Blind pressure.'],
      targets: ['Versus healer/DPS: often pressure DPS, swap healer after trinket or bad position.', 'Versus double DPS: kill the squishier target while controlling the second.', 'Versus Druid teams: punish Druid when caught out of form or out of pillar.'],
      dangers: ['Rogue dying without Cloak/Vanish value.', 'Priest pushed into open and locked on heals.', 'Overlapping Blind with fear/DR.']
    },
    {
      id: 'rogue-mage', name: 'Rogue / Frost Mage', tier: 'S', style: 'Explosive CC chain',
      win: ['Create long CC chains while bursting one target from stuns and Shatter windows.', 'Reset aggressively with Vanish, Ice Block, Nova, and line-of-sight.', 'Win by tempo; long mana games are usually worse than clean resets.'],
      opener: ['Sap one, open the other with Cheap Shot.', 'Mage follows with Polymorph or Counterspell on healer/caster.', 'Use Nova/Deep Freeze does not exist in TBC: rely on Frost Nova, Cone of Cold, Counterspell, and Shatter burst.'],
      targets: ['Priests and Shamans can die in full stuns with Counterspell coverage.', 'Warlocks require careful pet/DoT management and resets.', 'Druids are killable during stuns if caught out of form.'],
      dangers: ['DoTs preventing resets.', 'Mage trinketing too early.', 'Rogue using Blind into existing Polymorph DR without purpose.']
    },
    {
      id: 'lock-druid', name: 'Affliction Warlock / Resto Druid', tier: 'S', style: 'Drain + rot control',
      win: ['Spread DoTs, force defensive dispels, and drain healer mana.', 'Druid avoids swaps with mobility while Cycloning kill attempts.', 'Win through attrition unless a target overextends into Fear/Death Coil.'],
      opener: ['Warlock establishes DoTs and pet positioning.', 'Druid starts safe, avoids early Rogue/Mage all-in, and Cyclones during enemy cooldowns.', 'Use Fear chains after interrupts/trinkets are pressured.'],
      targets: ['Rot both targets; swap to whichever has no defensive or is caught in bad position.', 'Drain Priests/Shamans aggressively when safe.', 'Against double DPS, survive opener first, then stabilize and rot.'],
      dangers: ['Felhunter dying for free.', 'Druid caught in caster form without trinket.', 'Warlock overextending away from Druid line.']
    },
    {
      id: 'war-druid', name: 'Arms Warrior / Resto Druid', tier: 'A', style: 'Mortal Strike pressure',
      win: ['Warrior maintains uptime and Mortal Strike; Druid wins positioning and mana.', 'Cyclone low targets or enemy healer to deny recovery.', 'Punish teams that cannot peel Warrior consistently.'],
      opener: ['Warrior starts on accessible target and builds pressure.', 'Druid avoids early CC, keeps Lifebloom rolling, looks for Cyclone after trinket.', 'Save Intercept/Pummel for real kill windows.'],
      targets: ['Often train cloth/leather DPS; swap healer if caught without mobility.', 'Versus Priest/Rogue, deny Rogue restealths and pressure Priest when possible.', 'Versus Warlock/Druid, uptime and pet pressure matter.'],
      dangers: ['Warrior kited on bad maps.', 'Druid forced into open by drinking greed.', 'No plan into heavy roots/fears.']
    },
    {
      id: 'hunter-druid', name: 'Hunter / Resto Druid', tier: 'A', style: 'Kite + mana control',
      win: ['Use Viper Sting, traps, pet pressure, and Druid mobility to exhaust healers.', 'Create trap windows with Scatter Shot or teammate CC.', 'Win long games with mana advantage.'],
      opener: ['Hunter establishes range and pet pressure.', 'Druid plays far enough to avoid swaps but close enough for dispels/heals.', 'Trap healer when kill target has pressure.'],
      targets: ['Drain healers; kill overextended DPS or pet if it creates control.', 'Against double DPS, kite and survive opener.', 'Against Druids, punish shapeshift/mana windows.'],
      dangers: ['Hunter dead-zoned or stuck without peel.', 'Trap DR wasted.', 'Pet dying before pressure is established.']
    }
  ],
  '3v3': [
    {
      id: 'rmp', name: 'Rogue / Frost Mage / Disc Priest', tier: 'S', style: 'Setup control',
      win: ['Win with coordinated Sap, Poly, Blind, fear, Counterspell, and Kidney Shot kill windows.', 'Force trinkets early, then execute on the next clean DR setup.', 'Priest dispels offensively and defensively while protecting mana.'],
      opener: ['Sap healer/off-target; Rogue opens kill target.', 'Mage Polymorphs second target or controls healer.', 'Priest dispels kill target and plays for fear when enemy trinkets are pressured.'],
      targets: ['Kill overextended healers/casters in stuns.', 'Swap frequently when Ice Block, trinket, Pain Suppression, or other saves are used.', 'Against Warlock teams, manage pet/DoTs before committing.'],
      dangers: ['DR chaos from unplanned Polymorph/Blind/fear.', 'Priest caught in midfield.', 'Mage using Counterspell outside kill windows.']
    },
    {
      id: 'rlp', name: 'Rogue / Affliction Warlock / Disc Priest', tier: 'S', style: 'Control + rot',
      win: ['Rogue disruption plus Warlock rot creates impossible healer globals.', 'Use Fear, Blind, Kidney, Death Coil, and Silence/dispels to create kill chains.', 'Priest supports with offensive dispel, fear, and Mana Burn when safe.'],
      opener: ['Rogue controls healer or key DPS.', 'Warlock spreads DoTs and protects Felhunter.', 'Priest avoids early swaps while enabling dispels and fears.'],
      targets: ['Rot multiple targets; kill whoever trinkets badly or loses defensive coverage.', 'Priests/Shamans can crumble under dispel + lock pressure.', 'Punish Druids when Rogue connects during caster-form windows.'],
      dangers: ['Warlock pet dying.', 'Rogue isolated behind pillar.', 'Priest overextending for fear into counter-CC.']
    },
    {
      id: 'mlp', name: 'Mage / Affliction Warlock / Disc Priest', tier: 'S', style: 'Caster control',
      win: ['Layer Polymorph, Fear, Counterspell, Spell Lock, and Mana Burn while rot builds.', 'Force healers into bad positioning with caster pressure.', 'Survive melee openers, then turn the game with CC chains.'],
      opener: ['Warlock dots safely; Mage controls melee or healer.', 'Priest dispels and burns when enemies are controlled.', 'Preserve Ice Block and pet cooldowns for enemy burst.'],
      targets: ['Often pressure healer with burns while killing caster/DPS in control.', 'Against melee cleaves, peel and punish overextension.', 'Against RMP, protect Priest and deny clean openers.'],
      dangers: ['Both casters kicked at once.', 'Priest locked out without peels.', 'Pet death reducing Spell Lock pressure.']
    },
    {
      id: 'wld', name: 'Arms Warrior / Affliction Warlock / Resto Druid', tier: 'A', style: 'Sustained pressure',
      win: ['Warrior applies Mortal Strike while Warlock spreads DoTs; Druid keeps team mobile and stable.', 'Outlast through pressure and mana while threatening swaps on bad positioning.', 'Cyclone and Fear deny recovery.'],
      opener: ['Warrior starts on accessible target; Warlock dots team.', 'Druid stays safe and uses Cyclone to stop cooldowns.', 'Coordinate Pummel/Spell Lock with pressure spikes.'],
      targets: ['Train cloth/healer when reachable; rot everything else.', 'Against RMP, survive opener and disrupt resets.', 'Against caster cleaves, line well and punish exposed casters.'],
      dangers: ['Warlock trained without Druid line.', 'Warrior peeled indefinitely.', 'Druid drinks punished by Rogue/Mage teams.']
    },
    {
      id: 'shadowplay', name: 'Shadow Priest / Affliction Warlock / Resto Shaman', tier: 'A', style: 'Rot + purge',
      win: ['DoT pressure plus Purge/Bloodlust-style tempo creates huge damage windows.', 'Use Fear, Silence, Death Coil, and Earth Shock to deny casts.', 'Win by overwhelming dispel and healing globals.'],
      opener: ['Spread DoTs early and protect Shaman.', 'Purge key buffs before damage spikes.', 'Use Tremor/Grounding carefully into fear/cast teams.'],
      targets: ['Rot teams down; swap to healers when Purge opens kill windows.', 'Against melee, kite and punish overextension.', 'Against Priest teams, mana pressure and dispels matter.'],
      dangers: ['Shaman trained with no peel.', 'Warlock or Priest locked during burst.', 'Poor Tremor timing into Fear chains.']
    }
  ]
};

const ENEMY_PLANS = [
  { id: 'healer-dps', name: 'Healer + DPS', plan: ['Force trinket from healer or DPS before committing long CC.', 'Track enemy defensive cooldowns; do not overlap your biggest CC into immunities.', 'When unsure, pressure DPS and swap healer when they step into fear/blind/poly range.'] },
  { id: 'double-dps', name: 'Double DPS', plan: ['Survive opener first; trade defensive cooldowns early rather than dying with them.', 'Control the highest burst target and kill the target with fewer escapes.', 'Do not chase behind pillars if your healer/support cannot follow.'] },
  { id: 'rmp-style', name: 'RMP / setup comp', plan: ['Deny clean openers with combat, pet positioning, and conservative trinket use.', 'Punish Mage/Rogue cooldowns after their first setup fails.', 'Avoid stacking so one fear/poly chain does not control the whole team.'] },
  { id: 'lock-druid-style', name: 'Warlock/Druid or rot comp', plan: ['Protect dispeller/healer mana and avoid fighting in the open forever.', 'Kill or pressure Felhunter when it creates a safer CC window.', 'Commit during Druid bad position, no trinket, or after Death Coil/Spell Lock is unavailable.'] },
  { id: 'war-druid-style', name: 'Warrior/Druid pressure', plan: ['Peel Warrior during Mace Stun/Death Wish-style pressure windows.', 'Punish Druid drinks and caster-form Cyclones.', 'Keep Mortal Strike target stable; force Warrior to swap through roots, novas, and fears.'] },
  { id: 'caster-cleave', name: 'Caster cleave', plan: ['Line-of-sight coordinated casts and avoid double lockouts.', 'Use interrupts on kill windows, not random casts.', 'Pressure pets/totems when it reduces control or burst.'] }
];

const CLASS_SPELLS = {
  Mage: ['Polymorph', 'Counterspell', 'Spellsteal', 'Remove Lesser Curse', 'Frost Nova'],
  Rogue: ['Blind', 'Kick', 'Sap', 'Cheap Shot', 'Kidney Shot', 'Gouge'],
  Priest: ['Dispel Magic', 'Psychic Scream', 'Mana Burn', 'Power Word: Shield', 'Fear Ward'],
  Warlock: ['Fear', 'Death Coil', 'Spell Lock', 'Devour Magic', 'Banish'],
  Druid: ['Cyclone', 'Entangling Roots', 'Hibernate', 'Nature\'s Swiftness', 'Remove Curse'],
  Warrior: ['Pummel', 'Intercept', 'Charge', 'Disarm', 'Spell Reflection'],
  Hunter: ['Scatter Shot', 'Freezing Trap', 'Silencing Shot', 'Viper Sting', 'Intimidation'],
  Shaman: ['Earth Shock', 'Purge', 'Grounding Totem', 'Tremor Totem', 'Nature\'s Swiftness'],
  Paladin: ['Hammer of Justice', 'Blessing of Freedom', 'Blessing of Protection', 'Cleanse', 'Divine Favor']
};

const MACRO_TYPES = [
  { id: 'focus-mod', name: 'Target or modifier-focus cast' },
  { id: 'focus-only', name: 'Focus cast' },
  { id: 'arena123', name: 'Arena1/2/3 cast set' },
  { id: 'target-arena', name: 'Target arena1/2/3 set' },
  { id: 'party123', name: 'Party1/2/self cast set' },
  { id: 'set-focus', name: 'Set / clear focus' },
  { id: 'pet-focus', name: 'Pet focus cast' },
  { id: 'warrior-stance', name: 'Warrior stance dance' }
];

let lastWeekly = 0;

function baseArenaPoints(rating) {
  const r = Math.max(0, Number(rating) || 0);
  if (r <= 1500) return 0.22 * r + 14;
  return 1511.26 / (1 + 1639.28 * Math.exp(-0.00412 * r));
}

function bracketPoints(rating, bracket) {
  const multipliers = { '2v2': 0.76, '3v3': 0.88, '5v5': 1 };
  return Math.floor(baseArenaPoints(rating) * multipliers[bracket]);
}

function updatePoints() {
  const rows = [
    { bracket: '2v2', rating: +$('rating2').value, games: +$('games2').value },
    { bracket: '3v3', rating: +$('rating3').value, games: +$('games3').value },
    { bracket: '5v5', rating: +$('rating5').value, games: +$('games5').value }
  ].map(row => ({ ...row, eligible: row.games >= 10, points: bracketPoints(row.rating, row.bracket) }));
  const best = rows.filter(r => r.eligible).sort((a, b) => b.points - a.points)[0];
  lastWeekly = best ? best.points : 0;
  $('pointsResults').innerHTML = rows.map(row => `
    <div class="result-card ${best && best.bracket === row.bracket ? 'best' : ''}">
      <h3>${row.bracket}</h3>
      <div class="result-number">${row.points}</div>
      <p class="${row.eligible ? 'status-good' : 'status-bad'}">${row.eligible ? 'Eligible' : 'Needs 10 games'}</p>
      <p class="helper">Rating ${row.rating || 0}; games ${row.games || 0}. ${best && best.bracket === row.bracket ? 'This is your payout bracket.' : ''}</p>
    </div>`).join('');
  updatePurchasePlan();
}

function updatePurchasePlan() {
  const current = Math.max(0, +$('currentPoints').value || 0);
  const cost = Math.max(0, +$('targetCost').value || 0);
  const override = $('weeklyOverride').value === '' ? null : Math.max(0, +$('weeklyOverride').value || 0);
  const weekly = override ?? lastWeekly;
  const remaining = Math.max(0, cost - current);
  const weeks = weekly > 0 ? Math.ceil(remaining / weekly) : Infinity;
  $('purchasePlan').innerHTML = remaining === 0
    ? `You can buy this now. You have <strong>${current}</strong> points and the target costs <strong>${cost}</strong>.`
    : weekly > 0
      ? `You need <strong>${remaining}</strong> more points. At <strong>${weekly}</strong> points/week, that is about <strong>${weeks}</strong> weekly payout${weeks === 1 ? '' : 's'}.`
      : `No eligible weekly payout yet. Play at least 10 games in a bracket, then this will estimate weeks remaining.`;
}

function populateComps() {
  const bracket = $('bracketSelect').value;
  $('compSelect').innerHTML = COMPS[bracket].map(c => `<option value="${c.id}">${c.name} (${c.tier})</option>`).join('');
  $('enemySelect').innerHTML = ENEMY_PLANS.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
  renderComp();
}

function currentComp() {
  return COMPS[$('bracketSelect').value].find(c => c.id === $('compSelect').value) || COMPS[$('bracketSelect').value][0];
}

function list(items) { return `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`; }

function renderComp() {
  const c = currentComp();
  $('compCard').innerHTML = `
    <div class="info-box">
      <h3>${c.name} <span class="pill">${c.tier} · ${c.style}</span></h3>
      <p class="helper">Source note: ${SOURCES.comps}</p>
    </div>
    <div class="info-grid">
      <div class="info-box"><h4>Win condition</h4>${list(c.win)}</div>
      <div class="info-box"><h4>Opener</h4>${list(c.opener)}</div>
      <div class="info-box"><h4>Target plan</h4>${list(c.targets)}</div>
      <div class="info-box"><h4>Danger points</h4>${list(c.dangers)}</div>
    </div>`;
  renderMatchup();
}

function renderMatchup() {
  const c = currentComp();
  const enemy = ENEMY_PLANS.find(e => e.id === $('enemySelect').value) || ENEMY_PLANS[0];
  const note = $('customNote').value.trim();
  $('matchupCard').innerHTML = `
    <div class="info-box">
      <h4>${c.name} into ${enemy.name}</h4>
      ${list(enemy.plan)}
      ${note ? `<p><strong>Your note:</strong> ${escapeHtml(note)}</p>` : ''}
    </div>`;
}

function matchupText() {
  const c = currentComp();
  const enemy = ENEMY_PLANS.find(e => e.id === $('enemySelect').value) || ENEMY_PLANS[0];
  const note = $('customNote').value.trim();
  return `${c.name} into ${enemy.name}\n\nWin condition:\n- ${c.win.join('\n- ')}\n\nMatchup plan:\n- ${enemy.plan.join('\n- ')}${note ? `\n\nPersonal note: ${note}` : ''}`;
}

function populateMacros() {
  $('classSelect').innerHTML = Object.keys(CLASS_SPELLS).map(c => `<option>${c}</option>`).join('');
  $('macroType').innerHTML = MACRO_TYPES.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
  $('classSelect').value = 'Mage';
  $('spellInput').value = 'Polymorph';
  renderSuggestions();
  renderMacro();
}

function renderSuggestions() {
  const cls = $('classSelect').value;
  $('macroSuggestions').innerHTML = CLASS_SPELLS[cls].map(spell => `<button type="button" class="chip" data-spell="${spell.replace(/"/g, '&quot;')}">${spell}</button>`).join('');
}

function spellWithRank() {
  return `${$('spellInput').value.trim() || 'Polymorph'}${$('rankInput').value.trim() || ''}`;
}

function tooltipLine(spell) { return $('includeTooltip').checked ? `#showtooltip ${spell}\n` : ''; }

function renderMacro() {
  const type = $('macroType').value;
  const spell = spellWithRank();
  const mod = $('modifierSelect').value;
  let macro = '';
  if (type === 'focus-mod') {
    macro = `${tooltipLine(spell)}/cast [mod:${mod},@focus,exists,harm,nodead] ${spell}; ${spell}`;
  } else if (type === 'focus-only') {
    macro = `${tooltipLine(spell)}/cast [@focus,exists,harm,nodead] ${spell}`;
  } else if (type === 'arena123') {
    macro = [1,2,3].map(n => `${tooltipLine(spell)}/cast [@arena${n},exists,harm,nodead] ${spell}`).join('\n\n');
  } else if (type === 'target-arena') {
    macro = `/target arena1\n\n/target arena2\n\n/target arena3`;
  } else if (type === 'party123') {
    macro = `${tooltipLine(spell)}/cast [mod:${mod},@player] ${spell}; [@party1,exists,nodead] ${spell}\n\n${tooltipLine(spell)}/cast [@party2,exists,nodead] ${spell}`;
  } else if (type === 'set-focus') {
    macro = `#showtooltip\n/focus [@mouseover,exists,nodead]; [exists,nodead]\n/clearfocus [mod:${mod}]`;
  } else if (type === 'pet-focus') {
    macro = `${tooltipLine(spell)}/cast [@focus,exists,harm,nodead] ${spell}`;
  } else if (type === 'warrior-stance') {
    macro = `${tooltipLine(spell)}/cast Berserker Stance\n/cast [mod:${mod},@focus,exists,harm,nodead] ${spell}; ${spell}`;
  }
  $('macroOutput').value = macro;
}

function saveMacro() {
  const saved = JSON.parse(localStorage.getItem('tbcArenaMacros') || '[]');
  saved.unshift({ label: `${$('classSelect').value} - ${$('spellInput').value || 'Macro'}`, text: $('macroOutput').value, date: new Date().toISOString() });
  localStorage.setItem('tbcArenaMacros', JSON.stringify(saved.slice(0, 50)));
  renderSaved();
  toast('Saved favorite');
}

function renderSaved() {
  const saved = JSON.parse(localStorage.getItem('tbcArenaMacros') || '[]');
  $('savedMacros').innerHTML = saved.length ? saved.map((item, idx) => `
    <div class="saved-item">
      <strong>${escapeHtml(item.label)}</strong>
      <pre>${escapeHtml(item.text)}</pre>
      <button class="button" type="button" data-copy-saved="${idx}">Copy</button>
    </div>`).join('') : '<p class="helper">No saved macros yet.</p>';
}

function exportData() {
  const payload = { macros: JSON.parse(localStorage.getItem('tbcArenaMacros') || '[]'), exportedAt: new Date().toISOString(), app: 'TBC Arena Toolkit' };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tbc-arena-toolkit-data.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      if (Array.isArray(payload.macros)) {
        localStorage.setItem('tbcArenaMacros', JSON.stringify(payload.macros.slice(0, 50)));
        renderSaved();
        toast('Imported data');
      } else throw new Error('No macros array found');
    } catch (err) { toast('Invalid JSON import'); }
  };
  reader.readAsText(file);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => toast('Copied')).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Copied');
  });
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
}

function bindEvents() {
  ['rating2','rating3','rating5','games2','games3','games5','currentPoints','targetCost','weeklyOverride'].forEach(id => $(id).addEventListener('input', updatePoints));
  $('bracketSelect').addEventListener('change', populateComps);
  $('compSelect').addEventListener('change', renderComp);
  $('enemySelect').addEventListener('change', renderMatchup);
  $('customNote').addEventListener('input', renderMatchup);
  $('copyMatchup').addEventListener('click', () => copyText(matchupText()));
  $('classSelect').addEventListener('change', () => { renderSuggestions(); $('spellInput').value = CLASS_SPELLS[$('classSelect').value][0]; renderMacro(); });
  ['macroType','spellInput','modifierSelect','rankInput','includeTooltip'].forEach(id => $(id).addEventListener('input', renderMacro));
  $('macroSuggestions').addEventListener('click', e => { if (e.target.dataset.spell) { $('spellInput').value = e.target.dataset.spell; renderMacro(); } });
  $('copyMacro').addEventListener('click', () => copyText($('macroOutput').value));
  $('saveMacro').addEventListener('click', saveMacro);
  $('clearFavorites').addEventListener('click', () => { localStorage.removeItem('tbcArenaMacros'); renderSaved(); toast('Favorites cleared'); });
  $('savedMacros').addEventListener('click', e => { const idx = e.target.dataset.copySaved; if (idx !== undefined) { const saved = JSON.parse(localStorage.getItem('tbcArenaMacros') || '[]'); copyText(saved[idx].text); } });
  $('exportData').addEventListener('click', exportData);
  $('importData').addEventListener('change', e => importData(e.target.files[0]));
}

populateComps();
populateMacros();
renderSaved();
bindEvents();
updatePoints();
