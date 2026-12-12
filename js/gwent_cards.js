/**
 * MYTHOS GWENT — Modular Card & Ability Framework
 *
 * To add a new card:
 *   1. Add an entry to `CARDS` below (or call `window.MythosGwentCards.registerCard({...})`).
 *   2. Use built-in `effects` descriptors and/or a custom `onPlay(ctx)` hook.
 *   3. Add the card's `id` to a deck in `DECK_RECIPES` (e.g., `standard`).
 *
 * Built-in `effects` types:
 *   - { type: 'damage_row', rows: ['melee'], amount: 2, sound: 'fire' }
 *   - { type: 'damage_strongest_enemy', rows: ['melee','ranged'], amount: 3, sound: 'poison' }
 *   - { type: 'boost_row_allies', amount: 2, excludeSelf: true, sound: 'rock' }
 *   - { type: 'boost_self_if_ally', allyId: 'werewolf', sameRowOnly: true, amount: 2 }
 *   - { type: 'boost_self_if_trailing', amount: 4, sound: 'heal' }
 *   - { type: 'boost_self_if_alone', amount: 5 }
 *   - { type: 'summon_token', tokenId: '<token_id>', row: 'melee', sound: 'heal' }
 *   - { type: 'boost_role_allies', roles: ['tank','warrior'], amount: 1, excludeSelf: true }
 *   - { type: 'draw_cards', count: 1 }
 */

(function () {
  'use strict';

  const ROW_ICONS = {
    melee: '⚔️',
    ranged: '🏹',
    agile: '🦅',
    spell_trap: '🔮',
    commander: '👑'
  };

  const ROW_LABELS = {
    melee: 'Melee',
    ranged: 'Ranged',
    agile: 'Agile',
    spell_trap: 'Spell / Trap',
    commander: 'Commander'
  };

  /** Deploy an eligible Goblin Army card from hand onto the board and resolve its ability. */
  function playExtraGoblinArmyFromHand(ctx, { sourceName, title, sound = 'howl', maxStars = Infinity, optional = false }) {
    const { game, team, targetRow, logType } = ctx;
    if (game?.state?._suppressExtraGoblinPlay) return;
    const player = game.state?.players?.[team];
    if (!player || !Array.isArray(player.hand) || player.hand.length === 0) return;

    const candidates = [];
    let bestIdx = -1;
    let bestScore = -1;
    player.hand.forEach((c, idx) => {
      const def = CARDS[c.id];
      const role = c.role || def?.role;
      const stars = Number(c.stars ?? def?.stars ?? 0);
      if (role === 'Goblin Army' && stars <= maxStars) {
        candidates.push(c);
        const score = stars * 100 + (c.power || 0);
        if (score > bestScore) {
          bestScore = score;
          bestIdx = idx;
        }
      }
    });

    if (bestIdx === -1) return;

    const isAi = game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2);
    if (optional && !isAi && typeof game.promptOptionalHandPlay === 'function') {
      game.promptOptionalHandPlay({
        team,
        targetRow,
        logType,
        sourceName,
        title,
        sound,
        candidates
      });
      return;
    }

    const [bonusCard] = player.hand.splice(bestIdx, 1);
    if (game._simSummoningSickness) bonusCard.attackedThisTurn = true;
    const bonusRow = bonusCard.row === 'agile'
      ? (targetRow || 'ranged')
      : (bonusCard.row || 'melee');
    const bonusPreMyScore = game.getTotalScore(team);
    const bonusPreOppScore = game.getTotalScore(team === 1 ? 2 : 1);
    const bonusAlliesBefore = game.getAllBoardCards(team).length;

    player.rows[bonusRow].push(bonusCard);
    if (typeof playSound === 'function') playSound(sound);
    game.log(
      `${title}! ${sourceName} also plays ${bonusCard.name} (${bonusCard.power}) to ${ROW_LABELS[bonusRow] || bonusRow}!`,
      logType
    );
    game.showTriggeredCardReveal?.(bonusCard, {
      badge: '⚡ BONUS PLAY',
      team,
      summary: `${sourceName} automatically deployed ${bonusCard.name} to ${ROW_LABELS[bonusRow] || bonusRow}!`,
      durationMs: 3200
    });
    game.state._suppressExtraGoblinPlay = true;
    try {
      game.resolveCardAbility(team, bonusCard, bonusRow, bonusPreMyScore, bonusPreOppScore, bonusAlliesBefore);
    } finally {
      game.state._suppressExtraGoblinPlay = false;
    }
  }

  /** Shared AI score estimator for regular and animated Gooba cards. */
  function estimateGoobaAiValue(ctx) {
    const { game, team } = ctx;
    const player = game.state?.players?.[team];
    let est = 5 + 1; // 5 power + 2 armor value
    const hasGoblinInHand = (player?.hand || []).some(c => {
      const def = CARDS[c.id];
      const role = c.role || def?.role;
      const stars = Number(c.stars ?? def?.stars ?? 0);
      return role === 'Goblin Army' && (stars === 1 || stars === 2);
    });
    if (hasGoblinInHand) est += 4;
    return est;
  }

  /** Shared Blood Thrall onPlay handler for regular and animated Lothar cards. */
  function lotharOnPlay(ctx) {
    const { game, team, oppTeam, card, logType } = ctx;
    const myPlayer = game.state?.players?.[team];
    const oppPlayer = game.state?.players?.[oppTeam];
    if (!myPlayer || !oppPlayer) return;
    const eligible = [];
    ['melee', 'ranged'].forEach(rk => {
      (oppPlayer.rows[rk] || []).forEach(c => {
        const def = CARDS[c.id];
        const stars = Number(c.stars ?? def?.stars ?? 0);
        if (stars === 1 || stars === 2) {
          eligible.push({ card: c, rowKey: rk });
        }
      });
    });
    if (eligible.length === 0) {
      game.log(`🧛 ${card.name}'s Blood Thrall found no 1★ or 2★ enemy creatures to turn.`, logType);
      return;
    }
    const turnEnemyToAlly = (chosen) => {
      if (!chosen || !chosen.card) return;
      const rk = chosen.rowKey || 'melee';
      const list = oppPlayer.rows[rk] || [];
      const idx = list.findIndex(c => c.uid === chosen.card.uid);
      if (idx === -1) return;
      const [turned] = list.splice(idx, 1);
      if (!turned._originalOwnerTeam) turned._originalOwnerTeam = oppTeam;
      myPlayer.rows[rk].push(turned);
      window.soundFX?.playPoison?.();
      game.log(`🧛 ${card.name} turned ${turned.name} (${turned.power}) to your side for the rest of the round!`, logType);
    };
    if (game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2)) {
      eligible.sort((a, b) => (b.card.power || 0) - (a.card.power || 0));
      turnEnemyToAlly(eligible[0]);
    } else {
      game.promptEnemyTargetChoice({
        team,
        logType,
        sourceName: card.name,
        title: '🧛 Blood Thrall — Turn an Enemy Creature',
        subtitle: `Choose a 1★ or 2★ enemy creature for <strong>${card.name}</strong> to turn to your side for the rest of the round:`,
        skipLog: `🧛 ${card.name} held Blood Thrall in reserve.`,
        accentColor: '#f43f5e',
        candidates: eligible,
        onSelect: turnEnemyToAlly
      });
    }
  }

  /** Shared AI score estimator for regular and animated Lothar cards. */
  function lotharAiScore(ctx) {
    const { game, oppTeam } = ctx;
    const oppRows = game.state?.players?.[oppTeam]?.rows;
    let bestEnemy = 0;
    if (oppRows) {
      ['melee', 'ranged'].forEach(rk => {
        (oppRows[rk] || []).forEach(c => {
          const s = Number(c.stars ?? CARDS[c.id]?.stars ?? 0);
          if (s === 1 || s === 2) bestEnemy = Math.max(bestEnemy, c.power || 0);
        });
      });
    }
    return 5 + 2 + bestEnemy * 2;
  }

  function pacifistOnPlay(ctx) {
    const { game, team, rowKey, card, logType } = ctx;
    const myRows = game.state?.players?.[team]?.rows;
    if (!myRows) return;
    const hasPaladin = (rk) => (myRows[rk] || []).some(c => c && c.role === 'The Paladins');
    const rowCount = (rk) => (myRows[rk] || []).length;

    const healRow = (rk) => {
      const list = myRows[rk] || [];
      const rowLabel = rk === 'melee' ? 'Melee' : 'Ranged';
      const battlefield = typeof document !== 'undefined' ? document.getElementById('gwent-battlefield') : null;
      let healedUnits = 0;
      let totalHealed = 0;
      list.forEach(u => {
        if (!u) return;
        const amt = 2;
        u.power = (u.power || 0) + amt;
        healedUnits += 1;
        totalHealed += amt;
        const uEl = battlefield?.querySelector(`.gwent-card[data-uid="${u.uid}"]`);
        if (battlefield && uEl) {
          const bfRect = battlefield.getBoundingClientRect();
          const uRect = uEl.getBoundingClientRect();
          const pop = document.createElement('div');
          pop.className = 'gwent-dmg-pop boost-pop';
          pop.textContent = `+${amt} ❤️`;
          pop.style.left = `${(uRect.left + uRect.width / 2) - bfRect.left}px`;
          pop.style.top = `${(uRect.top + uRect.height / 2) - bfRect.top}px`;
          battlefield.appendChild(pop);
          setTimeout(() => pop.remove(), 680);
        }
      });
      if (totalHealed > 0) {
        window.soundFX?.playHeal?.();
        game.log(`🕊️ ${card.name}'s Vow of Peace healed ${healedUnits} unit(s) (+2 Power each, +${totalHealed} total) in your ${rowLabel} row!`, logType);
      }
    };

    const paladinRows = ['melee', 'ranged'].filter(hasPaladin);
    if (paladinRows.length === 0) return;
    if (paladinRows.length === 1) {
      healRow(paladinRows[0]);
      return;
    }

    if (game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2)) {
      healRow(rowCount('melee') >= rowCount('ranged') ? 'melee' : 'ranged');
    } else {
      game.promptEnemyRowChoice({
        team,
        oppTeam: team,
        logType,
        sourceName: card.name,
        title: '🕊️ Vow of Peace — Choose Paladin Row to Heal (+2)',
        subtitle: `Choose a row containing a Paladin for <strong>${card.name}</strong> to heal all allies by +2 Power (can overheal):`,
        accentColor: '#facc15',
        bgColor: '#1f1a0f',
        titleColor: '#fef08a',
        textColor: '#fef9c3',
        btnBgColor: 'rgba(42,34,16,0.95)',
        meleeLabel: '⚔️ Your Melee Row',
        rangedLabel: '🏹 Your Ranged Row',
        skipLog: `🕊️ ${card.name} held Vow of Peace in quiet reserve.`,
        rowMetaFn: (rk, list) => `${list.length} unit(s) • ❤️ +${list.length * 2} total Power`,
        onSelect: (rk) => healRow(rk)
      });
    }
  }

  function pacifistAiScore(ctx) {
    const { game, team, rowKey } = ctx || {};
    const myRows = game?.state?.players?.[team]?.rows;
    let bestGain = 2;
    if (myRows) {
      const rk = rowKey || 'melee';
      const other = rk === 'melee' ? 'ranged' : 'melee';
      const hasPaladin = (r) => (myRows[r] || []).some(c => c && c.role === 'The Paladins');
      const thisGain = ((myRows[rk] || []).length + 1) * 2;
      const otherGain = hasPaladin(other) ? (myRows[other] || []).length * 2 : 0;
      bestGain = Math.max(thisGain, otherGain);
    }
    return 1 + 2 + 2 + bestGain;
  }

  // ---------------------------------------------------------------------------
  // Card Registry (New Mythos Card Set)
  // ---------------------------------------------------------------------------
  const CARDS = {
    goblin_soldier: {
      id: 'goblin_soldier',
      name: 'Goblin Soldier',
      role: 'Goblin Army',
      element: 'earth',
      stars: 1,
      rarity: 'bronze',
      row: 'melee',
      basePower: 1,
      armor: 0,
      cardImg: 'Cards/Goblin_Soldier_Card.jpg',
      traditionalCardImg: 'Cards/Goblin_Soldier_Traditional.jpg',
      abilityTitle: 'Goblin Muster',
      abilityDesc: 'Pulls all other Goblin Soldiers from your deck into your hand.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'pull_copies_from_deck', cardId: 'goblin_soldier', sound: 'howl', label: '🧌 Goblin Muster' }
      ]
    },

    goblin_archer: {
      id: 'goblin_archer',
      name: 'Goblin Archer',
      role: 'Goblin Army',
      element: 'earth',
      stars: 1,
      rarity: 'bronze',
      row: 'ranged',
      basePower: 1,
      armor: 0,
      cardImg: 'Cards/Goblin_Archer_Card.jpg',
      traditionalCardImg: 'Cards/Goblin_Archer_Traditional.jpg',
      abilityTitle: 'Archer Muster',
      abilityDesc: 'When deployed, also play an extra Goblin Army card from your hand.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [],
      onPlay(ctx) {
        playExtraGoblinArmyFromHand(ctx, {
          sourceName: 'Goblin Archer',
          title: '🏹 Archer Muster',
          sound: 'whip',
          maxStars: Infinity
        });
      },
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const player = game.state?.players?.[team];
        const hasGoblinInHand = (player?.hand || []).some(c => {
          const def = CARDS[c.id];
          return (c.role || def?.role) === 'Goblin Army';
        });
        return 1 + (hasGoblinInHand ? 2 : 0);
      }
    },

    goblin_bully: {
      id: 'goblin_bully',
      name: 'Goblin Bully',
      role: 'Goblin Army',
      element: 'earth',
      stars: 2,
      rarity: 'bronze',
      border: 'silver',
      row: 'melee',
      basePower: 1,
      armor: 2,
      cardImg: 'Cards/Goblin_Bully_Card.jpg',
      traditionalCardImg: 'Cards/Goblin_Bully_Traditional.jpg',
      abilityTitle: 'Pack Bully',
      abilityDesc: 'Gains +1 Power for each other Goblin Army card on your side of the board.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [],
      onPlay(ctx) {
        const { game, team, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        let otherGoblins = 0;
        if (myRows) {
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if (c && c.uid !== card?.uid && (c.role || CARDS[c.id]?.role) === 'Goblin Army') {
                otherGoblins++;
              }
            });
          });
        }
        if (otherGoblins > 0 && card) {
          playSound('howl');
          card.power += otherGoblins;
          game.log(`🧌 ${card.name}'s Pack Bully gained +${otherGoblins} Power (${card.power}) from ${otherGoblins} Goblin Army ${otherGoblins === 1 ? 'ally' : 'allies'} on your board!`, logType);
        } else if (card) {
          game.log(`🧌 ${card.name} stomped onto the Melee row, looking for Goblin Army allies to bully behind.`, logType);
        }
      },
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        let otherGoblins = 0;
        if (myRows) {
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if (c && (c.role || CARDS[c.id]?.role) === 'Goblin Army') otherGoblins++;
            });
          });
        }
        return 1 + 1 + otherGoblins;
      }
    },

    goblin_berzerker: {
      id: 'goblin_berzerker',
      name: 'Goblin Berzerker',
      role: 'Goblin Army',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 2,
      armor: 1,
      shield: true,
      doubleHitIfOutnumbered: true,
      cardImg: 'Cards/Goblin_Berzerker_Card.jpg',
      traditionalCardImg: 'Cards/Goblin_Berzerker_Traditional.jpg',
      abilityTitle: 'Berzerker Fury',
      abilityDesc: 'Starts with a Shield. Attacks twice if your opponent has more cards on the board.',
      passiveTitle: 'Shield',
      passiveDesc: 'Ignores the next instance of damage, then the Shield breaks.',
      effects: [],
      estimateAiValue(rowKey, ctx) {
        const { game, team, oppTeam } = ctx || {};
        const myCount = game?.getAllBoardCards ? game.getAllBoardCards(team).length : 0;
        const oppCount = game?.getAllBoardCards ? game.getAllBoardCards(oppTeam).length : 0;
        const outnumbered = oppCount > (myCount + 1);
        return 2 + 1 + 1.5 + (outnumbered ? 2 : 0.5);
      }
    },

    orc_infantry: {
      id: 'orc_infantry',
      name: 'Orc Infantry',
      role: 'Orc Army',
      element: 'metal',
      stars: 2,
      rarity: 'bronze',
      border: 'silver',
      row: 'melee',
      basePower: 2,
      armor: 2,
      cardImg: 'Cards/Orc_Infantry_Card.jpg',
      traditionalCardImg: 'Cards/Orc_Infantry_Traditional.jpg',
      abilityTitle: 'Orcish Shield Wall',
      abilityDesc: 'Adds +1 Armor to an adjacent card on the row if it is part of the Orc Army.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'grant_adjacent_role_armor', role: 'Orc Army', amount: 1, sound: 'rock', label: '🛡️ Shield Wall' }
      ]
    },

    orc_slinger: {
      id: 'orc_slinger',
      name: 'Orc Slinger',
      role: 'Orc Army',
      element: 'metal',
      stars: 2,
      rarity: 'bronze',
      border: 'silver',
      row: 'ranged',
      basePower: 2,
      armor: 1,
      cardImg: 'Cards/Orc_Slinger_Card.jpg',
      traditionalCardImg: 'Cards/Orc_Slinger_Traditional.jpg',
      abilityTitle: 'Orcish Volley',
      abilityDesc: 'Gives any other Orc Army card in your Ranged row +1 Power.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'boost_role_allies', roles: ['Orc Army'], rows: ['ranged'], amount: 1, excludeSelf: true, sound: 'whip', label: '🪨 Orcish Volley' }
      ]
    },

    werewolf_pup: {
      id: 'werewolf_pup',
      name: 'Werewolf Pup',
      role: 'Wolf Pack',
      element: 'earth',
      stars: 1,
      rarity: 'bronze',
      border: 'bronze',
      row: 'melee',
      basePower: 2,
      armor: 0,
      cardImg: 'Cards/Werewolf_Pup_Card.jpg',
      traditionalCardImg: 'Cards/Werewolf_Pup_Traditional.jpg',
      abilityTitle: 'Howl',
      abilityDesc: 'Doubles the power of all Wolf Pack cards on your side of the board. Stackable with additional Werewolf Pups.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'double_role_power', roles: ['Wolf Pack'], excludeSelf: true, sound: 'howl', label: '🐺 Howl' }
      ]
    },

    minerva_wolf_mother: {
      id: 'minerva_wolf_mother',
      name: 'Minerva, Wolf Mother',
      role: 'Wolf Pack',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 3,
      armor: 2,
      cardImg: 'Cards/Minerva_Wolf_Mother_Card.jpg',
      traditionalCardImg: 'Cards/Minerva_Wolf_Mother_Traditional.jpg',
      abilityTitle: "Mother's Aegis",
      abilityDesc: 'When deployed, give all other Wolf Pack cards on your side of the board +2 Armor.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'grant_role_armor', roles: ['Wolf Pack'], amount: 2, excludeSelf: true, sound: 'rock', label: "🛡️ Mother's Aegis" }
      ]
    },

    rust_bucket: {
      id: 'rust_bucket',
      name: 'Rust Bucket',
      role: 'Machine',
      element: 'metal',
      stars: 1,
      rarity: 'bronze',
      border: 'bronze',
      row: 'melee',
      basePower: 1,
      armor: 2,
      resilient: true,
      cardImg: 'Cards/Rust_Bucket_Card.jpg',
      traditionalCardImg: 'Cards/Rust_Bucket_Traditional.jpg',
      abilityTitle: 'Resilient',
      abilityDesc: 'Stays on the battlefield at the end of the round instead of moving to the Graveyard.',
      passiveTitle: 'Resilient',
      passiveDesc: 'Persists into the next round.',
      effects: []
    },

    scrap_heap: {
      id: 'scrap_heap',
      name: 'Scrap Heap',
      role: 'Machine',
      element: 'metal',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      row: 'melee',
      basePower: 2,
      armor: 2,
      shield: true,
      cardImg: 'Cards/Scrap_Heap_Card.jpg',
      traditionalCardImg: 'Cards/Scrap_Heap_Traditional.jpg',
      abilityTitle: 'Shield',
      abilityDesc: 'Ignores the next instance of damage, then the Shield breaks and is removed.',
      passiveTitle: 'Shield',
      passiveDesc: 'Absorbs one incoming hit.',
      effects: []
    },

    manson_wolf_father: {
      id: 'manson_wolf_father',
      name: 'Manson, Wolf Father',
      role: 'Wolf Pack',
      element: 'earth',
      stars: 4,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'agile',
      basePower: 4,
      armor: 0,
      boostRoleAbility: { role: 'Wolf Pack', amount: 1 },
      cardImg: 'Cards/Manson_Wolf_Father_Card.jpg',
      traditionalCardImg: 'Cards/Manson_Wolf_Father_Traditional.jpg',
      abilityTitle: "Alpha's Command",
      abilityDesc: 'Select Manson on the board, then click each allied Wolf Pack member once per turn to raise their Power by +1.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per deck.',
      effects: []
    },

    vampire_thrall: {
      id: 'vampire_thrall',
      name: 'Vampire Thrall',
      role: 'Vampire',
      element: 'poison',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      row: 'melee',
      basePower: 2,
      armor: 0,
      lifestealHeal: true,
      cardImg: 'Cards/Vampire_Thrall_Card.jpg',
      traditionalCardImg: 'Cards/Vampire_Thrall_Traditional.jpg',
      abilityTitle: 'Blood Leech',
      abilityDesc: 'Attacking returns half of the attack damage dealt to heal Vampire Thrall (up to its Base Power).',
      passiveTitle: 'Lifesteal',
      passiveDesc: 'Sustains itself in melee combat.',
      effects: []
    },

    vampire_bat: {
      id: 'vampire_bat',
      name: 'Vampire Bat',
      role: 'Vampire',
      element: 'poison',
      stars: 1,
      rarity: 'bronze',
      border: 'bronze',
      row: 'agile',
      basePower: 2,
      armor: 0,
      spawnOnDeath: { cardId: 'vampire_bat', count: 2, spawnPower: 1 },
      cardImg: 'Cards/Vampire_Bat_Card.jpg',
      traditionalCardImg: 'Cards/Vampire_Bat_Traditional.jpg',
      abilityTitle: 'Bat Swarm',
      abilityDesc: 'When killed, spawns 2 Vampire Bats at half Power (1). Spawned bats cannot split again.',
      passiveTitle: 'Split',
      passiveDesc: 'Spawns 2 half-health Vampire Bats once on death.',
      effects: []
    },

    gooba_goblin_king: {
      id: 'gooba_goblin_king',
      name: 'Gooba, Goblin King',
      role: 'Goblin Army',
      element: 'earth',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      row: 'ranged',
      basePower: 5,
      armor: 2,
      cardImg: 'Cards/Gooba_Goblin_King_Card.jpg',
      traditionalCardImg: 'Cards/Gooba_Goblin_King_Traditional.jpg',
      abilityTitle: 'Royal Decree',
      abilityDesc: 'When played, you may also play a 1- or 2-star Goblin Army card from your hand.',
      passiveTitle: 'Goblin Sovereign',
      passiveDesc: 'Commands the Goblin Army from the Ranged row.',
      effects: [],
      onPlay(ctx) {
        playExtraGoblinArmyFromHand(ctx, {
          sourceName: 'Gooba, Goblin King',
          title: '👑 Royal Decree',
          sound: 'howl',
          maxStars: 2,
          optional: true
        });
      },
      estimateAiValue(rowKey, ctx) {
        return estimateGoobaAiValue(ctx);
      }
    },

    gooba_goblin_king_animated: {
      id: 'gooba_goblin_king_animated',
      name: 'Gooba, Goblin King (Animated)',
      baseCardId: 'gooba_goblin_king',
      isAnimatedSpecial: true,
      role: 'Goblin Army',
      element: 'earth',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      row: 'ranged',
      basePower: 5,
      armor: 2,
      cardImg: 'Cards/Gooba_Goblin_King_Card.jpg',
      traditionalCardImg: 'Cards/Gooba_Goblin_King_Traditional.jpg',
      animatedCardVideo: 'Cards_Animated/Gooba_Goblin_King_Full_Art_Special.mp4',
      animatedTraditionalVideo: 'Cards_Animated/Gooba_Goblin_King_Traditional_Special.mp4',
      abilityTitle: 'Royal Decree',
      abilityDesc: 'When played, you may also play a 1- or 2-star Goblin Army card from your hand.',
      passiveTitle: 'Goblin Sovereign',
      passiveDesc: 'Commands the Goblin Army from the Ranged row.',
      effects: [],
      onPlay(ctx) {
        playExtraGoblinArmyFromHand(ctx, {
          sourceName: 'Gooba, Goblin King',
          title: '👑 Royal Decree',
          sound: 'howl',
          maxStars: 2,
          optional: true
        });
      },
      estimateAiValue(rowKey, ctx) {
        return estimateGoobaAiValue(ctx);
      }
    },

    mothman: {
      id: 'mothman',
      name: 'Mothman',
      role: 'Monster',
      element: 'air',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      maxDeckCopies: 2,
      row: 'agile',
      basePower: 3,
      armor: 1,
      cardImg: 'Cards/Mothman_Card.jpg',
      traditionalCardImg: 'Cards/Mothman_Traditional.jpg',
      abilityTitle: 'Omen Carapace',
      abilityDesc: 'Boosts the Armor of the creature to its right by +1 each turn while Mothman is on the board.',
      passiveTitle: 'Deck Limit: 2',
      passiveDesc: 'Limited to 2 copies per playing deck.',
      effects: [],
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const rowArr = game.state?.players?.[team]?.rows?.[rowKey] || [];
        // Value is higher when played to the left of an existing unit or early in a round
        return 3 + 0.5 + (rowArr.length === 0 ? 2 : 1);
      }
    },

    jersey_devil: {
      id: 'jersey_devil',
      name: 'Jersey Devil',
      role: 'Monster',
      element: 'fire',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      maxDeckCopies: 1,
      row: 'agile',
      basePower: 2,
      armor: 0,
      onKillPowerGain: 1,
      onKillMaxBonus: 3,
      cardImg: 'Cards/Jersey_Devil_Card.jpg',
      traditionalCardImg: 'Cards/Jersey_Devil_Traditional.jpg',
      abilityTitle: 'Pine Barrens Stalker',
      abilityDesc: 'When Jersey Devil destroys an enemy, it gains +1 Power (up to +3 additional Power).',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      estimateAiValue() {
        return 2 + 1.5;
      }
    },

    merfolk: {
      id: 'merfolk',
      name: 'Merfolk',
      role: 'Water Tribe',
      element: 'water',
      stars: 1,
      rarity: 'bronze',
      border: 'bronze',
      maxDeckCopies: 3,
      row: 'agile',
      basePower: 1,
      armor: 1,
      doubleHitIfRowRole: 'Water Tribe',
      cardImg: 'Cards/Merfolk_Card.jpg',
      traditionalCardImg: 'Cards/Merfolk_Traditional.jpg',
      abilityTitle: 'Twin Tide',
      abilityDesc: 'Hits twice when attacking if another Water Tribe character is in its row.',
      passiveTitle: 'Deck Limit: 3',
      passiveDesc: 'Limited to 3 copies per playing deck.',
      effects: [],
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const rowArr = game.state?.players?.[team]?.rows?.[rowKey] || [];
        const hasWaterTribe = rowArr.some(c => c.role === 'Water Tribe');
        return 1 + 0.5 + (hasWaterTribe ? 1 : 0);
      }
    },

    sea_dragon: {
      id: 'sea_dragon',
      name: 'Sea Dragon',
      role: 'Water Tribe',
      element: 'water',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'agile',
      basePower: 3,
      armor: 4,
      allowsMeleeWaterTribeToAttackRanged: true,
      cardImg: 'Cards/Sea_Dragon_Card.jpg',
      traditionalCardImg: 'Cards/Sea_Dragon_Traditional.jpg',
      abilityTitle: 'Tidal Charge',
      abilityDesc: "While in Melee, Sea Dragon and Water Tribe allies in Melee can attack the enemy's Ranged row.",
      passiveTitle: "Merman's Steed",
      passiveDesc: 'Grants ranged reach from Melee to itself and Water Tribe allies when in the Melee row.',
      effects: [],
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const meleeArr = game.state?.players?.[team]?.rows?.melee || [];
        const waterAllies = meleeArr.filter(c => c.role === 'Water Tribe').length;
        return 3 + 2 + (rowKey === 'melee' ? waterAllies * 1.0 : 0);
      }
    },

    mer_soldier: {
      id: 'mer_soldier',
      name: 'MerSoldier',
      role: 'Water Tribe',
      element: 'water',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 2,
      armor: 3,
      cardImg: 'Cards/MerSoldier_Card.jpg',
      traditionalCardImg: 'Cards/MerSoldier_Traditional.jpg',
      frameImg: 'Cards/MerSoldier_Frame.png',
      abilityTitle: 'Harpoon Drag',
      abilityDesc: "On deploy, pulls an enemy from the opponent's Ranged row to Melee, stripping all Shields and Armor.",
      passiveTitle: '',
      passiveDesc: '',
      effects: [],
      onPlay(ctx) {
        const { game, team, oppTeam, card, logType } = ctx;
        const oppPlayer = game.state?.players?.[oppTeam];
        const oppRanged = oppPlayer?.rows?.ranged || [];
        if (oppRanged.length === 0) {
          game.log(`🔱 ${card.name}'s Harpoon Drag found no enemies in the opponent's Ranged row.`, logType);
          return;
        }

        const eligible = oppRanged.map(c => ({ card: c, rowKey: 'ranged' }));
        const pullEnemy = (chosen) => {
          if (!chosen?.card) return;
          const list = oppPlayer.rows.ranged || [];
          const idx = list.findIndex(c => c.uid === chosen.card.uid);
          if (idx === -1) return;
          const [pulled] = list.splice(idx, 1);
          const hadArmor = Number(pulled.armor || 0);
          const hadShield = Boolean(pulled.shield);
          pulled.armor = 0;
          pulled.shield = false;
          oppPlayer.rows.melee.push(pulled);
          if (typeof window.soundFX?.playHit === 'function') window.soundFX.playHit();
          else if (typeof window.soundFX?.playPoison === 'function') window.soundFX.playPoison();

          const stripped = [];
          if (hadShield) stripped.push('Shield');
          if (hadArmor > 0) stripped.push(`${hadArmor} Armor`);
          const stripNote = stripped.length > 0 ? `, stripping ${stripped.join(' and ')}` : '';
          game.log(`🔱 ${card.name} hooked ${pulled.name} from Ranged to Melee${stripNote}!`, logType);
        };

        const isAi = game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2);
        if (isAi) {
          eligible.sort((a, b) => {
            const sa = (a.card.armor || 0) * 1.5 + (a.card.shield ? 3 : 0) + (a.card.power || 0);
            const sb = (b.card.armor || 0) * 1.5 + (b.card.shield ? 3 : 0) + (b.card.power || 0);
            return sb - sa;
          });
          pullEnemy(eligible[0]);
        } else {
          game.promptEnemyTargetChoice({
            team,
            logType,
            sourceName: card.name,
            title: '🔱 Harpoon Drag — Pull Ranged Enemy',
            subtitle: `Choose an enemy in the opponent's <b>Ranged</b> row for <strong>${card.name}</strong> to drag to Melee and strip of all Shields & Armor:`,
            skipLog: `🔱 ${card.name} kept its harpoon coiled.`,
            accentColor: '#38bdf8',
            candidates: eligible,
            onSelect: pullEnemy
          });
        }
      },
      estimateAiValue(rowKey, ctx) {
        const { game, oppTeam } = ctx;
        const oppRanged = game.state?.players?.[oppTeam]?.rows?.ranged || [];
        let bestTargetBonus = 0;
        oppRanged.forEach(c => {
          const armorVal = Number(c.armor || 0);
          const shieldVal = c.shield ? 3 : 0;
          bestTargetBonus = Math.max(bestTargetBonus, armorVal + shieldVal + 1.5);
        });
        return 2 + 1.5 + bestTargetBonus;
      }
    },

    argo_the_merking: {
      id: 'argo_the_merking',
      name: 'Argo, The MerKing',
      role: 'Water Tribe',
      element: 'water',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'ranged',
      basePower: 3,
      armor: 4,
      cardImg: 'Cards/Argo_The_MerKing_Card.jpg',
      traditionalCardImg: 'Cards/Argo_The_MerKing_Traditional.jpg',
      frameImg: 'Cards/Argo_The_MerKing_Frame.png',
      abilityTitle: 'Tidal Surge',
      abilityDesc: "Push an enemy row to the opposite row, splitting that row's total Power as damage evenly across pushed units (extra left).",
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, oppTeam, card, logType } = ctx;
        const oppRows = game.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return;
        const hasMelee = (oppRows.melee || []).length > 0;
        const hasRanged = (oppRows.ranged || []).length > 0;
        if (!hasMelee && !hasRanged) {
          game.log(`🌊 ${card.name}'s Tidal Surge found no enemies on the opponent's board.`, logType);
          return;
        }

        const executePush = (srcRow) => {
          const dstRow = srcRow === 'melee' ? 'ranged' : 'melee';
          const srcList = oppRows[srcRow] || [];
          const srcLabel = srcRow === 'melee' ? 'Melee' : 'Ranged';
          const dstLabel = dstRow === 'melee' ? 'Melee' : 'Ranged';
          if (srcList.length === 0) {
            game.log(`🌊 ${card.name}'s Tidal Surge swept an empty ${srcLabel} row.`, logType);
            return;
          }

          const totalDamage = (oppRows[dstRow] || []).reduce((sum, u) => sum + Math.max(0, Number(u.power || 0)), 0);
          const pushed = srcList.splice(0, srcList.length);
          oppRows[dstRow].push(...pushed);

          if (typeof window.soundFX?.playHit === 'function') window.soundFX.playHit();
          else if (typeof window.soundFX?.playRock === 'function') window.soundFX.playRock();

          if (totalDamage > 0 && pushed.length > 0) {
            const baseDmg = Math.floor(totalDamage / pushed.length);
            const rem = totalDamage % pushed.length;
            pushed.forEach((unit, idx) => {
              const dmg = baseDmg + (idx < rem ? 1 : 0);
              if (dmg > 0) {
                game.damageUnit(unit, dmg, oppTeam, dstRow);
              }
            });
            const remNote = rem > 0 ? ` (${rem} leftmost +1)` : '';
            game.log(`🌊 ${card.name}'s Tidal Surge pushed ${pushed.length} unit(s) from ${srcLabel} to ${dstLabel}, dealing ${totalDamage} split collision damage${remNote}!`, logType);
          } else {
            game.log(`🌊 ${card.name}'s Tidal Surge pushed ${pushed.length} unit(s) from ${srcLabel} to ${dstLabel}!`, logType);
          }
        };

        const isAi = game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2);
        if (isAi) {
          const scoreRow = (rk) => {
            const dst = rk === 'melee' ? 'ranged' : 'melee';
            const srcLen = (oppRows[rk] || []).length;
            if (srcLen === 0) return -1;
            const dstPow = (oppRows[dst] || []).reduce((s, u) => s + Math.max(0, Number(u.power || 0)), 0);
            return dstPow + srcLen * 0.5;
          };
          const mScore = scoreRow('melee');
          const rScore = scoreRow('ranged');
          executePush(mScore >= rScore ? 'melee' : 'ranged');
        } else {
          game.promptEnemyRowChoice({
            team,
            oppTeam,
            logType,
            sourceName: card.name,
            title: '🌊 Tidal Surge — Push an Enemy Row',
            subtitle: `Select an enemy row for <strong>${card.name}</strong> to surge into its opposite row (dealing that row's Power sum evenly across pushed units, extra left):`,
            skipLog: `🌊 ${card.name} held Tidal Surge in reserve.`,
            accentColor: '#38bdf8',
            bgColor: '#0c1829',
            titleColor: '#7dd3fc',
            textColor: '#bae6fd',
            btnBgColor: 'rgba(14,34,58,0.95)',
            rowMetaFn: (rk, list, rows) => {
              const dst = rk === 'melee' ? 'ranged' : 'melee';
              const dstPower = (rows[dst] || []).reduce((s, u) => s + Math.max(0, Number(u.power || 0)), 0);
              return `${list.length} unit(s) → ${dst === 'ranged' ? 'Ranged' : 'Melee'} (${dstPower} dmg)`;
            },
            onSelect: executePush
          });
        }
      },
      estimateAiValue(rowKey, ctx) {
        const { game, oppTeam } = ctx;
        const oppRows = game.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return 5;
        const mLen = (oppRows.melee || []).length;
        const rLen = (oppRows.ranged || []).length;
        const mPow = (oppRows.melee || []).reduce((s, u) => s + Math.max(0, Number(u.power || 0)), 0);
        const rPow = (oppRows.ranged || []).reduce((s, u) => s + Math.max(0, Number(u.power || 0)), 0);
        const pushM = mLen > 0 ? rPow : 0;
        const pushR = rLen > 0 ? mPow : 0;
        return 3 + 2 + Math.max(pushM, pushR) * 0.9;
      }
    },

    pyromanda: {
      id: 'pyromanda',
      name: 'PyroManda',
      role: 'Lizard',
      element: 'fire',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      maxDeckCopies: 2,
      row: 'melee',
      basePower: 2,
      armor: 1,
      endOfTurnRandomAttacks: { count: 2, damage: 1 },
      cardImg: 'Cards/PyroManda_Card.jpg',
      traditionalCardImg: 'Cards/PyroManda_Traditional.jpg',
      abilityTitle: 'Ember Volley',
      abilityDesc: 'At the end of your turn, performs 2 attacks dealing 1 damage each to random enemy units.',
      passiveTitle: 'Ember Barrage',
      passiveDesc: 'Fires 2x 1-damage ember strikes at random enemies at turn end.',
      effects: [],
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const oppTeam = team === 1 ? 2 : 1;
        const hasEnemies = game.getAllBoardCards(oppTeam).length > 0;
        return 2 + 1 + (hasEnemies ? 2 : 0);
      }
    },

    frost_skink: {
      id: 'frost_skink',
      name: 'Frost Skink',
      role: 'Lizard',
      element: 'water',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      row: 'melee',
      basePower: 2,
      armor: 1,
      cardImg: 'Cards/Frost_Skink_Card.jpg',
      traditionalCardImg: 'Cards/Frost_Skink_Traditional.jpg',
      abilityTitle: 'Freeze',
      abilityDesc: 'When played, freezes a target enemy unit, stopping it from attacking on its next turn.',
      passiveTitle: 'Glacial Chill',
      passiveDesc: 'Frozen enemies cannot attack on their next turn.',
      effects: [
        {
          type: 'custom',
          run(ctx) {
            const { game, team, oppTeam, card, logType } = ctx;
            const oppRows = game.state?.players?.[oppTeam]?.rows;
            if (!oppRows) return;
            const enemies = [];
            ['melee', 'ranged'].forEach(rk => {
              (oppRows[rk] || []).forEach(c => {
                if (c && c.power > 0) enemies.push({ card: c, rowKey: rk });
              });
            });
            if (enemies.length === 0) {
              game.log(`❄️ ${card.name}'s Freeze found no enemy units to target.`, logType);
              return;
            }
            const applyFreeze = (targetCard) => {
              if (!targetCard) return;
              targetCard.frozenTurns = Math.max(targetCard.frozenTurns || 0, 1);
              window.soundFX?.playShieldBreak?.();
              game.log(`❄️ ${card.name} froze ${targetCard.name}! It cannot attack on its next turn.`, logType);
            };
            if (game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2)) {
              const nonFrozen = enemies.filter(e => !(e.card.frozenTurns > 0));
              const pool = nonFrozen.length > 0 ? nonFrozen : enemies;
              pool.sort((a, b) => b.card.power - a.card.power);
              applyFreeze(pool[0].card);
            } else {
              game.promptEnemyTargetChoice({
                team,
                logType,
                sourceName: card.name,
                title: '❄️ Freeze — Choose an Enemy to Freeze',
                candidates: enemies,
                onSelect: (chosen) => applyFreeze(chosen.card)
              });
            }
          }
        }
      ],
      estimateAiValue(rowKey, ctx) {
        const { game, team } = ctx;
        const oppTeam = team === 1 ? 2 : 1;
        const hasEnemies = game.getAllBoardCards(oppTeam).length > 0;
        return 2 + 0.5 + (hasEnemies ? 2 : 0);
      }
    },

    krythos_the_basilisk: {
      id: 'krythos_the_basilisk',
      name: 'Krythos the Basilisk',
      role: 'Lizard',
      element: 'poison',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'melee',
      basePower: 4,
      armor: 4,
      cardImg: 'Cards/Krythos_the_Basilisk_Card.jpg',
      traditionalCardImg: 'Cards/Krythos_the_Basilisk_Traditional.jpg',
      abilityTitle: 'Corrosive Gaze',
      abilityDesc: 'When played, strips all Armor from every enemy unit in a chosen enemy row.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, oppTeam, card, logType } = ctx;
        const oppRows = game.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return;
        const rowArmor = (rk) => (oppRows[rk] || []).reduce((sum, c) => sum + (c.armor || 0), 0);
        const totalArmor = rowArmor('melee') + rowArmor('ranged');
        if (totalArmor === 0) {
          game.log(`🦎 ${card.name}'s Corrosive Gaze found no enemy Armor to strip.`, logType);
          return;
        }
        const stripRow = (rk) => {
          const list = oppRows[rk] || [];
          let stripped = 0;
          list.forEach(c => {
            if (c.armor > 0) {
              stripped += c.armor;
              c.armor = 0;
            }
          });
          if (stripped > 0) {
            window.soundFX?.playShieldBreak?.();
            game.log(`🦎 ${card.name}'s Corrosive Gaze stripped ${stripped} Armor from the enemy ${rk === 'melee' ? 'Melee' : 'Ranged'} row!`, logType);
          }
        };
        if (game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2)) {
          stripRow(rowArmor('melee') >= rowArmor('ranged') ? 'melee' : 'ranged');
        } else {
          game.promptEnemyRowChoice({
            team,
            oppTeam,
            logType,
            sourceName: card.name,
            title: '🦎 Corrosive Gaze — Strip Enemy Row Armor',
            subtitle: `Choose an enemy row for <strong>${card.name}</strong> to strip all Armor from:`,
            onSelect: (rk) => stripRow(rk)
          });
        }
      },
      estimateAiValue(rowKey, ctx) {
        const { game, oppTeam } = ctx;
        const oppRows = game.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return 6;
        const mArmor = (oppRows.melee || []).reduce((s, c) => s + (c.armor || 0), 0);
        const rArmor = (oppRows.ranged || []).reduce((s, c) => s + (c.armor || 0), 0);
        return 4 + 2 + Math.max(mArmor, rArmor);
      }
    },

    lothar_vampire_prince: {
      id: 'lothar_vampire_prince',
      name: 'Lothar, Vampire Prince',
      role: 'Vampire',
      element: 'poison',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'melee',
      basePower: 5,
      armor: 2,
      cardImg: 'Cards/Lothar_Vampire_Prince_Card.jpg',
      traditionalCardImg: 'Cards/Lothar_Vampire_Prince_Traditional.jpg',
      abilityTitle: 'Blood Thrall',
      abilityDesc: 'When played, turns a 1★ or 2★ enemy creature to your side of the board for the rest of the round.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay: lotharOnPlay,
      aiScore: lotharAiScore
    },

    lothar_vampire_prince_animated: {
      id: 'lothar_vampire_prince_animated',
      name: 'Lothar, Vampire Prince (Animated)',
      baseCardId: 'lothar_vampire_prince',
      isAnimatedSpecial: true,
      role: 'Vampire',
      element: 'poison',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'melee',
      basePower: 5,
      armor: 2,
      cardImg: 'Cards/Lothar_Vampire_Prince_Card.jpg',
      traditionalCardImg: 'Cards/Lothar_Vampire_Prince_Traditional.jpg',
      animatedCardVideo: 'Cards_Animated/Lothar_Vampire_Prince_Full_Art_Special.mp4',
      animatedTraditionalVideo: 'Cards_Animated/Lothar_Vampire_Prince_Traditional_Special.mp4',
      abilityTitle: 'Blood Thrall',
      abilityDesc: 'When played, turns a 1★ or 2★ enemy creature to your side of the board for the rest of the round.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay: lotharOnPlay,
      aiScore: lotharAiScore
    },

    oscar_orc_giant: {
      id: 'oscar_orc_giant',
      name: 'Oscar, Orc Giant',
      role: 'Orc Army',
      element: 'metal',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'melee',
      basePower: 7,
      armor: 1,
      cardImg: 'Cards/Oscar_Orc_Giant_Card.jpg',
      traditionalCardImg: 'Cards/Oscar_Orc_Giant_Traditional.jpg',
      abilityTitle: "Titan's Rally",
      abilityDesc: 'Whenever an Orc Army card is deployed to his row, Oscar is healed to full health.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      aiScore() {
        return 6 + 2 + 1 + 2;
      }
    },

    armantha_the_witch: {
      id: 'armantha_the_witch',
      name: 'Armantha the Witch',
      role: 'Witch',
      element: 'magic',
      stars: 4,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'agile',
      basePower: 3,
      armor: 3,
      deflectOnce: true,
      cardImg: 'Cards/Armantha_the_Witch_Card.jpg',
      traditionalCardImg: 'Cards/Armantha_the_Witch_Traditional.jpg',
      abilityTitle: 'Hex Mirror',
      abilityDesc: 'Deflects the first attack sent at her back to a random enemy in either lane.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay(ctx) {
        if (ctx?.card) ctx.card.deflectOnce = true;
        const { game, team, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        if (myRows && card) {
          const hasZavela = ['melee', 'ranged'].some(rk => (myRows[rk] || []).some(c => c.id === 'zavela_the_witch'));
          if (hasZavela) {
            card.shield = true;
            playSound('heal');
            game.log(`🔰 Zavela's Coven Ward granted a Shield to ${card.name}!`, logType);
          }
        }
      },
      aiScore() {
        return 3 + 3 + 3;
      }
    },

    zavela_the_witch: {
      id: 'zavela_the_witch',
      name: 'Zavela the Witch',
      role: 'Witch',
      element: 'magic',
      stars: 4,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'ranged',
      basePower: 2,
      armor: 3,
      cardImg: 'Cards/Zavela_the_Witch_Card.jpg',
      traditionalCardImg: 'Cards/Zavela_the_Witch_Traditional.jpg',
      abilityTitle: 'Coven Ward',
      abilityDesc: 'Grants a Shield to Armantha the Witch when Zavela is deployed or when Armantha is played.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        if (!myRows) return;
        let shielded = 0;
        ['melee', 'ranged'].forEach(rk => {
          (myRows[rk] || []).forEach(c => {
            if (c && c.id === 'armantha_the_witch') {
              c.shield = true;
              shielded++;
            }
          });
        });
        if (shielded > 0) {
          playSound('heal');
          game.log(`🔰 ${card.name}'s Coven Ward granted a Shield to Armantha the Witch!`, logType);
        } else {
          game.log(`🌿 ${card.name} readies Coven Ward for Armantha the Witch.`, logType);
        }
      },
      aiScore(ctx) {
        const { game, team } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        const hasArmantha = myRows && ['melee', 'ranged'].some(rk => (myRows[rk] || []).some(c => c.id === 'armantha_the_witch'));
        return 2 + 3 + (hasArmantha ? 3 : 1);
      }
    },

    the_nieces: {
      id: 'the_nieces',
      name: 'The Nieces',
      role: 'Witch',
      element: 'magic',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      maxDeckCopies: 2,
      row: 'melee',
      basePower: 3,
      armor: 0,
      cardImg: 'Cards/The_Nieces_Card.jpg',
      traditionalCardImg: 'Cards/The_Nieces_Traditional.jpg',
      abilityTitle: 'Triple Mischief',
      abilityDesc: 'Deals 1 damage to 3 random enemies when played (+1 damage per other Witch on your board).',
      passiveTitle: 'Deck Limit: 2',
      passiveDesc: 'Limited to 2 copies per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, oppTeam, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        const oppRows = game?.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return;

        let otherWitches = 0;
        if (myRows) {
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if (c && c.role === 'Witch' && c.uid !== card?.uid) otherWitches++;
            });
          });
        }
        const dmg = 1 + otherWitches;

        const pool = [];
        ['melee', 'ranged'].forEach(rk => {
          (oppRows[rk] || []).forEach(u => {
            if (u) pool.push({ unit: u, rowKey: rk });
          });
        });
        if (pool.length === 0) return;

        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const picks = pool.slice(0, 3);
        const hasLiveBoard = !game.headless
          && typeof document !== 'undefined'
          && Boolean(document.getElementById('gwent-battlefield'))
          && typeof game.render === 'function';

        if (!hasLiveBoard) {
          playSound('magic');
          picks.forEach(p => game.damageUnit(p.unit, dmg, oppTeam, p.rowKey));
          game.log(`✨ ${card.name}'s Triple Mischief dealt ${dmg} damage to ${picks.length} enemy unit(s)!`, logType);
          return;
        }

        const firstDelayMs = 420;
        const stepDelayMs = 620;
        game._pendingDeployAnimUntil = Date.now() + firstDelayMs + picks.length * stepDelayMs;

        picks.forEach((p, idx) => {
          setTimeout(() => {
            if (game.isMatchOver || !game.state) return;
            const rowArr = game.state.players?.[oppTeam]?.rows?.[p.rowKey];
            if (!Array.isArray(rowArr) || !rowArr.some(u => u && u.uid === p.unit.uid)) return;

            const srcM = game.getBattlefieldCardMetrics?.(card.uid);
            const tgtM = game.getBattlefieldCardMetrics?.(p.unit.uid);

            playSound('magic');
            game.damageUnit(p.unit, dmg, oppTeam, p.rowKey);
            game.log(`✨ ${card.name}'s Triple Mischief (${idx + 1}/${picks.length}) hit ${p.unit.name} for ${dmg} damage!`, logType);
            game.render();

            const bf = document.getElementById('gwent-battlefield');
            if (bf && srcM && tgtM) {
              game.spawnAttackBeam?.(bf, srcM.x, srcM.y, tgtM.x, tgtM.y, 'magic', 680, '#c084fc');
              game.spawnAttackRing?.(bf, tgtM, 'gwent-attack-target-ring', '#c084fc', 680);
              const pop = document.createElement('div');
              pop.className = 'gwent-dmg-pop';
              pop.textContent = `✨ -${dmg}`;
              pop.style.left = `${tgtM.x}px`;
              pop.style.top = `${tgtM.y - 20}px`;
              bf.appendChild(pop);
              setTimeout(() => pop.remove(), 680);
            }
          }, firstDelayMs + idx * stepDelayMs);
        });
      },
      aiScore(ctx) {
        const { game, team, oppTeam } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        const oppRows = game?.state?.players?.[oppTeam]?.rows;
        let otherWitches = 0;
        if (myRows) {
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if (c && c.role === 'Witch') otherWitches++;
            });
          });
        }
        const enemyCount = oppRows ? ((oppRows.melee?.length || 0) + (oppRows.ranged?.length || 0)) : 0;
        return 3 + Math.min(3, enemyCount) * (1 + otherWitches);
      }
    },

    the_nieces_animated: {
      id: 'the_nieces_animated',
      name: 'The Nieces (Animated)',
      baseCardId: 'the_nieces',
      isAnimatedSpecial: true,
      role: 'Witch',
      element: 'magic',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      maxDeckCopies: 2,
      row: 'melee',
      basePower: 3,
      armor: 0,
      cardImg: 'Cards/The_Nieces_Card.jpg',
      traditionalCardImg: 'Cards/The_Nieces_Traditional.jpg',
      animatedCardVideo: 'Cards_Animated/The_Nieces_Full_Art_Special.mp4',
      animatedTraditionalVideo: 'Cards_Animated/The_Nieces_Traditional_Special.mp4',
      abilityTitle: 'Triple Mischief',
      abilityDesc: 'Deals 1 damage to 3 random enemies when played (+1 damage per other Witch on your board).',
      passiveTitle: 'Deck Limit: 2',
      passiveDesc: 'Limited to 2 copies per playing deck.',
      effects: [],
      onPlay(ctx) {
        return CARDS.the_nieces.onPlay(ctx);
      },
      aiScore(ctx) {
        return CARDS.the_nieces.aiScore(ctx);
      }
    },

    baby_lucia: {
      id: 'baby_lucia',
      name: 'Baby Lucia',
      role: 'Witch',
      element: 'magic',
      stars: 2,
      rarity: 'silver',
      border: 'silver',
      maxDeckCopies: 2,
      row: 'melee',
      basePower: 1,
      armor: 0,
      cardImg: 'Cards/Baby_Lucia_Card.jpg',
      traditionalCardImg: 'Cards/Baby_Lucia_Traditional.jpg',
      abilityTitle: 'Innocent Ward',
      abilityDesc: 'Unattackable through 3 turns after being played.',
      passiveTitle: 'Deck Limit: 2',
      passiveDesc: 'Limited to 2 copies per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, card, logType } = ctx || {};
        if (!card) return;
        card.unattackableTurns = 3;
        playSound('magic');
        game?.log(`✨ ${card.name} is protected by Innocent Ward and cannot be attacked for 3 turns!`, logType);
      },
      aiScore() {
        return 1 + 2;
      }
    },

    jank: {
      id: 'jank',
      name: 'Jank',
      role: 'Machine',
      element: 'metal',
      stars: 3,
      rarity: 'silver',
      border: 'silver',
      maxDeckCopies: 2,
      row: 'agile',
      basePower: 2,
      armor: 4,
      cardImg: 'Cards/Jank_Card.jpg',
      traditionalCardImg: 'Cards/Jank_Traditional.jpg',
      abilityTitle: 'Jury-Rig',
      abilityDesc: 'Grants Resilience to Scrap Heap when deployed while Scrap Heap is on your board.',
      passiveTitle: 'Deck Limit: 2',
      passiveDesc: 'Limited to 2 copies per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        if (!myRows) return;
        let granted = 0;
        ['melee', 'ranged'].forEach(rk => {
          (myRows[rk] || []).forEach(c => {
            if (c && c.id === 'scrap_heap') {
              c.resilient = true;
              granted++;
            }
          });
        });
        if (granted > 0) {
          playSound('metal');
          game.log(`🛡️ ${card.name}'s Jury-Rig granted Resilience to Scrap Heap!`, logType);
        } else {
          game.log(`⚙️ ${card.name} sparked to life, but no Scrap Heap was on the board.`, logType);
        }
      },
      aiScore(ctx) {
        const { game, team } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        const hasScrapHeap = myRows && ['melee', 'ranged'].some(rk => (myRows[rk] || []).some(c => c.id === 'scrap_heap'));
        return 2 + 4 + (hasScrapHeap ? 3 : 0);
      }
    },

    jallopy: {
      id: 'jallopy',
      name: 'Jallopy',
      role: 'Machine',
      element: 'metal',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'ranged',
      basePower: 4,
      armor: 2,
      cardImg: 'Cards/Jallopy_Card.jpg',
      traditionalCardImg: 'Cards/Jallopy_Traditional.jpg',
      abilityTitle: 'Spare Bolts',
      abilityDesc: 'Grants +2 Armor to all allied Machines on your board when played.',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck.',
      effects: [],
      onPlay(ctx) {
        const { game, team, card, logType } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        if (!myRows) return;
        let buffed = 0;
        ['melee', 'ranged'].forEach(rk => {
          (myRows[rk] || []).forEach(c => {
            if (c && c.role === 'Machine' && c.uid !== card?.uid) {
              c.armor = (c.armor || 0) + 2;
              buffed++;
            }
          });
        });
        if (buffed > 0) {
          playSound('metal');
          game.log(`🔩 ${card.name}'s Spare Bolts granted +2 Armor to ${buffed} allied Machine(s) on your board!`, logType);
        } else {
          game.log(`⚙️ ${card.name} rattled into position with Spare Bolts ready.`, logType);
        }
      },
      aiScore(ctx) {
        const { game, team } = ctx || {};
        const myRows = game?.state?.players?.[team]?.rows;
        const alliedMachines = myRows
          ? ['melee', 'ranged'].reduce((sum, rk) => sum + (myRows[rk] || []).filter(c => c && c.role === 'Machine').length, 0)
          : 0;
        return 4 + 2 + alliedMachines * 2;
      }
    },

    koda_brother_bear: {
      id: 'koda_brother_bear',
      name: 'Koda, Brother Bear',
      role: 'Bear Family',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 3,
      armor: 4,
      cardImg: 'Cards/Koda_Brother_Bear_Card.jpg',
      traditionalCardImg: 'Cards/Koda_Brother_Bear_Traditional.jpg',
      frameImg: 'Cards/Koda_Brother_Bear_Frame.png',
      abilityTitle: "Brother's Shield",
      abilityDesc: 'When deployed, add a Shield to any Bear Family cards to his immediate left and right.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'grant_adjacent_role_shield', roles: ['Bear Family'], sound: 'rock', label: "🔰 Brother's Shield" }
      ]
    },

    treena_sister_bear: {
      id: 'treena_sister_bear',
      name: 'Treena, Sister Bear',
      role: 'Bear Family',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'ranged',
      basePower: 3,
      armor: 3,
      boostRoleAbility: { role: 'Bear Family', stat: 'armor', amount: 1, replacesAttack: true, icon: '🛡️' },
      cardImg: 'Cards/Treena_Sister_Bear_Card.jpg',
      traditionalCardImg: 'Cards/Treena_Sister_Bear_Traditional.jpg',
      frameImg: 'Cards/Treena_Sister_Bear_Frame.png',
      abilityTitle: "Sister's Ward",
      abilityDesc: 'Each turn, either attack or select an allied Bear Family card to give it +1 Armor.',
      passiveTitle: '',
      passiveDesc: '',
      effects: []
    },

    ralph_brother_bear: {
      id: 'ralph_brother_bear',
      name: 'Ralph, Brother Bear',
      role: 'Bear Family',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 2,
      armor: 2,
      cardImg: 'Cards/Ralph_Brother_Bear_Card.jpg',
      traditionalCardImg: 'Cards/Ralph_Brother_Bear_Traditional.jpg',
      frameImg: 'Cards/Ralph_Brother_Bear_Frame.png',
      abilityTitle: 'Flank Formation',
      abilityDesc: 'On deploy, give +1 Power to Bear Family cards to his left and +1 Armor to those to his right.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [
        { type: 'directional_role_buff', roles: ['Bear Family'], leftPower: 1, rightArmor: 1, sound: 'rock', label: '🐻 Flank Formation' }
      ]
    },

    zorbo_brother_bear: {
      id: 'zorbo_brother_bear',
      name: 'Zorbo, Brother Bear',
      role: 'Bear Family',
      element: 'earth',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 2,
      armor: 1,
      cardImg: 'Cards/Zorbo_Brother_Bear_Card.jpg',
      traditionalCardImg: 'Cards/Zorbo_Brother_Bear_Traditional.jpg',
      frameImg: 'Cards/Zorbo_Brother_Bear_Frame.png',
      abilityTitle: 'Lazy Swipe',
      abilityDesc: 'On deploy, deal 1 damage to 3 adjoining enemy cards.',
      passiveTitle: '',
      passiveDesc: '',
      effects: [],
      onPlay(ctx) {
        const { game, team, oppTeam, card, logType } = ctx;
        const oppRows = game.state?.players?.[oppTeam]?.rows;
        if (!oppRows) return;
        const candidates = [];
        ['melee', 'ranged'].forEach(rk => {
          (oppRows[rk] || []).forEach(c => candidates.push({ card: c, rowKey: rk }));
        });
        if (candidates.length === 0) {
          game.log(`🐻 ${card.name} yawned — no enemy cards on the board to swat.`, logType);
          return;
        }
        const getCluster = (chosen) => {
          const rowArr = oppRows[chosen.rowKey] || [];
          const idx = rowArr.indexOf(chosen.card);
          if (idx === -1) return [];
          return [rowArr[idx - 1], rowArr[idx], rowArr[idx + 1]].filter(Boolean);
        };
        const strikeCluster = (chosen) => {
          const targets = getCluster(chosen);
          if (targets.length === 0) return;
          targets.forEach(t => game.damageUnit(t, 1, oppTeam, chosen.rowKey));
          playSound('rock');
          game.log(`🐻 ${card.name}'s Lazy Swipe dealt 1 damage to ${targets.map(t => t.name).join(', ')}!`, logType);
        };
        if (game.isAiTeam ? game.isAiTeam(team) : (game.gameMode === 'ai' && team === 2)) {
          let best = candidates[0];
          let bestScore = -1;
          candidates.forEach(cand => {
            const cl = getCluster(cand);
            const score = cl.length * 100 + cl.reduce((s, u) => s + (u.power || 0), 0);
            if (score > bestScore) {
              bestScore = score;
              best = cand;
            }
          });
          strikeCluster(best);
        } else {
          game.promptEnemyTargetChoice({
            team,
            logType,
            sourceCard: card,
            sourceName: card.name,
            adjacentSplash: true,
            title: '🐻 Lazy Swipe — Choose Center Target',
            subtitle: 'Select an enemy card to deal 1 damage to it and the cards immediately to its left and right (up to 3 adjoining cards):',
            skipLog: '🐻 Zorbo yawned and skipped Lazy Swipe.',
            accentColor: '#f59e0b',
            candidates,
            onSelect: strikeCluster
          });
        }
      },
      aiScore(ctx) {
        const { game, oppTeam } = ctx || {};
        const oppRows = game?.state?.players?.[oppTeam]?.rows;
        let bestCluster = 0;
        if (oppRows) {
          ['melee', 'ranged'].forEach(rk => {
            const len = (oppRows[rk] || []).length;
            if (len > 0) bestCluster = Math.max(bestCluster, Math.min(3, len));
          });
        }
        return 2 + 0.5 + bestCluster;
      }
    },
    wytham_the_shield: {
      id: 'wytham_the_shield',
      name: 'Wytham The Shield',
      role: 'The Paladins',
      element: 'metal',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'melee',
      basePower: 2,
      armor: 2,
      shield: true,
      boostRoleAbility: { role: null, stat: 'shield', replacesAttack: true, icon: '🔰' },
      cardImg: 'Cards/Wytham_The_Shield_Card.jpg',
      traditionalCardImg: 'Cards/Wytham_The_Shield_Traditional.jpg',
      abilityTitle: 'Living Bulwark',
      abilityDesc: 'Starts with a Shield. Once per turn, if Wytham has not attacked, select another allied card to grant it a Shield instead of attacking.',
      passiveTitle: 'Shield',
      passiveDesc: 'Ignores the next instance of damage, then the Shield breaks.',
      effects: []
    },

    marcus_the_acolyte: {
      id: 'marcus_the_acolyte',
      name: 'Marcus the Acolyte',
      role: 'The Paladins',
      element: 'metal',
      stars: 3,
      rarity: 'gold',
      border: 'gold',
      row: 'ranged',
      basePower: 1,
      armor: 1,
      shield: true,
      startOfTurnAdjacentHeal: 2,
      cardImg: 'Cards/Marcus_the_Acolyte_Card.jpg',
      traditionalCardImg: 'Cards/Marcus_the_Acolyte_Traditional.jpg',
      abilityTitle: "Acolyte's Mend",
      abilityDesc: 'At the start of your turn, heal the cards to his left and right by 2 (can overheal).',
      passiveTitle: 'Shield',
      passiveDesc: 'Ignores the next instance of damage, then the Shield breaks.',
      effects: []
    },

    the_pacifist: {
      id: 'the_pacifist',
      name: 'The Pacifist',
      role: 'The Paladins',
      element: 'metal',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'agile',
      basePower: 1,
      armor: 4,
      shield: true,
      cardImg: 'Cards/The_Pacifist_Card.jpg',
      traditionalCardImg: 'Cards/The_Pacifist_Traditional.jpg',
      abilityTitle: 'Vow of Peace',
      abilityDesc: 'When played, heal all allied cards in a row containing a Paladin by 2 (can overheal).',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck. Starts with a Shield.',
      effects: [],
      onPlay: pacifistOnPlay,
      aiScore: pacifistAiScore
    },

    the_pacifist_animated: {
      id: 'the_pacifist_animated',
      name: 'The Pacifist (Animated)',
      baseCardId: 'the_pacifist',
      isAnimatedSpecial: true,
      role: 'The Paladins',
      element: 'metal',
      stars: 5,
      rarity: 'gold',
      border: 'decorative-gold',
      maxDeckCopies: 1,
      row: 'agile',
      basePower: 1,
      armor: 4,
      shield: true,
      cardImg: 'Cards/The_Pacifist_Card.jpg',
      traditionalCardImg: 'Cards/The_Pacifist_Traditional.jpg',
      animatedCardVideo: 'Cards_Animated/The_Pacifist_Full_Art_Special.mp4',
      animatedTraditionalVideo: 'Cards_Animated/The_Pacifist_Traditional_Special.mp4',
      abilityTitle: 'Vow of Peace',
      abilityDesc: 'When played, heal all allied cards in a row containing a Paladin by 2 (can overheal).',
      passiveTitle: 'Deck Limit: 1',
      passiveDesc: 'Limited to 1 copy per playing deck. Starts with a Shield.',
      effects: [],
      onPlay: pacifistOnPlay,
      aiScore: pacifistAiScore
    },

    hydra_head_token: {
      id: 'hydra_head_token',
      name: 'Hydra Head',
      role: 'Serpent God',
      element: 'water',
      stars: 1,
      rarity: 'bronze',
      border: 'bronze',
      row: 'melee',
      basePower: 1,
      armor: 0,
      isToken: true,
      cardImg: 'Cards/Hydra_Card.jpg',
      abilityTitle: 'Regrown Head',
      abilityDesc: 'Summoned by Hydra\'s Sever & Regrow. Protects your row and Commander.',
      passiveTitle: 'Token',
      passiveDesc: 'Regenerated serpent head.'
    }
  };

  // ---------------------------------------------------------------------------
  // Deck Recipes
  // ---------------------------------------------------------------------------
  const DECK_RECIPES = {
    standard: [
      'goblin_soldier', 'goblin_soldier', 'goblin_soldier',
      'goblin_archer', 'goblin_archer', 'goblin_archer',
      'goblin_bully', 'goblin_bully',
      'goblin_berzerker',
      'orc_infantry', 'orc_infantry',
      'orc_slinger', 'orc_slinger',
      'werewolf_pup', 'werewolf_pup',
      'minerva_wolf_mother',
      'rust_bucket', 'rust_bucket',
      'scrap_heap', 'scrap_heap',
      'manson_wolf_father',
      'vampire_thrall', 'vampire_thrall',
      'vampire_bat', 'vampire_bat',
      'gooba_goblin_king',
      'mothman', 'mothman',
      'jersey_devil',
      'merfolk', 'merfolk', 'merfolk',
      'mer_soldier', 'mer_soldier',
      'sea_dragon',
      'argo_the_merking',
      'pyromanda',
      'frost_skink', 'frost_skink',
      'krythos_the_basilisk',
      'lothar_vampire_prince',
      'oscar_orc_giant',
      'armantha_the_witch',
      'zavela_the_witch',
      'the_nieces', 'the_nieces',
      'baby_lucia', 'baby_lucia',
      'jank', 'jank',
      'jallopy',
      'koda_brother_bear',
      'treena_sister_bear',
      'ralph_brother_bear',
      'zorbo_brother_bear',
      'wytham_the_shield',
      'marcus_the_acolyte',
      'the_pacifist'
    ]
  };

  function playSound(soundName) {
    const fx = window.soundFX;
    if (!fx || !soundName) return;
    const map = {
      fire: () => fx.playFire?.(),
      rock: () => fx.playRock?.(),
      howl: () => fx.playHowl?.(),
      poison: () => fx.playPoison?.(),
      whip: () => fx.playWhip?.(),
      heal: () => fx.playHeal?.(),
      hit: () => fx.playHit?.()
    };
    map[soundName]?.();
  }

  // ---------------------------------------------------------------------------
  // Reusable Effect Engine
  // ---------------------------------------------------------------------------
  function executeEffects(cardDef, ctx) {
    const {
      game, team, oppTeam, card, targetRow,
      prePlayMyScore, prePlayOppScore, alliesOnBoardBefore, logType
    } = ctx;

    const myRows = game.state.players[team].rows;
    const oppRows = game.state.players[oppTeam].rows;
    const effects = cardDef?.effects || [];

    // Passive: Oscar, Orc Giant heals to full health whenever an Orc Army card is deployed to his row
    const playedRole = cardDef?.role || card?.role;
    if (playedRole === 'Orc Army' && targetRow && myRows[targetRow]) {
      myRows[targetRow].forEach(ally => {
        if (ally && ally.id === 'oscar_orc_giant' && ally.uid !== card?.uid) {
          const fullPower = Number(ally.basePower) || 7;
          if ((ally.power || 0) < fullPower) {
            const healed = fullPower - (ally.power || 0);
            ally.power = fullPower;
            playSound('heal');
            game.log(`🛡️ ${ally.name}'s Titan's Rally healed him by +${healed} back to full health (${fullPower} Power)!`, logType);
          }
        }
      });
    }

    effects.forEach(eff => {
      switch (eff.type) {
        case 'damage_row': {
          const rows = eff.rows || ['melee'];
          let hitCount = 0;
          rows.forEach(rk => {
            const targets = [...(oppRows[rk] || [])];
            targets.forEach(t => {
              game.damageUnit(t, eff.amount, oppTeam, rk);
              hitCount++;
            });
          });
          if (hitCount > 0) {
            playSound(eff.sound);
            game.log(`${eff.label || '⚔️ Strike'} hit ${hitCount} enemy unit(s) for ${eff.amount} damage!`, logType);
          }
          break;
        }
        case 'damage_strongest_enemy': {
          const target = game.findStrongestEnemy(oppTeam, eff.rows || ['melee', 'ranged']);
          if (target) {
            playSound(eff.sound);
            game.damageUnit(target.card, eff.amount, oppTeam, target.rowKey);
            game.log(`${eff.label || '⚔️ Strike'} dealt ${eff.amount} damage to ${target.card.name}!`, logType);
          }
          break;
        }
        case 'boost_row_allies': {
          const allies = (myRows[targetRow] || []).filter(c => !eff.excludeSelf || c.uid !== card.uid);
          if (allies.length > 0) {
            playSound(eff.sound);
            allies.forEach(a => { a.power += eff.amount; });
            game.log(`${eff.label || '✨ Rally'} boosted ${allies.length} ${ROW_LABELS[targetRow]} ally(s) by +${eff.amount} Power!`, logType);
          }
          break;
        }
        case 'boost_self_if_ally': {
          const pool = eff.sameRowOnly ? (myRows[targetRow] || []) : game.getAllBoardCards(team);
          const hasAlly = pool.some(c => c.uid !== card.uid && c.id === eff.allyId);
          if (hasAlly) {
            playSound(eff.sound);
            card.power += eff.amount;
            game.log(`${eff.label || '🤝 Bond'}! ${card.name} gained +${eff.amount} Power (${card.power}).`, logType);
          }
          break;
        }
        case 'boost_self_if_trailing': {
          if (prePlayMyScore < prePlayOppScore) {
            playSound(eff.sound);
            card.power += eff.amount;
            game.log(`${eff.label || '💪 Surge'}! Trailing in score, ${card.name} gained +${eff.amount} Power (${card.power})!`, logType);
          }
          break;
        }
        case 'boost_self_if_alone': {
          if (alliesOnBoardBefore === 0) {
            playSound(eff.sound);
            card.power += eff.amount;
            game.log(`${eff.label || '🔥 Lone Stand'}! Standing alone, ${card.name} gained +${eff.amount} Power (${card.power})!`, logType);
          }
          break;
        }
        case 'summon_token': {
          const token = game.createCardInstance(eff.tokenId);
          const destRow = eff.row || targetRow;
          if (myRows[destRow]) {
            myRows[destRow].push(token);
            playSound(eff.sound);
            game.log(`${eff.label || '✨ Summon'} conjured a ${token.power}-Power ${token.name} onto ${ROW_LABELS[destRow]}!`, logType);
          }
          break;
        }
        case 'boost_role_allies':
        case 'boost_element_allies': {
          const allowedRoles = eff.roles || eff.elements || [];
          const targetRows = eff.rows || ['melee', 'ranged'];
          let count = 0;
          targetRows.forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              const match = eff.roles ? allowedRoles.includes(c.role) : allowedRoles.includes(c.element);
              if ((!eff.excludeSelf || c.uid !== card.uid) && match) {
                c.power += eff.amount;
                count++;
              }
            });
          });
          if (count > 0) {
            playSound(eff.sound);
            game.log(`${eff.label || '🌿 Blessing'} boosted ${count} ally(s) by +${eff.amount} Power!`, logType);
          }
          break;
        }
        case 'draw_cards': {
          const deck = game.state.players[team].deck;
          const drawn = deck.splice(0, eff.count || 1);
          if (drawn.length > 0) {
            game.state.players[team].hand.push(...drawn);
            playSound(eff.sound || 'heal');
            game.log(`${eff.label || '🃏 Draw'} drew ${drawn.length} card(s)!`, logType);
          }
          break;
        }
        case 'pull_copies_from_deck': {
          const targetId = eff.cardId || card.id;
          const deck = game.state.players[team].deck;
          const hand = game.state.players[team].hand;
          const pulled = [];
          for (let i = deck.length - 1; i >= 0; i--) {
            if (deck[i].id === targetId) {
              pulled.push(deck.splice(i, 1)[0]);
            }
          }
          if (pulled.length > 0) {
            hand.push(...pulled);
            playSound(eff.sound || 'howl');
            game.log(`${eff.label || '🧌 Muster'} pulled ${pulled.length} ${card.name}(s) from deck to hand!`, logType);
          }
          break;
        }
        case 'grant_adjacent_role_armor': {
          const rowArr = myRows[targetRow] || [];
          const idx = rowArr.indexOf(card);
          const neighbors = [rowArr[idx - 1], rowArr[idx + 1]].filter(Boolean);
          const match = neighbors.find(n => n.role === eff.role);
          if (match) {
            match.armor = (match.armor || 0) + (eff.amount || 1);
            playSound(eff.sound || 'rock');
            game.log(`${eff.label || '🛡️ Fortify'} granted +${eff.amount || 1} Armor to adjacent ${match.name}!`, logType);
          }
          break;
        }
        case 'double_role_power': {
          const allowedRoles = eff.roles || [];
          let count = 0;
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if ((!eff.excludeSelf || c.uid !== card.uid) && allowedRoles.includes(c.role)) {
                c.power *= 2;
                count++;
              }
            });
          });
          if (count > 0) {
            playSound(eff.sound || 'howl');
            game.log(`${eff.label || '🐺 Howl'} doubled the Power of ${count} Wolf Pack unit(s)!`, logType);
          }
          break;
        }
        case 'grant_role_armor': {
          const allowedRoles = eff.roles || [];
          const amt = eff.amount || 2;
          let count = 0;
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if ((!eff.excludeSelf || c.uid !== card.uid) && allowedRoles.includes(c.role)) {
                c.armor = (c.armor || 0) + amt;
                count++;
              }
            });
          });
          if (count > 0) {
            playSound(eff.sound || 'rock');
            game.log(`${eff.label || '🛡️ Pack Armor'} granted +${amt} Armor to ${count} ${allowedRoles.join('/')} unit(s)!`, logType);
          }
          break;
        }
        case 'grant_role_shield': {
          const allowedRoles = eff.roles || [];
          let count = 0;
          ['melee', 'ranged'].forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if ((!eff.excludeSelf || c.uid !== card.uid) && allowedRoles.includes(c.role) && !c.shield) {
                c.shield = true;
                count++;
              }
            });
          });
          if (count > 0) {
            playSound(eff.sound || 'rock');
            game.log(`${eff.label || '🔰 Shield'} granted Shield to ${count} ${allowedRoles.join('/')} unit(s)!`, logType);
          }
          break;
        }
        case 'grant_adjacent_role_shield': {
          const allowedRoles = eff.roles || [];
          const rowArr = myRows[targetRow] || [];
          const idx = rowArr.indexOf(card);
          const neighbors = idx === -1 ? [] : [rowArr[idx - 1], rowArr[idx + 1]].filter(Boolean);
          const shieldedNames = [];
          neighbors.forEach(n => {
            if (allowedRoles.includes(n.role) && !n.shield) {
              n.shield = true;
              shieldedNames.push(n.name);
            }
          });
          if (shieldedNames.length > 0) {
            playSound(eff.sound || 'rock');
            game.log(`${eff.label || '🔰 Shield'} granted Shield to adjacent ${shieldedNames.join(' & ')}!`, logType);
          }
          break;
        }
        case 'directional_role_buff': {
          const allowedRoles = eff.roles || [];
          const rowArr = myRows[targetRow] || [];
          const idx = rowArr.indexOf(card);
          const leftPower = eff.leftPower || 0;
          const rightArmor = eff.rightArmor || 0;
          let leftCount = 0;
          let rightCount = 0;
          if (idx !== -1) {
            for (let i = 0; i < idx; i++) {
              const ally = rowArr[i];
              if (ally && allowedRoles.includes(ally.role) && leftPower > 0) {
                ally.power += leftPower;
                leftCount++;
              }
            }
            for (let i = idx + 1; i < rowArr.length; i++) {
              const ally = rowArr[i];
              if (ally && allowedRoles.includes(ally.role) && rightArmor > 0) {
                ally.armor = (ally.armor || 0) + rightArmor;
                rightCount++;
              }
            }
          }
          if (leftCount > 0 || rightCount > 0) {
            playSound(eff.sound || 'rock');
            const parts = [];
            if (leftCount > 0) parts.push(`+${leftPower} Power to ${leftCount} Bear Family ally left`);
            if (rightCount > 0) parts.push(`+${rightArmor} Armor to ${rightCount} Bear Family ally right`);
            game.log(`${eff.label || '🐻 Flank Formation'} granted ${parts.join(' and ')}!`, logType);
          }
          break;
        }
        case 'custom': {
          if (typeof eff.run === 'function') {
            eff.run(ctx);
          }
          break;
        }
      }
    });

    if (typeof cardDef?.onPlay === 'function') {
      cardDef.onPlay(ctx);
    }
  }

  // ---------------------------------------------------------------------------
  // Automatic AI Value Estimator (works for all existing & future cards)
  // ---------------------------------------------------------------------------
  function estimateCardValue(card, rowKey, ctx) {
    const { game, team, oppTeam, myScore, oppScore } = ctx;
    const cardDef = CARDS[card.id];
    if (typeof cardDef?.estimateAiValue === 'function') {
      return cardDef.estimateAiValue(rowKey, ctx);
    }
    if (typeof cardDef?.aiScore === 'function') {
      return cardDef.aiScore(ctx);
    }

    let est = card.power;
    if (cardDef?.resilient && game.state?.round < 3) {
      est += card.power + (card.armor || 0) * 0.5;
    }
    if (cardDef?.shield) {
      est += 2;
    }
    if (cardDef?.boostRoleAbility) {
      const bCfg = cardDef.boostRoleAbility;
      const roleAllies = game.getAllBoardCards(team).filter(c =>
        (!bCfg.role || c.role === bCfg.role) &&
        (bCfg.stat !== 'shield' || !c.shield)
      ).length;
      est += bCfg.stat === 'shield'
        ? (roleAllies > 0 ? 2 : 0.5)
        : roleAllies * (bCfg.amount || 1);
    }
    if (cardDef?.lifestealHeal) {
      est += 1;
    }
    if (cardDef?.startOfTurnAdjacentHeal) {
      const targetRowCards = game.state?.players?.[team]?.rows?.[rowKey] || [];
      const healAmt = cardDef.startOfTurnAdjacentHeal;
      const neighbors = Math.min(2, targetRowCards.length);
      est += neighbors * healAmt * 1.25;
    }
    const myRows = game.state.players[team].rows;
    const oppRows = game.state.players[oppTeam].rows;
    const effects = cardDef?.effects || [];

    // Passive valuation: Oscar, Orc Giant heals to full health whenever an Orc Army card is deployed to his row
    const playedRole = cardDef?.role || card?.role;
    if (playedRole === 'Orc Army' && rowKey && myRows[rowKey]) {
      myRows[rowKey].forEach(ally => {
        if (ally && ally.id === 'oscar_orc_giant' && ally.uid !== card?.uid) {
          const fullPower = Number(ally.basePower) || 7;
          if ((ally.power || 0) < fullPower) {
            est += fullPower - (ally.power || 0);
          }
        }
      });
    }

    effects.forEach(eff => {
      switch (eff.type) {
        case 'damage_row':
          (eff.rows || ['melee']).forEach(rk => {
            est += (oppRows[rk]?.length || 0) * eff.amount;
          });
          break;
        case 'damage_strongest_enemy':
          if (game.findStrongestEnemy(oppTeam, eff.rows || ['melee', 'ranged'])) {
            est += eff.amount;
          }
          break;
        case 'boost_row_allies':
          est += (myRows[rowKey]?.length || 0) * eff.amount;
          break;
        case 'boost_self_if_ally': {
          const pool = eff.sameRowOnly ? (myRows[rowKey] || []) : game.getAllBoardCards(team);
          if (pool.some(c => c.id === eff.allyId)) est += eff.amount;
          break;
        }
        case 'boost_self_if_trailing':
          if (myScore < oppScore) est += eff.amount;
          break;
        case 'boost_self_if_alone':
          if (game.getAllBoardCards(team).length === 0) est += eff.amount;
          break;
        case 'summon_token':
          est += (CARDS[eff.tokenId]?.basePower || 3);
          break;
        case 'boost_role_allies':
        case 'boost_element_allies': {
          const allowed = eff.roles || eff.elements || [];
          const targetRows = eff.rows || ['melee', 'ranged'];
          let matches = 0;
          targetRows.forEach(rk => {
            (myRows[rk] || []).forEach(c => {
              if (eff.roles ? allowed.includes(c.role) : allowed.includes(c.element)) matches++;
            });
          });
          est += matches * eff.amount;
          break;
        }
        case 'draw_cards':
          est += (eff.count || 1) * 5;
          break;
        case 'pull_copies_from_deck': {
          const targetId = eff.cardId || card.id;
          const copiesInDeck = game.state.players[team].deck.filter(c => c.id === targetId).length;
          est += copiesInDeck * 3;
          break;
        }
        case 'grant_adjacent_role_armor': {
          const rowArr = myRows[rowKey] || [];
          const last = rowArr[rowArr.length - 1];
          if (last && last.role === eff.role) est += (eff.amount || 1);
          break;
        }
        case 'double_role_power': {
          const allowedRoles = eff.roles || [];
          const wolfPower = game.getAllBoardCards(team)
            .filter(c => allowedRoles.includes(c.role))
            .reduce((s, c) => s + c.power, 0);
          est += wolfPower + (eff.excludeSelf ? 0 : card.power);
          break;
        }
        case 'grant_role_armor': {
          const allowedRoles = eff.roles || [];
          const amt = eff.amount || 2;
          const matches = game.getAllBoardCards(team).filter(c => allowedRoles.includes(c.role)).length;
          est += matches * amt + (eff.excludeSelf ? 0 : amt);
          break;
        }
        case 'grant_role_shield': {
          const allowedRoles = eff.roles || [];
          const matches = game.getAllBoardCards(team).filter(c => allowedRoles.includes(c.role) && !c.shield).length;
          est += matches * 2 + (eff.excludeSelf ? 0 : 2);
          break;
        }
        case 'grant_adjacent_role_shield': {
          const allowedRoles = eff.roles || [];
          const rowArr = myRows[rowKey] || [];
          const last = rowArr[rowArr.length - 1];
          if (last && allowedRoles.includes(last.role) && !last.shield) est += 2;
          break;
        }
        case 'directional_role_buff': {
          const allowedRoles = eff.roles || [];
          const rowArr = myRows[rowKey] || [];
          const matches = rowArr.filter(c => allowedRoles.includes(c.role)).length;
          est += matches * (eff.leftPower || 1);
          break;
        }
      }
    });

    return est;
  }

  const COMMANDERS = {
    cmd_hydra: {
      id: 'cmd_hydra',
      name: 'Hydra',
      icon: '🐍',
      role: 'Serpent God',
      element: 'water',
      basePower: 15,
      armor: 0,
      cardImg: 'Cards/Hydra_Card.jpg',
      traditionalCardImg: 'Cards/Hydra_Traditional.jpg',
      frameImg: 'Cards/Hydra_Frame.png',
      passiveTitle: 'Sever & Regrow',
      passiveDesc: 'Once per round, when an allied unit is destroyed, summon 2 Hydra Head tokens (1 Power / 0 Armor) onto your board.',
      activeTitle: 'Sever & Regrow',
      activeDesc: 'Triggers automatically once per round when an allied unit is destroyed.',
      cooldown: 'round',
      targetMode: 'passive_death_summon'
    },
    cmd_king_asamoah: {
      id: 'cmd_king_asamoah',
      name: 'King Asamoah',
      icon: '🦍',
      role: 'Primal God',
      element: 'earth',
      basePower: 15,
      armor: 0,
      cardImg: 'Cards/King_Asamoah_Card.jpg',
      traditionalCardImg: 'Cards/King_Asamoah_Traditional.jpg',
      frameImg: 'Cards/King_Asamoah_Frame.png',
      passiveTitle: 'Royal Intercept',
      passiveDesc: 'Once per round, when an allied unit would be destroyed, King Asamoah takes half the damage (min 1) instead and grants the saved ally +1 Armor.',
      activeTitle: 'Royal Intercept',
      activeDesc: 'Triggers automatically once per round when an allied unit would be destroyed.',
      cooldown: 'round',
      targetMode: 'passive_intercept'
    },
    cmd_warden_oakhaven: {
      id: 'cmd_warden_oakhaven',
      name: 'Warden of Oakhaven',
      icon: '🛡️',
      element: 'earth',
      basePower: 14,
      passiveTitle: 'Stalwart Vanguard',
      passiveDesc: 'The first unit you deploy each round gains +2 Armor.',
      activeTitle: 'Aegis Command',
      activeDesc: 'Once per round, grant Shield to an allied unit.',
      cooldown: 'round',
      targetMode: 'ally'
    },
    cmd_alpha_packmaster: {
      id: 'cmd_alpha_packmaster',
      name: 'Alpha Packmaster',
      icon: '🐺',
      element: 'earth',
      basePower: 12,
      passiveTitle: 'Kindred Bond',
      passiveDesc: 'Deploying a unit onto a row with a same-faction ally gives both +1 Power & +1 Armor.',
      activeTitle: 'Pack Rally',
      activeDesc: 'Once per match, give all allies of your largest faction +2 Armor.',
      cooldown: 'match',
      targetMode: 'instant'
    },
    cmd_tidecaller_sovereign: {
      id: 'cmd_tidecaller_sovereign',
      name: 'Tidecaller Sovereign',
      icon: '🌊',
      element: 'water',
      basePower: 13,
      passiveTitle: 'Tidal Bulwark',
      passiveDesc: 'Allied Ranged units enter the battlefield with +2 Armor.',
      activeTitle: 'Riptide Stasis',
      activeDesc: 'Once per round, Freeze an enemy unit for 1 turn.',
      cooldown: 'round',
      targetMode: 'enemy'
    },
    cmd_ironclad_artificer: {
      id: 'cmd_ironclad_artificer',
      name: 'Ironclad Artificer',
      icon: '⚙️',
      element: 'metal',
      basePower: 15,
      passiveTitle: 'Reactive Plating',
      passiveDesc: 'Whenever an ally\'s Shield shatters, it gains +2 Armor & +1 Power.',
      activeTitle: 'Forge Plate',
      activeDesc: 'Once per round, grant +3 Armor to an allied unit.',
      cooldown: 'round',
      targetMode: 'ally'
    }
  };

  const SPELL_TRAP_CARDS = {
    spell_smoke_screen: {
      id: 'spell_smoke_screen',
      name: 'Smoke Screen',
      cardType: 'spell',
      icon: '🌫️',
      element: 'air',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      targetMode: 'instant',
      cardImg: 'Cards/Smoke_Screen_Card.jpg',
      traditionalCardImg: 'Cards/Smoke_Screen_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Smoke Screen',
      abilityDesc: 'Blanket the enemy Ranged row in dense fog for 2 turns. No card in that row can attack.',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_ice_storm: {
      id: 'spell_ice_storm',
      name: 'Ice Storm',
      cardType: 'spell',
      icon: '❄️',
      element: 'water',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      targetMode: 'instant',
      cardImg: 'Cards/Ice_Storm_Card.jpg',
      traditionalCardImg: 'Cards/Ice_Storm_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Ice Storm',
      abilityDesc: 'Immobilize the enemy Melee row for 2 turns. No card in that row can attack.',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_wildfire: {
      id: 'spell_wildfire',
      name: 'Wildfire',
      cardType: 'spell',
      icon: '🔥',
      element: 'fire',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      targetMode: 'enemy',
      cardImg: 'Cards/Wildfire_Card.jpg',
      traditionalCardImg: 'Cards/Wildfire_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Wildfire',
      abilityDesc: 'Ignite a target enemy card for 1 damage. At the start of each turn, it takes 1 damage and spreads Wildfire to adjacent cards on its row.',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_aegis_ward: {
      id: 'spell_aegis_ward',
      name: 'Aegis Ward',
      cardType: 'spell',
      icon: '🛡️',
      element: 'metal',
      stars: 2,
      rarity: 'silver',
      row: 'spell_trap',
      targetMode: 'ally',
      abilityTitle: 'Protective Ward',
      abilityDesc: 'Set face-down. Once armed, cast to grant an ally Shield and +2 Armor.',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_faction_rally: {
      id: 'spell_faction_rally',
      name: 'Faction Rally',
      cardType: 'spell',
      icon: '📯',
      element: 'fire',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      targetMode: 'instant',
      abilityTitle: 'Banner Call',
      abilityDesc: 'Set face-down. Once armed, give all allies in your strongest row +1 Power & +2 Armor (+1 extra Power if 2+ share a faction).',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_frostbound_stasis: {
      id: 'spell_frostbound_stasis',
      name: 'Frostbound Stasis',
      cardType: 'spell',
      icon: '❄️',
      element: 'water',
      stars: 2,
      rarity: 'silver',
      row: 'spell_trap',
      targetMode: 'enemy',
      abilityTitle: 'Glacial Lock',
      abilityDesc: 'Set face-down. Once armed, Freeze an enemy unit for 1 turn and give your lowest-armor ally +2 Armor.',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    spell_soul_recall: {
      id: 'spell_soul_recall',
      name: 'Soul Recall',
      cardType: 'spell',
      icon: '✨',
      element: 'air',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      targetMode: 'instant',
      abilityTitle: 'Second Wind',
      abilityDesc: 'Set face-down. Once armed, return your strongest fallen unit from the Graveyard to your hand (gains +2 Armor when replayed).',
      passiveTitle: '1-Turn Arming',
      passiveDesc: 'Becomes active at the start of your next turn.'
    },
    trap_bombs_away: {
      id: 'trap_bombs_away',
      name: 'Bombs Away',
      cardType: 'trap',
      trigger: 'on_enemy_pass',
      icon: '💣',
      element: 'fire',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      cardImg: 'Cards/Bombs_Away_Card.jpg',
      traditionalCardImg: 'Cards/Bombs_Away_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Bombs Away',
      abilityDesc: 'When the enemy passes the round, deal 2 damage to all enemy units in the Melee row.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Arms on end of turn. Detonates automatically when the opponent passes the round.'
    },
    trap_survive_another_day: {
      id: 'trap_survive_another_day',
      name: 'Survive Another Day',
      cardType: 'trap',
      trigger: 'on_enemy_attack',
      icon: '🌿',
      element: 'plant',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      cardImg: 'Cards/Survive_Another_Day_Card.jpg',
      traditionalCardImg: 'Cards/Survive_Another_Day_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Survive Another Day',
      abilityDesc: 'When an allied unit would take lethal damage, cancel the attack and return it to your hand with +2 Power and +2 Armor.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Arms on end of turn. Triggers automatically when an enemy attack would destroy an ally.'
    },
    trap_chessmaster: {
      id: 'trap_chessmaster',
      name: 'Chessmaster',
      cardType: 'trap',
      trigger: 'on_enemy_set_spell_trap',
      icon: '♟️',
      element: 'magic',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      cardImg: 'Cards/Chessmaster_Card.jpg',
      traditionalCardImg: 'Cards/Chessmaster_Traditional.jpg',
      frameImg: 'Cards/Trap_Card_Frame.png',
      abilityTitle: 'Chessmaster',
      abilityDesc: 'When the enemy places a Spell or Trap card, destroy it and draw a random card from your deck into your hand.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Arms on end of turn. Triggers automatically when the opponent places a Spell or Trap card.'
    },
    trap_mirror_aegis: {
      id: 'trap_mirror_aegis',
      name: 'Mirror Aegis',
      cardType: 'trap',
      trigger: 'on_enemy_attack',
      icon: '🪞',
      element: 'metal',
      stars: 2,
      rarity: 'silver',
      row: 'spell_trap',
      abilityTitle: 'Ambush Barrier',
      abilityDesc: 'Hidden Trap: Arms on end of turn. When an enemy attacks an ally, grant that ally Shield and +2 Armor before damage lands.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Stays hidden until an enemy attacks your unit.'
    },
    trap_bramble_snare: {
      id: 'trap_bramble_snare',
      name: 'Bramble Snare',
      cardType: 'trap',
      trigger: 'on_enemy_attack',
      icon: '🌿',
      element: 'plant',
      stars: 2,
      rarity: 'silver',
      row: 'spell_trap',
      abilityTitle: 'Entangling Roots',
      abilityDesc: 'Hidden Trap: Arms on end of turn. When an enemy attacks, halve incoming damage (min 1) and Freeze the attacker for 1 turn.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Stays hidden until an enemy attacks your unit.'
    },
    trap_thorns_ambush: {
      id: 'trap_thorns_ambush',
      name: 'Thorns Ambush',
      cardType: 'trap',
      trigger: 'on_enemy_attack',
      icon: '⚡',
      element: 'fire',
      stars: 2,
      rarity: 'bronze',
      row: 'spell_trap',
      abilityTitle: 'Counter Strike',
      abilityDesc: 'Hidden Trap: Arms on end of turn. When an enemy attacks, deal 3 damage to the attacker before combat and give the defender +1 Armor.',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Stays hidden until an enemy attacks your unit.'
    },
    trap_dampening_rune: {
      id: 'trap_dampening_rune',
      name: 'Dampening Rune',
      cardType: 'trap',
      trigger: 'on_enemy_deploy',
      icon: '🔮',
      element: 'water',
      stars: 3,
      rarity: 'gold',
      row: 'spell_trap',
      abilityTitle: 'Sanctuary Ward',
      abilityDesc: 'Hidden Trap: Arms on end of turn. When the opponent deploys a unit, give all your board units +1 Armor and reduce that enemy\'s Power by 2 (min 1).',
      passiveTitle: 'Hidden Trigger',
      passiveDesc: 'Stays hidden until the opponent deploys a unit.'
    }
  };

  window.MythosGwentCards = {
    CARDS,
    COMMANDERS,
    SPELL_TRAP_CARDS,
    DECK_RECIPES,
    ROW_ICONS,
    ROW_LABELS,
    registerCard(cardDef) {
      if (cardDef && cardDef.id) {
        CARDS[cardDef.id] = cardDef;
      }
    },
    registerDeck(deckId, cardIds) {
      if (deckId && Array.isArray(cardIds)) {
        DECK_RECIPES[deckId] = cardIds;
      }
    },
    getCard(id) {
      return CARDS[id] || SPELL_TRAP_CARDS[id] || COMMANDERS[id] || null;
    },
    getCommander(id) {
      return COMMANDERS[id] || COMMANDERS.cmd_warden_oakhaven;
    },
    getSpellTrapCard(id) {
      return SPELL_TRAP_CARDS[id] || null;
    },
    getDeckRecipe(deckId = 'standard') {
      return [...(DECK_RECIPES[deckId] || DECK_RECIPES.standard)];
    },
    getMaxDeckCopies(cardOrId) {
      const def = typeof cardOrId === 'string' ? CARDS[cardOrId] : cardOrId;
      if (!def) return 3;
      const starLimit = (Number(def.stars) || 1) >= 4 ? 1 : 3;
      return typeof def.maxDeckCopies === 'number' ? Math.min(def.maxDeckCopies, starLimit) : starLimit;
    },
    getCanonicalCardId(cardOrId) {
      const def = typeof cardOrId === 'string' ? CARDS[cardOrId] : cardOrId;
      return def?.baseCardId || def?.id || (typeof cardOrId === 'string' ? cardOrId : '');
    },
    getAnimatedVariantId(baseId) {
      const match = Object.values(CARDS).find(c => c && c.isAnimatedSpecial && c.baseCardId === baseId);
      return match?.id || null;
    },
    executeEffects,
    estimateCardValue,
    /** Plays a card animation video once (never loops), falling back to muted if unmuted autoplay is blocked. */
    playCardVideoOnce(videoEl, { onEnded } = {}) {
      if (!videoEl) return;
      videoEl.loop = false;
      videoEl.playsInline = true;
      videoEl.setAttribute('playsinline', '');
      videoEl.muted = false;

      if (videoEl._mythosEndedHandler) {
        videoEl.removeEventListener('ended', videoEl._mythosEndedHandler);
      }
      const handleEnded = () => {
        videoEl._mythosEndedHandler = null;
        if (typeof onEnded === 'function') onEnded(videoEl);
      };
      videoEl._mythosEndedHandler = handleEnded;
      videoEl.addEventListener('ended', handleEnded, { once: true });

      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {
            if (typeof onEnded === 'function') onEnded(videoEl);
          });
        });
      }
    }
  };
})();
