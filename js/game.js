/**
 * MYTHOS: Gwent-Style Tactical Card Game & Overworld Bridge
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Beast Catalog & Archetypes (Preserved for Overworld, Binder & Card Data)
  // ---------------------------------------------------------------------------
  const BEAST_TEMPLATES = {
    phoenix: {
      id: 'phoenix',
      name: 'Phoenix',
      element: 'fire',
      stars: 4,
      maxHp: 120,
      cardImg: 'Cards_Legacy/Phoenix_Card.png',
      spriteBase: 'Sprites/Phoenix/Phoenix',
      sprites: {
        idle_down: 'Sprites/Phoenix/Phoenix_idle_down_256x256.png',
        idle_up: 'Sprites/Phoenix/Phoenix_idle_up_256x256.png',
        idle_left: 'Sprites/Phoenix/Phoenix_idle_left_256x256.png',
        idle_right: 'Sprites/Phoenix/Phoenix_idle_right_256x256.png',
        walk_down: 'Sprites/Phoenix/Phoenix_fly_down_256x256.png',
        walk_up: 'Sprites/Phoenix/Phoenix_fly_up_256x256.png',
        walk_left: 'Sprites/Phoenix/Phoenix_fly_left_256x256.png',
        walk_right: 'Sprites/Phoenix/Phoenix_fly_right_256x256.png',
        attack: 'Sprites/Phoenix/Phoenix_attack_flapping_256x256.png',
        attack_left: 'Sprites/Phoenix/Phoenix_attack_left_256x256.png',
        attack_right: 'Sprites/Phoenix/Phoenix_attack_right_256x256.png',
        attack_aoe: 'Sprites/Phoenix/Phoenix_attack_aoe_256x256.png',
        hurt: 'Sprites/Phoenix/Phoenix_hurt_flinch_256x256.png',
        defeated: 'Sprites/Phoenix/Phoenix_defeated_256x256.png'
      },
      baseMove: 3,
      skills: {
        atk1: { name: 'Flaming Talons', range: 1, dmg: 30, type: 'target', desc: 'Deals 30 damage.' },
        atk2: { name: 'Fire Orb', range: 0, type: 'counter_stance', desc: 'Curls into a ball and returns half damage to attacker.' },
        ability: { name: 'Trails of Fire', range: 0, type: 'passive', desc: 'Leaves tile in flame for 2 turns. Flame does 10 damage.' }
      },
      passiveHint: 'Ability: Trails of Fire — Leaves tile in flame for 2 turns. Flame does 10 damage.'
    },

    earth_golem: {
      id: 'earth_golem',
      name: 'Earth Golem',
      element: 'earth',
      stars: 4,
      maxHp: 200,
      cardImg: 'Cards_Legacy/Earth_Golem_Card.png',
      spriteBase: 'Sprites/Earth_Golem/Earth_Golem',
      sprites: {
        idle_down: 'Sprites/Earth_Golem/Earth_Golem_idle_down_256x256.png',
        idle_up: 'Sprites/Earth_Golem/Earth_Golem_idle_up_256x256.png',
        idle_left: 'Sprites/Earth_Golem/Earth_Golem_idle_left_256x256.png',
        idle_right: 'Sprites/Earth_Golem/Earth_Golem_idle_right_256x256.png',
        walk_down: 'Sprites/Earth_Golem/Earth_Golem_walk_down_256x256.png',
        walk_up: 'Sprites/Earth_Golem/Earth_Golem_walk_up_256x256.png',
        walk_left: 'Sprites/Earth_Golem/Earth_Golem_walk_left_256x256.png',
        walk_right: 'Sprites/Earth_Golem/Earth_Golem_walk_right_256x256.png',
        attack: 'Sprites/Earth_Golem/Earth_Golem_attack_crushing_grip_256x256.png',
        attack_left: 'Sprites/Earth_Golem/Earth_Golem_attack_slam_left_256x256.png',
        attack_right: 'Sprites/Earth_Golem/Earth_Golem_attack_slam_right_256x256.png',
        attack_aoe: 'Sprites/Earth_Golem/Earth_Golem_attack_rock_barrier_256x256.png',
        hurt: 'Sprites/Earth_Golem/Earth_Golem_hurt_damaged_256x256.png',
        defeated: 'Sprites/Earth_Golem/Earth_Golem_defeated_crumbled_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Crushing Grip', range: 1, dmg: 20, immobilize: 1, type: 'target', desc: 'Deals 20 damage. Disables hostile movement on next turn.' },
        atk2: { name: 'Rock Barrier', range: 1, type: 'spawn_barrier', desc: 'Adds stone wall in any cardinal or diagonal direction (Earth-passable only).' },
        ability: { name: 'Terraform', range: 0, type: 'passive', desc: 'Gives an extra tile of movement when on own Rock Barriers.' }
      },
      passiveHint: 'Ability: Terraform — Gives an extra tile of movement when on own Rock Barriers.'
    },

    werewolf: {
      id: 'werewolf',
      name: 'Werewolf',
      element: 'earth',
      stars: 2,
      maxHp: 100,
      cardImg: 'Cards_Legacy/Werewolf_Card.png',
      spriteBase: 'Sprites/Werewolf/Werewolf',
      sprites: {
        idle_down: 'Sprites/Werewolf/Werewolf_idle_down_256x256.png',
        idle_up: 'Sprites/Werewolf/Werewolf_idle_up_256x256.png',
        idle_left: 'Sprites/Werewolf/Werewolf_idle_left_256x256.png',
        idle_right: 'Sprites/Werewolf/Werewolf_idle_right_256x256.png',
        walk_down: 'Sprites/Werewolf/Werewolf_walk_down_256x256.png',
        walk_up: 'Sprites/Werewolf/Werewolf_walk_up_256x256.png',
        walk_left: 'Sprites/Werewolf/Werewolf_walk_left_256x256.png',
        walk_right: 'Sprites/Werewolf/Werewolf_walk_right_256x256.png',
        attack: 'Sprites/Werewolf/Werewolf_attack_claw_256x256.png',
        attack_left: 'Sprites/Werewolf/Werewolf_attack_left_256x256.png',
        attack_right: 'Sprites/Werewolf/Werewolf_attack_right_256x256.png',
        attack_aoe: 'Sprites/Werewolf/Werewolf_attack_howl_256x256.png',
        hurt: 'Sprites/Werewolf/Werewolf_hurt_reeling_256x256.png',
        defeated: 'Sprites/Werewolf/Werewolf_defeated_fallen_256x256.png'
      },
      baseMove: 3,
      skills: {
        atk1: { name: 'Rip Apart', range: 1, dmg: 20, type: 'target', desc: 'Deals 20 damage.' },
        atk2: { name: 'Retreat', range: 0, moveBuff: 1, type: 'self_move', desc: 'Gives 1 extra tile of movement.' },
        ability: { name: 'Howl', range: 0, atkBuff: 10, duration: 2, type: 'team_buff', desc: 'Boosts allied cards\' attack by 10 to each move.' }
      },
      passiveHint: 'Ability: Howl — Boosts allied cards\' attack by 10 to each move.'
    },

    hydra: {
      id: 'hydra',
      name: 'Hydra',
      element: 'poison',
      stars: 4,
      maxHp: 120,
      cardImg: 'Cards_Legacy/Hydra_Card.png',
      spriteBase: 'Sprites/Hydra/Hydra',
      sprites: {
        idle_down: 'Sprites/Hydra/Hydra_idle_down_256x256.png',
        idle_up: 'Sprites/Hydra/Hydra_idle_up_256x256.png',
        idle_left: 'Sprites/Hydra/Hydra_idle_left_256x256.png',
        idle_right: 'Sprites/Hydra/Hydra_idle_right_256x256.png',
        walk_down: 'Sprites/Hydra/Hydra_slither_down_256x256.png',
        walk_up: 'Sprites/Hydra/Hydra_slither_up_256x256.png',
        walk_left: 'Sprites/Hydra/Hydra_slither_left_256x256.png',
        walk_right: 'Sprites/Hydra/Hydra_slither_right_256x256.png',
        attack: 'Sprites/Hydra/Hydra_attack_venom_spit_256x256.png',
        attack_left: 'Sprites/Hydra/Hydra_attack_bite_left_256x256.png',
        attack_right: 'Sprites/Hydra/Hydra_attack_bite_right_256x256.png',
        attack_aoe: 'Sprites/Hydra/Hydra_attack_thrash_aoe_256x256.png',
        hurt: 'Sprites/Hydra/Hydra_hurt_damaged_256x256.png',
        defeated: 'Sprites/Hydra/Hydra_defeated_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Venomous Bite', range: 1, dmg: 20, poison: 5, type: 'target', desc: 'Deals 20 damage. Target is poisoned (5 dmg/turn for 2 turns).' },
        atk2: { name: 'Regrowth', range: 0, type: 'passive', desc: 'If Hydra is damaged, it regains 10 HP at beginning of next turn.' },
        ability: { name: 'Swamp Regenerator', range: 0, type: 'passive', desc: 'Any allied card next to the hydra is healed 10 HP at beginning of next turn.' }
      },
      passiveHint: 'Regrowth: If damaged, regains 10 HP next turn. Swamp Regenerator: Adjacent allies heal 10 HP next turn.'
    },

    terra_mother: {
      id: 'terra_mother',
      name: 'Terra-Mother',
      element: 'earth',
      stars: 4,
      maxHp: 100,
      cardImg: 'Cards_Legacy/Terra_Mother_Card.png',
      spriteBase: 'Sprites/Terra_Mother/Terra_Mother',
      sprites: {
        idle_down: 'Sprites/Terra_Mother/Terra_Mother_idle_down_256x256.png',
        idle_up: 'Sprites/Terra_Mother/Terra_Mother_idle_up_256x256.png',
        idle_left: 'Sprites/Terra_Mother/Terra_Mother_idle_left_256x256.png',
        idle_right: 'Sprites/Terra_Mother/Terra_Mother_idle_right_256x256.png',
        walk_down: 'Sprites/Terra_Mother/Terra_Mother_walk_down_256x256.png',
        walk_up: 'Sprites/Terra_Mother/Terra_Mother_walk_up_256x256.png',
        walk_left: 'Sprites/Terra_Mother/Terra_Mother_walk_left_256x256.png',
        walk_right: 'Sprites/Terra_Mother/Terra_Mother_walk_right_256x256.png',
        attack: 'Sprites/Terra_Mother/Terra_Mother_attack_root_crush_256x256.png',
        attack_left: 'Sprites/Terra_Mother/Terra_Mother_attack_charge_left_256x256.png',
        attack_right: 'Sprites/Terra_Mother/Terra_Mother_attack_charge_right_256x256.png',
        attack_aoe: 'Sprites/Terra_Mother/Terra_Mother_attack_ancient_saplings_256x256.png',
        hurt: 'Sprites/Terra_Mother/Terra_Mother_hurt_damaged_256x256.png',
        defeated: 'Sprites/Terra_Mother/Terra_Mother_defeated_slumped_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Root Crush', range: 1, dmg: 35, type: 'target', desc: 'Deals 35 damage.' },
        atk2: { name: 'Ram', range: 0, dmg: 25, type: 'passive_ram', desc: 'Deals 25 damage. After Terra-Mother moves, hostiles in front of her are knocked back 2 tiles.' },
        ability: { name: 'Thorn of Life', range: 0, type: 'passive', desc: 'When Terra-Mother stays in the same place for 3 turns in a row, Thorns grow in a random tile next to or diagonal her.' }
      },
      passiveHint: 'Ram: Deals 25 damage and knocks hostiles ahead back 2 tiles after moving. Thorn of Life: Staying in place 3 turns grows Thorns.'
    },

    verdant_guardian: {
      id: 'verdant_guardian',
      name: 'Verdant Guardian',
      element: 'plant',
      stars: 2,
      maxHp: 160,
      cardImg: 'Cards_Legacy/Verdant_Guardian_Card.png',
      spriteBase: 'Sprites/Verdant_Guardian/Verdant_Guardian',
      sprites: {
        idle_down: 'Sprites/Verdant_Guardian/Verdant_Guardian_idle_down_256x256.png',
        idle_up: 'Sprites/Verdant_Guardian/Verdant_Guardian_idle_up_256x256.png',
        idle_left: 'Sprites/Verdant_Guardian/Verdant_Guardian_idle_left_256x256.png',
        idle_right: 'Sprites/Verdant_Guardian/Verdant_Guardian_idle_right_256x256.png',
        walk_down: 'Sprites/Verdant_Guardian/Verdant_Guardian_walk_down_256x256.png',
        walk_up: 'Sprites/Verdant_Guardian/Verdant_Guardian_walk_up_256x256.png',
        walk_left: 'Sprites/Verdant_Guardian/Verdant_Guardian_walk_left_256x256.png',
        walk_right: 'Sprites/Verdant_Guardian/Verdant_Guardian_walk_right_256x256.png',
        attack: 'Sprites/Verdant_Guardian/Verdant_Guardian_attack_branch_whip_256x256.png',
        attack_left: 'Sprites/Verdant_Guardian/Verdant_Guardian_attack_swipe_left_256x256.png',
        attack_right: 'Sprites/Verdant_Guardian/Verdant_Guardian_attack_swipe_right_256x256.png',
        attack_aoe: 'Sprites/Verdant_Guardian/Verdant_Guardian_attack_thorn_bush_256x256.png',
        hurt: 'Sprites/Verdant_Guardian/Verdant_Guardian_hurt_damaged_256x256.png',
        defeated: 'Sprites/Verdant_Guardian/Verdant_Guardian_defeated_slumped_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Branch Whip', range: 1, dmg: 20, type: 'target', desc: 'Deals 20 damage.' },
        atk2: { name: 'Thorn Bush', range: 0, dmg: 10, type: 'aoe_hazard', desc: 'AOE burst that hits all adjacent enemy beasts for 10 damage.' },
        ability: { name: 'Sapling Strength', range: 0, type: 'passive', desc: 'At 1/4 health or below (<= 40 HP), moves attack strength is doubled.' }
      },
      passiveHint: 'Ability: Sapling Strength — At 1/4 health or below (<= 40 HP), moves attack strength is doubled.'
    },

    dwarf_warden: {
      id: 'dwarf_warden',
      name: 'Dwarf Warden',
      element: 'earth',
      stars: 4,
      maxHp: 140,
      cardImg: 'Cards_Legacy/Dwarf_Warden_Card.png',
      spriteBase: 'Sprites/Dwarf_Warden/Dwarf_Warden',
      sprites: {
        idle: 'Sprites/Dwarf_Warden/Dwarf_Warden_idle_down_256x256.png',
        idle_down: 'Sprites/Dwarf_Warden/Dwarf_Warden_idle_down_256x256.png',
        idle_up: 'Sprites/Dwarf_Warden/Dwarf_Warden_idle_up_256x256.png',
        idle_left: 'Sprites/Dwarf_Warden/Dwarf_Warden_idle_left_256x256.png',
        idle_right: 'Sprites/Dwarf_Warden/Dwarf_Warden_idle_right_256x256.png',
        walk: 'Sprites/Dwarf_Warden/Dwarf_Warden_walk_down_256x256.png',
        walk_down: 'Sprites/Dwarf_Warden/Dwarf_Warden_walk_down_256x256.png',
        walk_up: 'Sprites/Dwarf_Warden/Dwarf_Warden_walk_up_256x256.png',
        walk_left: 'Sprites/Dwarf_Warden/Dwarf_Warden_walk_left_256x256.png',
        walk_right: 'Sprites/Dwarf_Warden/Dwarf_Warden_walk_right_256x256.png',
        attack: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_hammer_throw_256x256.png',
        attack_down: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_hammer_throw_256x256.png',
        attack_up: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_hammer_throw_256x256.png',
        attack_left: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_left_256x256.png',
        attack_right: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_right_256x256.png',
        aoe: 'Sprites/Dwarf_Warden/Dwarf_Warden_defend_bullwark_256x256.png',
        attack_aoe: 'Sprites/Dwarf_Warden/Dwarf_Warden_defend_bullwark_256x256.png',
        defend_bullwark: 'Sprites/Dwarf_Warden/Dwarf_Warden_defend_bullwark_256x256.png',
        ground_slam: 'Sprites/Dwarf_Warden/Dwarf_Warden_attack_ground_slam_256x256.png',
        endurance_aura: 'Sprites/Dwarf_Warden/Dwarf_Warden_endurance_aura_256x256.png',
        hurt: 'Sprites/Dwarf_Warden/Dwarf_Warden_hurt_damaged_256x256.png',
        defeated: 'Sprites/Dwarf_Warden/Dwarf_Warden_defeated_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Hammer Throw', range: 2, dmg: 25, type: 'line_pierce', desc: 'Damages the 2 tiles in front of Dwarf Warden for 25 damage each.' },
        atk2: { name: 'Bullwark', range: 0, cooldown: 5, type: 'bullwark_stance', desc: 'Fully negates an incoming attack. (5 turn cooldown)' },
        ability: { name: 'Endurance', range: 0, type: 'passive', desc: 'Passive. After turn 10, Dwarf Warden takes half damage from all incoming attacks.' }
      },
      passiveHint: 'Ability: Endurance — After turn 10, takes half damage from all attacks. Bullwark: Fully negates next incoming attack (5 turn cd).'
    },

    pegasus: {
      id: 'pegasus',
      name: 'Pegasus',
      element: 'air',
      stars: 3,
      maxHp: 120,
      cardImg: 'Cards_Legacy/Pegasus_Card.png',
      spriteBase: 'Sprites/Pegasus/Pegasus',
      sprites: {
        idle: 'Sprites/Pegasus/Pegasus_idle_down_256x256.png',
        idle_down: 'Sprites/Pegasus/Pegasus_idle_down_256x256.png',
        idle_up: 'Sprites/Pegasus/Pegasus_idle_up_256x256.png',
        idle_left: 'Sprites/Pegasus/Pegasus_idle_left_256x256.png',
        idle_right: 'Sprites/Pegasus/Pegasus_idle_right_256x256.png',
        walk: 'Sprites/Pegasus/Pegasus_walk_down_256x256.png',
        walk_down: 'Sprites/Pegasus/Pegasus_walk_down_256x256.png',
        walk_up: 'Sprites/Pegasus/Pegasus_walk_up_256x256.png',
        walk_left: 'Sprites/Pegasus/Pegasus_walk_left_256x256.png',
        walk_right: 'Sprites/Pegasus/Pegasus_walk_right_256x256.png',
        attack: 'Sprites/Pegasus/Pegasus_attack_trample_256x256.png',
        attack_down: 'Sprites/Pegasus/Pegasus_attack_down_256x256.png',
        attack_up: 'Sprites/Pegasus/Pegasus_attack_up_256x256.png',
        attack_left: 'Sprites/Pegasus/Pegasus_attack_left_256x256.png',
        attack_right: 'Sprites/Pegasus/Pegasus_attack_right_256x256.png',
        attack_aoe: 'Sprites/Pegasus/Pegasus_inspire_256x256.png',
        inspire: 'Sprites/Pegasus/Pegasus_inspire_256x256.png',
        defend: 'Sprites/Pegasus/Pegasus_defend_down_256x256.png',
        defend_down: 'Sprites/Pegasus/Pegasus_defend_down_256x256.png',
        defend_left: 'Sprites/Pegasus/Pegasus_defend_left_256x256.png',
        defend_right: 'Sprites/Pegasus/Pegasus_defend_right_256x256.png',
        hurt: 'Sprites/Pegasus/Pegasus_hurt_damaged_256x256.png',
        defeated: 'Sprites/Pegasus/Pegasus_defeated_256x256.png'
      },
      baseMove: 3,
      skills: {
        atk1: { name: 'Trample', range: 1, dmg: 30, type: 'target', desc: 'Charges forward with heavenly force, dealing 30 damage.' },
        atk2: { name: 'Inspire', range: 0, type: 'inspire', desc: 'Gives up Pegasus\'s movement for the turn to extend its allies\' movement by 2 tiles.' },
        ability: { name: 'Soar', range: 0, type: 'passive', desc: 'Can pass over tiles that have blocks as long as it lands on a free tile.' }
      },
      passiveHint: 'Ability: Soar — Can pass over tiles that have blocks as long as it lands on a free tile.'
    },

    dreadnaught: {
      id: 'dreadnaught',
      name: 'Dreadnaught',
      element: 'metal',
      stars: 2,
      maxHp: 160,
      cardImg: 'Cards_Legacy/Dreadnaught_Card.png',
      spriteBase: 'Sprites/Dreadnaught/Dreadnaught',
      sprites: {
        idle: 'Sprites/Dreadnaught/Dreadnaught_idle_down_256x256.png',
        idle_down: 'Sprites/Dreadnaught/Dreadnaught_idle_down_256x256.png',
        idle_up: 'Sprites/Dreadnaught/Dreadnaught_idle_up_256x256.png',
        idle_left: 'Sprites/Dreadnaught/Dreadnaught_idle_left_256x256.png',
        idle_right: 'Sprites/Dreadnaught/Dreadnaught_idle_right_256x256.png',
        walk: 'Sprites/Dreadnaught/Dreadnaught_walk_down_256x256.png',
        walk_down: 'Sprites/Dreadnaught/Dreadnaught_walk_down_256x256.png',
        walk_up: 'Sprites/Dreadnaught/Dreadnaught_walk_up_256x256.png',
        walk_left: 'Sprites/Dreadnaught/Dreadnaught_walk_left_256x256.png',
        walk_right: 'Sprites/Dreadnaught/Dreadnaught_walk_right_256x256.png',
        attack: 'Sprites/Dreadnaught/Dreadnaught_attack_magma_fist_256x256.png',
        attack_down: 'Sprites/Dreadnaught/Dreadnaught_attack_magma_fist_256x256.png',
        attack_up: 'Sprites/Dreadnaught/Dreadnaught_attack_up_256x256.png',
        attack_left: 'Sprites/Dreadnaught/Dreadnaught_attack_left_256x256.png',
        attack_right: 'Sprites/Dreadnaught/Dreadnaught_attack_right_256x256.png',
        attack_aoe: 'Sprites/Dreadnaught/Dreadnaught_attack_magma_fist_256x256.png',
        fortress: 'Sprites/Dreadnaught/Dreadnaught_defend_down_256x256.png',
        defend: 'Sprites/Dreadnaught/Dreadnaught_defend_down_256x256.png',
        defend_down: 'Sprites/Dreadnaught/Dreadnaught_defend_down_256x256.png',
        defend_left: 'Sprites/Dreadnaught/Dreadnaught_hurt_256x256.png',
        defend_right: 'Sprites/Dreadnaught/Dreadnaught_defend_up_256x256.png',
        hurt: 'Sprites/Dreadnaught/Dreadnaught_hurt_256x256.png',
        defeated: 'Sprites/Dreadnaught/Dreadnaught_defeated_256x256.png'
      },
      baseMove: 2,
      skills: {
        atk1: { name: 'Magma Fist', range: 1, dmg: 25, type: 'target_magma', desc: 'Deals 25 damage (35 with Burning Heart) and leaves a permanent boiling pool of magma. Non-Fire beasts in magma take 10 damage each turn.' },
        atk2: { name: 'Fortress', range: 1, type: 'fortress_guard', cooldown: 4, desc: 'Dreadnaught intercepts all damage for an ally within 3x3 for 1 turn (4t cd). With Burning Heart, targets self.' },
        ability: { name: 'Burning Heart', range: 0, type: 'passive', desc: 'If all allies are defeated, Magma Fist deals 35 damage and Dreadnaught can use Fortress on itself.' }
      },
      passiveHint: 'Ability: Burning Heart — If all allies are defeated, Magma Fist deals 35 damage and Dreadnaught can Fortress itself.'
    }
  };

  window.BEAST_TEMPLATES = BEAST_TEMPLATES;

  // ---------------------------------------------------------------------------
  // Gwent Card Registry Bridge (Defined in js/gwent_cards.js)
  // ---------------------------------------------------------------------------
  const CardReg = window.MythosGwentCards;
  const GWENT_CARDS = CardReg.CARDS;
  const STANDARD_DECK_RECIPE = CardReg.getDeckRecipe('standard');
  const ROW_ICONS = CardReg.ROW_ICONS;
  const ROW_LABELS = CardReg.ROW_LABELS;

  // ---------------------------------------------------------------------------
  // Main Gwent Engine + Overworld Bridge
  // ---------------------------------------------------------------------------
  class BeastsGame {
    constructor(options = {}) {
      this.VERSION = '2.75';
      this.headless = Boolean(options?.headless);
      this.gameMode = options?.gameMode || 'ai'; // 'ai' | '2p' | 'sim'
      this.currentView = 'overworld';
      this.currentChallenger = null;
      this.isMatchOver = false;
      this.winnerTeam = null;
      this.aiTimeout = null;
      this.autoEndTimeout = null;
      this.turnBannerTimeout = null;

      this.state = null;
      if (this.headless) {
        this.elWinnerModal = null;
        this.elLog = null;
        return;
      }

      this.elWinnerModal = document.getElementById('winner-modal');
      this.elLog = document.getElementById('combat-log');

      const verEl = document.getElementById('game-version');
      if (verEl) verEl.textContent = `v${this.VERSION}`;

      this.bindEvents();

      if (window.MythosOverworld) {
        this.overworld = new window.MythosOverworld((challenger, mapId = 'standard_10x8', customPlayerTeam = null, customOpponentTeam = null) => {
          this.enterMythosArena(challenger, mapId, customPlayerTeam, customOpponentTeam);
        });
      } else {
        this.enterMythosArena();
      }
    }

    isAiTeam(team) {
      return this.gameMode === 'sim' || (this.gameMode === 'ai' && team === 2);
    }

    // -------------------------------------------------------------------------
    // Overworld <-> Arena Transitions
    // -------------------------------------------------------------------------
    enterMythosArena(challenger = null, mapId = 'standard_10x8', customPlayerTeam = null, customOpponentTeam = null) {
      this.currentView = 'arena';
      this.currentChallenger = challenger;
      this._parkTourneyMatchRecorded = false;
      this._phoneDuelRecorded = false;
      this._leagueMatchRecorded = false;
      this._firstBattleRewardChecked = false;
      this._barnClubRewardChecked = false;
      if (this.overworld) this.overworld.active = false;

      document.getElementById('btn-rematch')?.classList.remove('hidden');
      const returnOverworldBtn = document.getElementById('btn-return-overworld');
      if (returnOverworldBtn) returnOverworldBtn.innerHTML = '🌲 Return to Overworld';

      document.querySelector('.game-header')?.classList.add('hidden');
      document.getElementById('header-menu-dropdown')?.classList.add('hidden');
      document.getElementById('btn-header-menu')?.setAttribute('aria-expanded', 'false');
      document.getElementById('overworld-view')?.classList.add('hidden');
      document.getElementById('overworld-toolbar')?.classList.add('hidden');
      document.getElementById('arena-view')?.classList.remove('hidden');
      document.getElementById('arena-turn-tracker')?.classList.remove('hidden');
      document.querySelectorAll('.arena-only-ctrl').forEach(el => el.classList.remove('hidden'));
      window.sounds?.stopIntroMusic?.();
      window.sounds?.playBgm?.('battle');

      let subtitleText = 'Best of 3';
      const tourneyCtx = challenger?.tournamentContext;
      if (tourneyCtx?.type === 'park_monday_rr') {
        subtitleText = `Park Rnd ${tourneyCtx.round || 1}/3 vs ${challenger.name}`;
      } else if (tourneyCtx?.type === 'booster_bash') {
        subtitleText = `Booster Bash Rnd ${tourneyCtx.round || 1}/3 vs ${challenger.name}`;
      } else if (tourneyCtx?.type === 'phone_duel_challenge') {
        subtitleText = `📞 Duel Challenge vs ${challenger.name}`;
      } else if (tourneyCtx?.type === 'oakhaven_league') {
        subtitleText = tourneyCtx.stage === 'group'
          ? `🏆 Oakhaven League W${tourneyCtx.week} M${tourneyCtx.matchNum}`
          : `🏆 League ${tourneyCtx.stage === 'final' ? 'Grand Final' : 'Semifinal'}`;
      } else if (challenger?.isTutorial) {
        subtitleText = '🎓 Mythos Tutorial';
      } else if (challenger?.id === 'pluto') {
        subtitleText = 'vs. Pluto ($1.00 Wager)';
      } else if (challenger) {
        subtitleText = `vs. ${challenger.name}`;
      }
      const sub = document.getElementById('header-subtitle');
      if (sub) sub.textContent = subtitleText;
      const gwentSub = document.getElementById('gwent-arena-subtitle');
      if (gwentSub) gwentSub.textContent = subtitleText;

      const switchBtn = document.getElementById('btn-switch-view');
      if (switchBtn) switchBtn.innerHTML = '🗺️ Return to World';

      // Collect player's signature cards from customPlayerTeam or Overworld inventory/binder
      const invCards = (this.overworld?.inventory || [])
        .filter(i => i.type === 'mythos_card' && (i.beastId || i.id?.startsWith('card_')))
        .map(i => i.beastId || i.id.replace('card_', ''))
        .filter(id => GWENT_CARDS[id]);
      const binderCards = (this.overworld?.binderSlots || [])
        .filter(c => c && (c.beastId || (c.id && c.id.startsWith('card_'))))
        .map(c => c.beastId || c.id.replace('card_', ''))
        .filter(id => GWENT_CARDS[id]);

      const p1Guaranteed = (customPlayerTeam && customPlayerTeam.length)
        ? customPlayerTeam.filter(id => GWENT_CARDS[id])
        : Array.from(new Set([...invCards, ...binderCards])).slice(0, 3);

      const validCustomOpponent = (customOpponentTeam && customOpponentTeam.length)
        ? customOpponentTeam.filter(id => GWENT_CARDS[id])
        : [];
      const p2Guaranteed = validCustomOpponent;
      const p2CustomDeck = validCustomOpponent.length > 0
        ? validCustomOpponent
        : this.getNpcSetDeck(challenger?.id);

      this.startNewGwentMatch(p1Guaranteed, p2Guaranteed, p2CustomDeck);
    }

    returnToOverworld() {
      if (this.aiTimeout) clearTimeout(this.aiTimeout);
      this.clearAutoEndTimers();
      this.tutorialState = null;
      this.clearTutorialFocusGlow();
      document.getElementById('gwent-tutorial-banner')?.classList.add('hidden');
      this.currentView = 'overworld';
      this.elWinnerModal?.classList.add('hidden');
      document.getElementById('winner-modal')?.classList.add('hidden');
      document.getElementById('gwent-round-overlay')?.classList.add('hidden');
      document.getElementById('gwent-card-modal')?.classList.add('hidden');
      document.getElementById('draft-modal')?.classList.add('hidden');
      document.getElementById('coin-toss-modal')?.classList.add('hidden');

      document.querySelector('.game-header')?.classList.remove('hidden');
      document.getElementById('arena-view')?.classList.add('hidden');
      document.getElementById('arena-turn-tracker')?.classList.add('hidden');
      document.querySelectorAll('.arena-only-ctrl').forEach(el => el.classList.add('hidden'));

      document.getElementById('overworld-view')?.classList.remove('hidden');
      document.getElementById('overworld-toolbar')?.classList.remove('hidden');
      const areaTrack = this.overworld?.getBgmTrackForArea?.() || 'overworld';
      if (this.overworld) this.overworld._lastBgmArea = this.overworld.currentArea;
      window.sounds?.playBgm?.(areaTrack);

      const sub = document.getElementById('header-subtitle');
      if (sub) sub.textContent = '';

      const switchBtn = document.getElementById('btn-switch-view');
      if (switchBtn) switchBtn.innerHTML = '🃏 Quick Duel';

      const challenger = this.currentChallenger;
      this.currentChallenger = null;

      if (this.overworld) {
        this.overworld.active = true;
        try {
          this.overworld.onReturnFromBattle(challenger);
        } catch (err) {
          console.error('onReturnFromBattle error:', err);
        }
        try {
          this.overworld.render();
        } catch (err) {
          console.error('Overworld render error on return:', err);
        }
      }
    }

    // -------------------------------------------------------------------------
    // Deck & Match Initialization
    // -------------------------------------------------------------------------
    // -------------------------------------------------------------------------
    // NPC Tiered Set Decks (Casual / Regular / Boss — themed, not hyper-netdecked)
    // -------------------------------------------------------------------------
    getNpcTierPresets() {
      return {
        casual: {
          maxStars: 28,
          maxLargeCards: 0,
          maxThemeCards: 6,
          maxCopiesByStar: { 1: 3, 2: 2, 3: 1, 4: 0, 5: 0 },
          maxSpecials: 1
        },
        regular: {
          maxStars: 34,
          maxLargeCards: 1,
          maxThemeCards: 9,
          maxCopiesByStar: { 1: 3, 2: 2, 3: 2, 4: 1, 5: 1 },
          maxSpecials: 2
        },
        boss: {
          maxStars: 39,
          maxLargeCards: 1,
          maxThemeCards: 13,
          maxCopiesByStar: { 1: 3, 2: 3, 3: 2, 4: 1, 5: 1 },
          maxSpecials: 2
        }
      };
    }

    getNpcDeckArchetypes() {
      const friendSpec = {
        tier: 'casual', role: 'Goblin Army', targetSize: 18,
        featured: ['goblin_berzerker', 'goblin_bully'],
        trap: 'trap_bramble_snare',
        filler: ['werewolf_pup', 'merfolk', 'rust_bucket', 'vampire_bat', 'orc_infantry', 'frost_skink']
      };
      return {
        // --- CASUAL TIER (28★ cap, max 6 theme cards, no 4★/5★, 1 low-tier special) ---
        best_friend:       friendSpec,
        friend:            friendSpec,
        friend_duel:       friendSpec,
        mom:               { tier: 'casual',  role: 'The Paladins', targetSize: 18, featured: ['wytham_the_shield', 'marcus_the_acolyte'], spell: 'spell_aegis_ward', filler: ['merfolk', 'frost_skink', 'werewolf_pup', 'goblin_soldier', 'rust_bucket', 'orc_infantry'] },
        chloe:             { tier: 'casual',  role: 'The Paladins', targetSize: 18, featured: ['marcus_the_acolyte', 'wytham_the_shield'], trap: 'trap_mirror_aegis', filler: ['goblin_archer', 'merfolk', 'baby_lucia', 'werewolf_pup', 'rust_bucket', 'vampire_bat'] },
        clara:             { tier: 'casual',  role: 'Wolf Pack',    targetSize: 18, featured: ['minerva_wolf_mother'], spell: 'spell_frostbound_stasis', filler: ['goblin_soldier', 'merfolk', 'vampire_bat', 'rust_bucket', 'orc_slinger', 'frost_skink'] },
        barn_kid_toby:     { tier: 'casual',  role: 'Goblin Army',  targetSize: 18, featured: ['goblin_bully', 'goblin_berzerker'], trap: 'trap_thorns_ambush', filler: ['werewolf_pup', 'rust_bucket', 'merfolk', 'vampire_bat', 'orc_infantry'] },
        barn_kid_daisy:    { tier: 'casual',  role: 'Water Tribe',  targetSize: 18, featured: ['sea_dragon', 'mer_soldier'], spell: 'spell_frostbound_stasis', filler: ['frost_skink', 'goblin_soldier', 'goblin_archer', 'werewolf_pup', 'vampire_bat'] },
        barn_kid_owen:     { tier: 'casual',  role: 'Lizard',       targetSize: 18, featured: ['pyromanda'], trap: 'trap_bramble_snare', filler: ['goblin_soldier', 'goblin_archer', 'rust_bucket', 'orc_infantry', 'merfolk'] },
        barn_kid_poppy:    { tier: 'casual',  role: 'Wolf Pack',    targetSize: 18, featured: ['minerva_wolf_mother'], spell: 'spell_aegis_ward', filler: ['goblin_archer', 'merfolk', 'vampire_bat', 'baby_lucia', 'rust_bucket'] },
        farmstand_hazel:   { tier: 'casual',  role: 'Bear Family',  targetSize: 18, featured: ['koda_brother_bear', 'treena_sister_bear'], spell: 'spell_aegis_ward', filler: ['werewolf_pup', 'goblin_soldier', 'merfolk', 'rust_bucket', 'orc_slinger', 'frost_skink'] },

        // --- REGULAR TIER (34★ cap, max 9 theme cards, 1 large ace, 2★-3★ capped at 2x) ---
        berto:             { tier: 'regular', role: 'Lizard',       signature: 'krythos_the_basilisk',  targetSize: 19, spell: 'spell_wildfire',          trap: 'trap_bombs_away',          filler: ['vampire_thrall', 'goblin_soldier', 'goblin_archer', 'werewolf_pup', 'rust_bucket'] },
        chef_marco:        { tier: 'regular', role: 'Lizard',       signature: 'krythos_the_basilisk',  targetSize: 19, featured: ['pyromanda'], spell: 'spell_wildfire', trap: 'trap_thorns_ambush', filler: ['orc_infantry', 'merfolk', 'goblin_soldier', 'goblin_archer', 'rust_bucket'] },
        maya:              { tier: 'regular', role: 'Wolf Pack',    signature: 'manson_wolf_father',    targetSize: 19, spell: 'spell_faction_rally',     trap: 'trap_bramble_snare',       filler: ['goblin_soldier', 'goblin_archer', 'merfolk', 'rust_bucket', 'vampire_bat'] },
        nova:              { tier: 'regular', role: 'Witch',        signature: 'zavela_the_witch',      targetSize: 19, featured: ['the_nieces'], spell: 'spell_soul_recall', trap: 'trap_mirror_aegis', filler: ['vampire_thrall', 'vampire_bat', 'merfolk', 'goblin_archer', 'werewolf_pup'] },
        rowan:             { tier: 'regular', role: 'Witch',        signature: 'armantha_the_witch',    targetSize: 19, featured: ['baby_lucia', 'the_nieces'], spell: 'spell_wildfire', trap: 'trap_dampening_rune', filler: ['vampire_bat', 'rust_bucket', 'goblin_soldier', 'goblin_archer', 'merfolk'] },
        evelyn:            { tier: 'regular', role: 'Water Tribe',  signature: 'argo_the_merking',      targetSize: 19, spell: 'spell_frostbound_stasis', trap: 'trap_survive_another_day', filler: ['frost_skink', 'goblin_soldier', 'goblin_archer', 'werewolf_pup', 'rust_bucket'] },
        fishmonger_marina: { tier: 'regular', role: 'Water Tribe',  signature: 'argo_the_merking',      targetSize: 19, spell: 'spell_ice_storm',         trap: 'trap_mirror_aegis',        filler: ['frost_skink', 'goblin_soldier', 'rust_bucket', 'orc_slinger', 'werewolf_pup'] },
        jasper:            { tier: 'regular', role: 'Monster',      secondaryRole: 'Lizard',            targetSize: 19, featured: ['mothman', 'jersey_devil', 'pyromanda'], spell: 'spell_wildfire', trap: 'trap_bramble_snare', filler: ['goblin_soldier', 'goblin_archer', 'werewolf_pup', 'merfolk', 'vampire_bat'] },
        silas:             { tier: 'regular', role: 'Orc Army',     signature: 'oscar_orc_giant',       targetSize: 19, featured: ['wytham_the_shield'], spell: 'spell_aegis_ward', trap: 'trap_survive_another_day', filler: ['scrap_heap', 'rust_bucket', 'goblin_soldier', 'goblin_archer', 'werewolf_pup'] },
        bram:              { tier: 'regular', role: 'Orc Army',     signature: 'oscar_orc_giant',       targetSize: 19, spell: 'spell_faction_rally',     trap: 'trap_bombs_away',          filler: ['scrap_heap', 'rust_bucket', 'werewolf_pup', 'goblin_soldier', 'goblin_archer'] },
        west_otis:         { tier: 'regular', role: 'Bear Family',  targetSize: 19, featured: ['koda_brother_bear', 'ralph_brother_bear', 'treena_sister_bear'], spell: 'spell_aegis_ward', trap: 'trap_thorns_ambush', filler: ['werewolf_pup', 'orc_infantry', 'goblin_soldier', 'merfolk', 'rust_bucket', 'frost_skink'] },
        west_caleb:        { tier: 'regular', role: 'Bear Family',  targetSize: 19, featured: ['treena_sister_bear', 'zorbo_brother_bear', 'koda_brother_bear'], spell: 'spell_faction_rally', trap: 'trap_survive_another_day', filler: ['orc_slinger', 'goblin_archer', 'merfolk', 'rust_bucket', 'werewolf_pup', 'scrap_heap'] },
        west_maren:        { tier: 'regular', role: 'The Paladins', signature: 'the_pacifist',          targetSize: 19, featured: ['marcus_the_acolyte', 'wytham_the_shield'], spell: 'spell_aegis_ward', trap: 'trap_mirror_aegis', filler: ['merfolk', 'orc_infantry', 'goblin_soldier', 'werewolf_pup', 'rust_bucket', 'frost_skink'] },
        west_juniper:      { tier: 'regular', role: 'Vampire',      signature: 'lothar_vampire_prince', targetSize: 19, spell: 'spell_soul_recall',       trap: 'trap_dampening_rune',      filler: ['goblin_archer', 'werewolf_pup', 'rust_bucket', 'merfolk', 'baby_lucia'] },

        // --- BOSS TIER (39★ cap, max 13 theme cards, 5★ ace, signature Spell + Trap) ---
        pluto:             { tier: 'boss',    role: 'Machine',      signature: 'jallopy',               targetSize: 19, featured: ['jank'], spell: 'spell_smoke_screen', trap: 'trap_dampening_rune', commander: 'cmd_ironclad_artificer', filler: ['orc_infantry', 'orc_slinger', 'goblin_soldier', 'goblin_archer', 'merfolk'] },
        shaun:             { tier: 'boss',    role: 'Vampire',      signature: 'lothar_vampire_prince', targetSize: 19, spell: 'spell_soul_recall', trap: 'trap_chessmaster', filler: ['scrap_heap', 'rust_bucket', 'goblin_soldier', 'goblin_archer', 'werewolf_pup'] },
        shopkeeper:        { tier: 'boss',    role: 'Goblin Army',  signature: 'gooba_goblin_king',     targetSize: 20, featured: ['goblin_berzerker', 'goblin_bully'], spell: 'spell_wildfire', trap: 'trap_chessmaster', filler: ['scrap_heap', 'orc_infantry', 'merfolk', 'werewolf_pup', 'rust_bucket'] },
        west_gideon:       { tier: 'boss',    role: 'The Paladins', secondaryRole: 'Orc Army',          signature: 'the_pacifist', targetSize: 19, featured: ['wytham_the_shield', 'marcus_the_acolyte'], spell: 'spell_faction_rally', trap: 'trap_survive_another_day', filler: ['rust_bucket', 'goblin_soldier', 'merfolk', 'werewolf_pup'] },
        mayor_donald:      { tier: 'boss',    role: 'The Paladins', secondaryRole: 'Bear Family',       signature: 'the_pacifist', targetSize: 20, featured: ['wytham_the_shield', 'marcus_the_acolyte'], spell: 'spell_ice_storm', trap: 'trap_chessmaster', filler: ['orc_infantry', 'scrap_heap', 'merfolk', 'goblin_soldier', 'rust_bucket'] }
      };
    }

    getNpcSpecialPlan(npcId) {
      if (!npcId) return null;
      const spec = this.getNpcDeckArchetypes()[npcId];
      if (!spec) return null;
      const preset = this.getNpcTierPresets()[spec.tier || 'regular'] || this.getNpcTierPresets().regular;
      return {
        tier: spec.tier || 'regular',
        spellId: spec.spell || null,
        trapId: spec.trap || null,
        maxSpecials: preset.maxSpecials ?? 2,
        commanderId: spec.commander || null
      };
    }

    getNpcSetDeck(npcId) {
      if (!npcId) return null;
      const spec = this.getNpcDeckArchetypes()[npcId];
      if (!spec) return null;

      const preset = this.getNpcTierPresets()[spec.tier || 'regular'] || this.getNpcTierPresets().regular;
      const maxStars = spec.maxStars ?? preset.maxStars ?? 34;
      const minCards = 18;
      const maxLargeCards = spec.maxLargeCards ?? preset.maxLargeCards ?? 1;
      const maxThemeCards = spec.maxThemeCards ?? preset.maxThemeCards ?? 9;
      const maxCopiesByStar = preset.maxCopiesByStar || { 1: 3, 2: 2, 3: 2, 4: 1, 5: 1 };
      const targetSize = Math.max(minCards, Math.min(24, spec.targetSize || 18));
      const deck = [];
      const counts = {};
      let totalStars = 0;
      let largeCount = 0;
      let themeCount = 0;

      const copyLimit = (id) => {
        const def = GWENT_CARDS[id];
        if (!def) return 0;
        const baseLimit = CardReg.getMaxDeckCopies
          ? CardReg.getMaxDeckCopies(def)
          : ((Number(def.stars) || 1) >= 4 ? 1 : (def.maxDeckCopies ?? 3));
        const s = Math.max(1, Math.min(5, Math.round(Number(def.stars) || 1)));
        const tierCap = maxCopiesByStar[s] ?? baseLimit;
        return Math.min(baseLimit, tierCap);
      };

      const tryAdd = (id, maxCopies = null, isTheme = false) => {
        const def = GWENT_CARDS[id];
        if (!def || def.isToken || deck.length >= 24) return false;
        if (isTheme && themeCount >= maxThemeCards) return false;
        const limit = maxCopies === null ? copyLimit(id) : Math.min(maxCopies, copyLimit(id));
        if (limit <= 0 || (counts[id] || 0) >= limit) return false;
        const stars = Math.max(1, Number(def.stars) || 1);
        const isLarge = stars >= 4;
        if (isLarge && largeCount >= maxLargeCards) return false;
        const remainingSlotsAfter = Math.max(0, minCards - (deck.length + 1));
        if (totalStars + stars + remainingSlotsAfter > maxStars) return false;
        deck.push(id);
        counts[id] = (counts[id] || 0) + 1;
        totalStars += stars;
        if (isLarge) largeCount++;
        if (isTheme) themeCount++;
        return true;
      };

      // 1. Signature ace (if tier permits 4★/5★) + 1 copy of each explicitly featured card first
      if (spec.signature) tryAdd(spec.signature, 1, true);
      for (const fid of (spec.featured || [])) {
        tryAdd(fid, 1, true);
      }

      // 2. Same-class cards (and optional secondaryRole) spread evenly in rounds up to maxThemeCards
      const themeRoles = [spec.role, spec.secondaryRole].filter(Boolean);
      const sameClass = Object.values(GWENT_CARDS)
        .filter(c => c && !c.isToken && !c.isAnimatedSpecial && themeRoles.includes(c.role))
        .sort((a, b) => {
          const aPri = a.role === spec.role ? 0 : 1;
          const bPri = b.role === spec.role ? 0 : 1;
          if (aPri !== bPri) return aPri - bPri;
          return (a.stars || 1) - (b.stars || 1); // add 1★/2★ backbone before extra copies of 3★ golds
        });
      for (let pass = 1; pass <= 3 && deck.length < targetSize && themeCount < maxThemeCards; pass++) {
        for (const c of sameClass) {
          if (deck.length >= targetSize || themeCount >= maxThemeCards) break;
          tryAdd(c.id, pass, true);
        }
      }

      // 3. Mixed "opened-from-packs" binder filler (spread across cards before stacking 3rd copies)
      const fillerIds = spec.filler || [];
      for (let pass = 1; pass <= 3 && deck.length < targetSize; pass++) {
        for (const id of fillerIds) {
          if (deck.length >= targetSize) break;
          tryAdd(id, pass, false);
        }
      }

      // 4. Fallback 1★/2★ cards if still under 18
      if (deck.length < minCards) {
        const fallbacks = Object.values(GWENT_CARDS)
          .filter(c => c && !c.isToken && !c.isAnimatedSpecial && (c.stars || 1) <= 2)
          .sort((a, b) => (a.stars || 1) - (b.stars || 1));
        for (const c of fallbacks) {
          while (deck.length < minCards && tryAdd(c.id, null, false)) {}
        }
      }
      return deck;
    }

    buildDeck(guaranteedIds = [], customDeckIds = null, maxStars = 40, maxLargeCards = Infinity) {
      const minCards = 18;
      const maxCards = 24;
      const getCanon = (id) => (CardReg.getCanonicalCardId ? CardReg.getCanonicalCardId(id) : id);
      const parseEntry = (e) => typeof e === 'string'
        ? { id: e, condition: null, deckIndex: null }
        : { id: e?.id || e?.beastId || '', condition: e?.condition || null, deckIndex: e?.deckIndex ?? null };
      const fillRandomToTarget = (baseEntries) => {
        const result = baseEntries.map(parseEntry).filter(e => e.id);
        const counts = {};
        let totalStars = 0;
        let largeCount = 0;
        result.forEach(entry => {
          const canonId = getCanon(entry.id);
          counts[canonId] = (counts[canonId] || 0) + 1;
          const stars = Math.max(1, Number(GWENT_CARDS[entry.id]?.stars) || 1);
          totalStars += stars;
          if (stars >= 4) largeCount++;
        });
        const allIds = Object.keys(GWENT_CARDS).filter(id => !GWENT_CARDS[id]?.isToken && !GWENT_CARDS[id]?.isAnimatedSpecial);
        let guard = 0;
        while (result.length < minCards && allIds.length > 0 && guard < 600) {
          guard++;
          const pick = allIds[Math.floor(Math.random() * allIds.length)];
          const stars = Math.max(1, Number(GWENT_CARDS[pick]?.stars) || 1);
          const isLarge = stars >= 4;
          if (isLarge && largeCount >= maxLargeCards) continue;
          const remAfter = Math.max(0, minCards - (result.length + 1));
          const limit = CardReg.getMaxDeckCopies ? CardReg.getMaxDeckCopies(pick) : ((stars >= 4) ? 1 : (GWENT_CARDS[pick]?.maxDeckCopies ?? 3));
          const canonPick = getCanon(pick);
          if ((counts[canonPick] || 0) < limit && (totalStars + stars + remAfter <= maxStars)) {
            result.push({ id: pick, condition: null });
            counts[canonPick] = (counts[canonPick] || 0) + 1;
            totalStars += stars;
            if (isLarge) largeCount++;
          }
        }
        return result;
      };

      if (Array.isArray(customDeckIds) && customDeckIds.length > 0) {
        const customCounts = {};
        let totalStars = 0;
        let largeCount = 0;
        let pool = [];
        customDeckIds.forEach(rawEntry => {
          const entry = parseEntry(rawEntry);
          const id = entry.id;
          if (!id || !GWENT_CARDS[id] || pool.length >= maxCards) return;
          const stars = Math.max(1, Number(GWENT_CARDS[id]?.stars) || 1);
          const isLarge = stars >= 4;
          if (isLarge && largeCount >= maxLargeCards) return;
          const limit = CardReg.getMaxDeckCopies ? CardReg.getMaxDeckCopies(id) : ((stars >= 4) ? 1 : (GWENT_CARDS[id]?.maxDeckCopies ?? 3));
          const remAfter = Math.max(0, minCards - (pool.length + 1));
          const canonId = getCanon(id);
          if ((customCounts[canonId] || 0) < limit && totalStars + stars + remAfter <= maxStars) {
            pool.push(entry);
            customCounts[canonId] = (customCounts[canonId] || 0) + 1;
            totalStars += stars;
            if (isLarge) largeCount++;
          }
        });
        if (pool.length < minCards) {
          pool = fillRandomToTarget(pool);
        }
        pool = pool.slice(0, maxCards);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return pool.map((entry, idx) => this.createCardInstance(entry.id, `${entry.id}_${Math.random().toString(36).slice(2, 7)}_${idx}`, entry.condition, entry.deckIndex));
      }

      // When no 18-card deck is built yet, generate a fresh random 18-card deck under 40 stars
      let guaranteedLarge = 0;
      const uniqueGuaranteed = Array.from(new Set(guaranteedIds)).filter(id => {
        if (!GWENT_CARDS[id]) return false;
        const isLarge = (Number(GWENT_CARDS[id]?.stars) || 1) >= 4;
        if (isLarge && guaranteedLarge >= maxLargeCards) return false;
        if (isLarge) guaranteedLarge++;
        return true;
      });
      let pool = fillRandomToTarget(uniqueGuaranteed);
      const rest = pool.slice(uniqueGuaranteed.length);
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      const finalEntries = [...uniqueGuaranteed.map(parseEntry), ...rest].slice(0, maxCards);

      return finalEntries.map((entry, idx) => this.createCardInstance(entry.id, `${entry.id}_${Math.random().toString(36).slice(2, 7)}_${idx}`, entry.condition, entry.deckIndex));
    }

    createCardInstance(cardId, uid = null, condition = null, deckIndex = null) {
      const tmpl = GWENT_CARDS[cardId] || GWENT_CARDS.goblin_soldier;
      return {
        uid: uid || `${cardId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        id: tmpl.id,
        name: tmpl.name,
        role: tmpl.role || 'warrior',
        element: tmpl.element || 'earth',
        stars: tmpl.stars,
        rarity: tmpl.rarity,
        border: tmpl.border || tmpl.rarity,
        row: tmpl.row,
        basePower: tmpl.basePower,
        power: tmpl.basePower,
        armor: tmpl.armor || 0,
        cardImg: tmpl.cardImg,
        animatedCardVideo: tmpl.animatedCardVideo || null,
        animatedTraditionalVideo: tmpl.animatedTraditionalVideo || null,
        condition: condition ? JSON.parse(JSON.stringify(condition)) : null,
        deckIndex: Number.isInteger(deckIndex) ? deckIndex : null,
        _playedInMatch: false,
        abilityTitle: tmpl.abilityTitle,
        abilityDesc: tmpl.abilityDesc,
        passiveTitle: tmpl.passiveTitle,
        passiveDesc: tmpl.passiveDesc,
        rebirthUsed: false,
        resilient: Boolean(tmpl.resilient),
        shield: Boolean(tmpl.shield),
        lifestealHeal: Boolean(tmpl.lifestealHeal),
        onKillPowerGain: tmpl.onKillPowerGain || 0,
        onKillMaxBonus: tmpl.onKillMaxBonus || 0,
        killBonusPower: 0,
        doubleHitIfRowRole: tmpl.doubleHitIfRowRole || null,
        doubleHitIfOutnumbered: Boolean(tmpl.doubleHitIfOutnumbered),
        allowsMeleeWaterTribeToAttackRanged: Boolean(tmpl.allowsMeleeWaterTribeToAttackRanged),
        endOfTurnRandomAttacks: tmpl.endOfTurnRandomAttacks ? { ...tmpl.endOfTurnRandomAttacks } : null,
        boostRoleAbility: tmpl.boostRoleAbility ? { ...tmpl.boostRoleAbility } : null,
        startOfTurnAdjacentHeal: tmpl.startOfTurnAdjacentHeal || 0,
        mansonBoostedThisTurn: false,
        attackedThisTurn: false,
        frozenTurns: 0,
        wildfireBurn: false
      };
    }

    createSpellTrapInstance(cardId, uid = null, condition = null) {
      const tmpl = CardReg.getSpellTrapCard?.(cardId);
      if (!tmpl) return null;
      const CG = window.MythosCardGrading;
      const hydratedCond = condition
        ? (CG?.ensureHydratedCondition ? CG.ensureHydratedCondition(condition) : condition)
        : (CG?.rollCondition ? CG.rollCondition() : null);
      return {
        uid: uid || `${tmpl.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        id: tmpl.id,
        name: tmpl.name,
        cardType: tmpl.cardType,
        trigger: tmpl.trigger || null,
        targetMode: tmpl.targetMode || 'instant',
        icon: tmpl.icon || (tmpl.cardType === 'spell' ? '✨' : '⚡'),
        role: tmpl.cardType === 'spell' ? 'Spell' : 'Trap',
        element: tmpl.element || 'metal',
        stars: tmpl.stars || 2,
        rarity: tmpl.rarity || 'silver',
        border: tmpl.rarity || 'silver',
        row: 'spell_trap',
        basePower: 0,
        power: 0,
        armor: 0,
        cardImg: tmpl.cardImg || 'Cards/Mythos_Card_Back.png',
        traditionalCardImg: tmpl.traditionalCardImg || null,
        frameImg: tmpl.frameImg || null,
        condition: hydratedCond,
        abilityTitle: tmpl.abilityTitle,
        abilityDesc: tmpl.abilityDesc,
        passiveTitle: tmpl.passiveTitle,
        passiveDesc: tmpl.passiveDesc
      };
    }

    getCommanderCondition(cmdId, isPlayer1 = true) {
      const CG = window.MythosCardGrading;
      if (!CG) return null;
      if (!isPlayer1 || !cmdId) {
        return CG.rollCondition ? CG.rollCondition() : null;
      }
      let store = {};
      try {
        const raw = localStorage.getItem('mythos_commander_conditions_v1');
        if (raw) store = JSON.parse(raw) || {};
      } catch (_) {
        store = {};
      }
      if (this.overworld?.commanderConditions && typeof this.overworld.commanderConditions === 'object') {
        store = { ...store, ...this.overworld.commanderConditions };
      }
      let cond = store[cmdId] || null;
      if (!cond) {
        cond = CG.rollCondition ? CG.rollCondition() : CG.ensureHydratedCondition({});
      } else if (CG.ensureHydratedCondition) {
        cond = CG.ensureHydratedCondition(cond);
      }
      this.saveCommanderCondition(cmdId, cond);
      return cond;
    }

    saveCommanderCondition(cmdId, condition) {
      if (!cmdId || !condition) return;
      const hydrated = window.MythosCardGrading?.ensureHydratedCondition
        ? window.MythosCardGrading.ensureHydratedCondition(condition)
        : condition;
      let store = {};
      try {
        const raw = localStorage.getItem('mythos_commander_conditions_v1');
        if (raw) store = JSON.parse(raw) || {};
      } catch (_) {
        store = {};
      }
      store[cmdId] = hydrated;
      try {
        localStorage.setItem('mythos_commander_conditions_v1', JSON.stringify(store));
      } catch (_) {}
      if (this.overworld) {
        if (!this.overworld.commanderConditions || typeof this.overworld.commanderConditions !== 'object') {
          this.overworld.commanderConditions = {};
        }
        this.overworld.commanderConditions[cmdId] = hydrated;
      }
    }

    createCommanderInstance(cmdId, uid = null, condition = null) {
      const cmd = CardReg.getCommander?.(cmdId);
      if (!cmd) return null;
      const hp = cmd.basePower || 12;
      const CG = window.MythosCardGrading;
      const hydratedCond = condition
        ? (CG?.ensureHydratedCondition ? CG.ensureHydratedCondition(condition) : condition)
        : (CG?.rollCondition ? CG.rollCondition() : null);
      return {
        uid: uid || `${cmd.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        id: cmd.id,
        name: cmd.name,
        cardType: 'commander',
        icon: cmd.icon || '👑',
        role: cmd.role || 'Commander',
        element: cmd.element || 'earth',
        stars: 4,
        rarity: 'gold',
        border: 'decorative-gold',
        row: 'commander',
        basePower: hp,
        power: hp,
        armor: cmd.armor || 0,
        shield: false,
        cardImg: cmd.cardImg || 'Cards/Mythos_Card_Back.png',
        traditionalCardImg: cmd.traditionalCardImg || null,
        frameImg: cmd.frameImg || null,
        condition: hydratedCond,
        abilityTitle: cmd.activeTitle,
        abilityDesc: cmd.activeDesc,
        passiveTitle: cmd.passiveTitle,
        passiveDesc: cmd.passiveDesc
      };
    }

    getBinderCardEntries() {
      const entries = [];
      (this.overworld?.binderSlots || []).forEach(slot => {
        if (!slot) return;
        const id = slot.beastId || (slot.id && slot.id.startsWith('card_') ? slot.id.replace('card_', '') : null);
        if (!id || !GWENT_CARDS[id] || GWENT_CARDS[id].isToken) return;
        const qty = Math.max(1, Number(slot.qty) || 1);
        for (let i = 0; i < qty; i++) {
          entries.push({ id, condition: slot.copies?.[i] || null });
        }
      });
      return entries;
    }

    getBinderCardIds() {
      return this.getBinderCardEntries().map(e => e.id);
    }

    startNewGwentMatch(p1Guaranteed = [], p2Guaranteed = [], p2CustomDeck = null) {
      if (this.aiTimeout) clearTimeout(this.aiTimeout);
      this.clearAutoEndTimers();
      this.overworld?.applyEquippedBoardTheme?.();
      this.isMatchOver = false;
      this.elWinnerModal?.classList.add('hidden');
      document.getElementById('gwent-round-overlay')?.classList.add('hidden');
      document.getElementById('gwent-optional-play-modal')?.remove();
      document.getElementById('gwent-forced-pass-modal')?.remove();

      const isTutorial = !!this.currentChallenger?.isTutorial;
      this._wearAppliedThisMatch = false;
      const playingDeckEntries = (this.overworld?.playingDeck || [])
        .map((e, idx) => (typeof e === 'string'
          ? { id: e, condition: null, deckIndex: idx }
          : { id: e?.id || e?.beastId || '', condition: e?.condition || null, deckIndex: idx }))
        .filter(e => e.id && GWENT_CARDS[e.id]);
      let effectivePlayerDeckEntries = playingDeckEntries;
      if (!isTutorial && effectivePlayerDeckEntries.length < 18) {
        const binderEntries = this.getBinderCardEntries();
        if (effectivePlayerDeckEntries.length + binderEntries.length >= 18) {
          effectivePlayerDeckEntries = [...effectivePlayerDeckEntries, ...binderEntries];
        }
      }
      const p1Deck = isTutorial
        ? ['goblin_soldier', 'orc_slinger', 'merfolk', 'rust_bucket', 'werewolf_pup', 'vampire_bat', 'goblin_archer'].map((id, idx) => this.createCardInstance(id, `tut_p1d_${idx}`))
        : this.buildDeck(p1Guaranteed, effectivePlayerDeckEntries);
      const p2Deck = isTutorial
        ? ['goblin_soldier', 'werewolf_pup', 'merfolk', 'rust_bucket', 'vampire_thrall', 'orc_slinger'].map((id, idx) => this.createCardInstance(id, `tut_p2d_${idx}`))
        : this.buildDeck(p2Guaranteed, p2CustomDeck, 40, this.gameMode === 'ai' ? 1 : Infinity);
      this._lastOpponentDeckIds = p2Deck.map(c => c.id);
      this._firstBattleRewardChecked = false;
      this._barnClubRewardChecked = false;

      // Set Commanders before the duel begins & ensure each Quick Duel deck contains appropriate Spell/Trap cards
      const npcPlan = this.getNpcSpecialPlan(this.currentChallenger?.id);
      const allCmds = Object.values(CardReg.COMMANDERS || {});
      const pickOne = (arr) => arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : null;
      const p1CmdDef = !isTutorial ? (CardReg.COMMANDERS?.[this._selectedCommanderId] || CardReg.COMMANDERS?.cmd_hydra || allCmds[0] || null) : null;
      const p2CmdDef = !isTutorial
        ? ((npcPlan?.commanderId && CardReg.COMMANDERS?.[npcPlan.commanderId])
          || (p1CmdDef?.id === 'cmd_hydra'
            ? (CardReg.COMMANDERS?.cmd_king_asamoah || pickOne(allCmds))
            : (p1CmdDef?.id === 'cmd_king_asamoah'
              ? (CardReg.COMMANDERS?.cmd_hydra || pickOne(allCmds))
              : pickOne(allCmds))))
        : null;
      const p1CmdCard = p1CmdDef ? this.createCommanderInstance(p1CmdDef.id, `p1_cmd_${Date.now()}`, this.getCommanderCondition(p1CmdDef.id, true)) : null;
      const p2CmdCard = p2CmdDef ? this.createCommanderInstance(p2CmdDef.id, `p2_cmd_${Date.now()}`, this.getCommanderCondition(p2CmdDef.id, false)) : null;

      if (!isTutorial) {
        const allST = Object.values(CardReg.SPELL_TRAP_CARDS || {});
        const spellPool = allST.filter(c => c.cardType === 'spell');
        const trapPool = allST.filter(c => c.cardType === 'trap');

        const seedDeckSpecials = (deck, tag) => {
          const isP1 = tag === 'p1';
          let spell = null;
          let trap = null;
          if (isP1) {
            spell = spellPool.find(c => c.id === 'spell_smoke_screen') || pickOne(spellPool);
            trap = trapPool.find(c => c.id === 'trap_bombs_away') || pickOne(trapPool);
          } else if (npcPlan) {
            const wantSpell = npcPlan.spellId ? spellPool.find(c => c.id === npcPlan.spellId) : null;
            const wantTrap = npcPlan.trapId ? trapPool.find(c => c.id === npcPlan.trapId) : null;
            if (npcPlan.maxSpecials <= 1) {
              // Casual NPCs carry only 1 low-tier Spell OR Trap
              if (wantSpell) spell = wantSpell;
              else if (wantTrap) trap = wantTrap;
              else {
                const lowPool = allST.filter(c => (c.stars || 2) <= 2);
                const one = pickOne(lowPool.length ? lowPool : allST);
                if (one?.cardType === 'spell') spell = one;
                else trap = one;
              }
            } else {
              spell = wantSpell || pickOne(spellPool);
              trap = wantTrap || pickOne(trapPool);
            }
          } else {
            spell = pickOne(spellPool);
            trap = pickOne(trapPool);
          }
          const extras = [
            spell ? this.createSpellTrapInstance(spell.id, `${tag}_sp_${Date.now()}`, this.getCommanderCondition(spell.id, isP1)) : null,
            trap ? this.createSpellTrapInstance(trap.id, `${tag}_tr_${Date.now()}`, this.getCommanderCondition(trap.id, isP1)) : null
          ].filter(Boolean);

          for (let k = 0; k < extras.length && deck.length > 0; k++) {
            deck.pop();
          }
          deck.push(...extras);
          for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
          }
        };
        seedDeckSpecials(p1Deck, 'p1');
        seedDeckSpecials(p2Deck, 'p2');
      }

      const p1Hand = isTutorial
        ? ['goblin_soldier', 'goblin_archer', 'orc_infantry', 'rust_bucket', 'werewolf_pup', 'merfolk', 'vampire_bat'].map((id, idx) => this.createCardInstance(id, `tut_p1h_${idx}`))
        : p1Deck.splice(0, 7);
      const p2Hand = isTutorial
        ? ['goblin_soldier', 'orc_slinger', 'werewolf_pup', 'merfolk', 'vampire_thrall', 'rust_bucket'].map((id, idx) => this.createCardInstance(id, `tut_p2h_${idx}`))
        : p2Deck.splice(0, 7);

      const playerName = (this.overworld?.playerName && this.overworld.playerName.trim())
        ? this.overworld.playerName.trim()
        : 'You';

      const oppName = this.currentChallenger?.name
        ? this.currentChallenger.name
        : (this.gameMode === '2p' ? 'Player 2' : 'A.I.');

      const firstTeam = isTutorial ? 1 : (Math.random() < 0.5 ? 1 : 2);
      const starterName = firstTeam === 1 ? playerName : oppName;

      clearTimeout(this._mulliganRevealTimer);
      clearTimeout(this._mulliganReturnTimer);
      clearTimeout(this._mulliganRetreatTimer);

      this.state = {
        round: 1,
        turnTeam: firstTeam,
        mulliganActive: !isTutorial,
        mulliganLeft: isTutorial ? 0 : 2,
        mulliganSelectedUids: [],
        mulliganRevealing: false,
        mulliganReturning: false,
        mulliganRevealedUids: [],
        mulliganRetreating: false,
        playedCardThisTurn: false,
        setSpellTrapThisTurn: false,
        pendingTargetMode: null,
        selectedHandUid: null,
        selectedAttackerUid: null,
        inspectedCard: p1Hand[0] || this.createCardInstance('goblin_soldier'),
        players: {
          1: {
            name: playerName,
            gems: 2,
            roundWins: 0,
            passed: false,
            turnsThisRound: 0,
            commanderId: p1CmdCard ? p1CmdCard.id : null,
            commanderCard: p1CmdCard,
            commanderUsedThisRound: false,
            commanderUsedThisMatch: false,
            firstUnitPlayedThisRound: false,
            spellTrapSlot: null,
            _usedSpecialCards: [],
            meleeIceStormTurns: 0,
            meleeIceStormActiveThisTurn: false,
            rangedSmokeScreenTurns: 0,
            rangedSmokeScreenActiveThisTurn: false,
            deck: p1Deck,
            hand: p1Hand,
            graveyard: [],
            phoenixReborn: false,
            rows: { melee: [], ranged: [] }
          },
          2: {
            name: oppName,
            gems: 2,
            roundWins: 0,
            passed: false,
            turnsThisRound: 0,
            commanderId: p2CmdCard ? p2CmdCard.id : null,
            commanderCard: p2CmdCard,
            commanderUsedThisRound: false,
            commanderUsedThisMatch: false,
            firstUnitPlayedThisRound: false,
            spellTrapSlot: null,
            _usedSpecialCards: [],
            meleeIceStormTurns: 0,
            meleeIceStormActiveThisTurn: false,
            rangedSmokeScreenTurns: 0,
            rangedSmokeScreenActiveThisTurn: false,
            deck: p2Deck,
            hand: p2Hand,
            graveyard: [],
            phoenixReborn: false,
            rows: {
              melee: [],
              ranged: []
            }
          }
        }
      };

      this.elLog.innerHTML = '';
      if (isTutorial) {
        this.tutorialState = { active: true, step: 0 };
        this.log(`🎓 Head-to-Head Tutorial started vs. ${oppName}! Follow the walkthrough at the top right.`, 'system');
        this.applyTutorialStepState(0);
        this.renderTutorialBanner();
      } else {
        this.tutorialState = null;
        document.getElementById('gwent-tutorial-banner')?.classList.add('hidden');
        this.log(`🃏 Mythos Match started vs. ${oppName}! Draw 7 cards — up to 2 mulligans available.`, 'system');
        this.log(`🪙 Coin flip: ${starterName} won the flip and will go first in Round 1!`, 'system');
        if (p1Guaranteed.length) {
          this.log(`✨ Signature cards in opening hand: ${p1Guaranteed.map(id => GWENT_CARDS[id]?.name).join(', ')}.`, 'system');
        }
      }

      this.render();
    }

    // -------------------------------------------------------------------------
    // Comprehensive Head-to-Head Tutorial Walkthrough
    // -------------------------------------------------------------------------
    getTutorialSteps() {
      const oppName = this.currentChallenger?.name || 'Rocky';
      return [
        {
          title: '1. How Rounds Are Won',
          focusIds: ['board-total-score-1', 'board-total-score-2'],
          body: `Best of 3 rounds (<b>2 Gems</b> each). When both players pass, the <b>highest total monster Power</b> (Melee + Ranged) wins the round!`,
          tip: 'Look at the glowing score circles on the left — they add both your rows together.'
        },
        {
          title: '2. Active Turn & Auto-End',
          focusIds: ['gwent-p1-box', 'hud-btn-end-turn'],
          body: `The <b>highlighted player</b> is whose turn it is. Play <b>1 card</b> and <b>attack</b> if possible — if no plays or attacks remain, your turn <b>ends automatically</b>.`,
          tip: 'Always check for board attacks before your turn finishes!'
        },
        {
          title: '3. Playing to Melee & Ranged',
          focusIds: ['gwent-row-1-melee'],
          body: `Click <b>Orc Infantry</b> in your hand, then click your glowing <b>Melee row</b> to deploy it (or click <b>Next ▸</b>).`,
          tip: 'Melee cards go in front; Ranged cards go in back. Each adds its Power to your total.'
        },
        {
          title: '4. Melee Row Protects Ranged',
          placement: 'bottom',
          focusIds: ['gwent-row-2-melee', 'gwent-row-2-ranged'],
          body: `${oppName} deployed <b>Goblin Soldier</b> in <b>Melee</b> and <b>Orc Slinger</b> in <b>Ranged</b>. While an enemy has units in their <b>Melee row</b>, their <b>Ranged row is protected</b> — clear Melee first!`,
          tip: 'Tactic: Keep a unit in your Melee row to shield fragile Ranged units. If Melee is empty, attackers can hit Ranged!'
        },
        {
          title: '5. Ranged Attacks & Scoring',
          focusIds: ['gwent-row-1-ranged'],
          body: `<b>Ranged</b> units (like your <b>Goblin Archer</b>) add Power safely behind your Melee line and can attack the enemy front line. Once the enemy <b>Melee row is empty</b>, any unit can strike their <b>Ranged row</b>! Click Goblin Archer to attack, or click <b>Next ▸</b>.`,
          tip: 'Tactic: Damaging or defeating enemy monsters directly lowers their round total.'
        },
        {
          title: '6. Armor, Shields & Synergies',
          focusIds: ['gwent-row-1-melee'],
          body: `• <b>Armor</b> absorbs hits before Power is lost.<br>• <b>Shield</b> (Rust Bucket) blocks the first hit.<br>• Matching classes (e.g. <b>Goblin Army</b>) trigger synergies.`,
          tip: 'Tactic: Play Shielded or Armored units early to soak enemy attacks.'
        },
        {
          title: '7. Card Disadvantage Trap',
          placement: 'bottom',
          focusIds: ['board-total-score-2', 'gwent-p2-hand-count'],
          body: `${oppName} leads <b>16–10</b> and <b>Passed</b> with <b>4 cards</b> left. You have <b>5 cards</b> — and you do <b>NOT</b> draw a full new hand each round!`,
          tip: 'Tactic: Burning 2–3 cards just to win Round 1 leaves you down 2 vs. 4 in Round 2 (Card Disadvantage)!'
        },
        {
          title: '8. Passing to Save Your Hand',
          focusIds: ['hud-btn-pass', 'btn-gwent-pass'],
          body: `Click <b>🏳️ Pass</b> (or <b>Next ▸</b>) to concede Round 1 on purpose and carry all <b>5 cards</b> into Round 2 against ${oppName}'s <b>4</b>!`,
          tip: 'Tactic: Losing Round 1 with extra cards lets you control Rounds 2 & 3.'
        },
        {
          title: '9. Passing Ahead (Force Over-Extend)',
          focusIds: ['hud-btn-pass', 'btn-gwent-pass'],
          body: `Now you lead <b>18–6</b>! Passing while far ahead forces ${oppName} to either give up the round OR <b>over-extend 2–3 cards</b> to steal it.`,
          tip: 'Tactic: Don\'t waste extra cards on a round you already control!'
        },
        {
          title: '10. Round 2 — Card Advantage!',
          focusIds: ['gwent-player-hand'],
          body: `It's <b>Round 2</b> and you hold <b>5 cards vs. ${oppName}'s 4</b>! Finish this practice match or click <b>Skip</b> / <b>🗺️ World</b> to duel for real.`,
          tip: 'Summary: Total Power wins rounds • Melee row protects Ranged • Protect Card Advantage!',
          isFinal: true
        }
      ];
    }

    applyTutorialStepState(stepIdx) {
      if (!this.state) return;
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];
      const oppName = p2.name || 'Rocky';

      // Ensure turn belongs to player during guided steps
      this.state.turnTeam = 1;
      this.state.playedCardThisTurn = false;
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      p1.passed = false;

      if (stepIdx === 0) {
        p1.rows = { melee: [], ranged: [] };
        p2.rows = { melee: [], ranged: [] };
        p2.passed = false;
        this.log(`📖 Step 1: Total Power across Melee + Ranged wins each Best-of-3 round.`, 'system');
      } else if (stepIdx === 1) {
        this.log(`📖 Step 2: The highlighted player is active. Play 1 card + attack if possible; otherwise your turn auto-ends.`, 'system');
      } else if (stepIdx === 2) {
        if (p1.rows.melee.length === 0 && p1.rows.ranged.length === 0) {
          this.log(`📖 Step 3: Select Orc Infantry from your hand and place it on the Melee row.`, 'system');
        }
      } else if (stepIdx === 3) {
        // Ensure player has Orc Infantry on melee if they clicked Next without playing
        if (p1.rows.melee.length === 0) {
          const idx = p1.hand.findIndex(c => c.id === 'orc_infantry');
          const card = idx !== -1 ? p1.hand.splice(idx, 1)[0] : this.createCardInstance('orc_infantry', 'tut_p1_orc');
          p1.rows.melee.push(card);
        }
        if (p2.rows.melee.length === 0) {
          p2.rows.melee.push(this.createCardInstance('goblin_soldier', 'tut_p2_gob'));
        }
        if (p2.rows.ranged.length === 0) {
          const idx2 = p2.hand.findIndex(c => c.id === 'orc_slinger');
          const oppRanged = idx2 !== -1 ? p2.hand.splice(idx2, 1)[0] : this.createCardInstance('orc_slinger', 'tut_p2_slinger');
          p2.rows.ranged.push(oppRanged);
        }
        this.log(`🌙 ${oppName} deployed Goblin Soldier (Melee) and Orc Slinger (Ranged)! Enemy Melee protects Ranged until cleared.`, 'team2');
      } else if (stepIdx === 4) {
        // Put Goblin Archer on player's ranged row so they can see Ranged attacks & Melee protection
        if (!p1.rows.ranged.some(c => c.id === 'goblin_archer')) {
          const idx = p1.hand.findIndex(c => c.id === 'goblin_archer');
          const archer = idx !== -1 ? p1.hand.splice(idx, 1)[0] : this.createCardInstance('goblin_archer', 'tut_p1_archer');
          archer.attackedThisTurn = false;
          p1.rows.ranged.push(archer);
        }
        if (p2.rows.melee.length === 0) {
          p2.rows.melee.push(this.createCardInstance('goblin_soldier', 'tut_p2_gob'));
        }
        this.log(`☀️ Your Goblin Archer is on the Ranged row — clear the enemy Melee row to open up attacks on their Ranged row!`, 'team1');
      } else if (stepIdx === 5) {
        if (!p1.rows.melee.some(c => c.id === 'rust_bucket')) {
          const idx = p1.hand.findIndex(c => c.id === 'rust_bucket');
          const rb = idx !== -1 ? p1.hand.splice(idx, 1)[0] : this.createCardInstance('rust_bucket', 'tut_p1_rb');
          p1.rows.melee.push(rb);
        }
        if (!p1.rows.melee.some(c => c.id === 'goblin_soldier')) {
          const idx = p1.hand.findIndex(c => c.id === 'goblin_soldier');
          const gs = idx !== -1 ? p1.hand.splice(idx, 1)[0] : this.createCardInstance('goblin_soldier', 'tut_p1_gs');
          p1.rows.melee.push(gs);
        }
        this.log(`🛡️ Rust Bucket brings Shield (blocks first hit), and Goblin Soldier + Goblin Archer share Goblin Army synergy!`, 'system');
      } else if (stepIdx === 6) {
        // Set up clear Card Disadvantage example: Rocky 16 power & Passed with 4 cards; Player 10 power with 5 cards
        p1.rows.melee = [
          this.createCardInstance('orc_infantry', 'tut_cd_p1_1'),
          this.createCardInstance('goblin_soldier', 'tut_cd_p1_2')
        ];
        p1.rows.melee[0].power = 6;
        p1.rows.melee[1].power = 4;
        p1.rows.ranged = [];
        p1.hand = [
          this.createCardInstance('werewolf_pup', 'tut_cd_h1'),
          this.createCardInstance('merfolk', 'tut_cd_h2'),
          this.createCardInstance('vampire_bat', 'tut_cd_h3'),
          this.createCardInstance('goblin_archer', 'tut_cd_h4'),
          this.createCardInstance('rust_bucket', 'tut_cd_h5')
        ];
        p2.rows.melee = [
          this.createCardInstance('orc_infantry', 'tut_cd_p2_1'),
          this.createCardInstance('goblin_soldier', 'tut_cd_p2_2')
        ];
        p2.rows.melee[0].power = 7;
        p2.rows.melee[1].power = 4;
        p2.rows.ranged = [
          this.createCardInstance('orc_slinger', 'tut_cd_p2_3')
        ];
        p2.rows.ranged[0].power = 5;
        p2.hand = [
          this.createCardInstance('werewolf_pup', 'tut_cd_o1'),
          this.createCardInstance('merfolk', 'tut_cd_o2'),
          this.createCardInstance('vampire_thrall', 'tut_cd_o3'),
          this.createCardInstance('rust_bucket', 'tut_cd_o4')
        ];
        p2.passed = true;
        this.log(`⚠️ Card Disadvantage Example: ${oppName} leads 16–10 and Passed with 4 cards left. Don't burn your 5 cards chasing Round 1!`, 'system');
      } else if (stepIdx === 7) {
        this.log(`🏳️ Smart Play: Pass Round 1 to preserve your 5-card vs. 4-card advantage for Rounds 2 & 3!`, 'system');
      } else if (stepIdx === 8) {
        // Reverse example: Player is winning 18-6; passing forces Rocky to either concede or over-extend
        p1.rows.melee = [
          this.createCardInstance('orc_infantry', 'tut_oa_p1_1'),
          this.createCardInstance('goblin_soldier', 'tut_oa_p1_2')
        ];
        p1.rows.melee[0].power = 8;
        p1.rows.melee[1].power = 5;
        p1.rows.ranged = [
          this.createCardInstance('goblin_archer', 'tut_oa_p1_3')
        ];
        p1.rows.ranged[0].power = 5;
        p1.hand = [
          this.createCardInstance('werewolf_pup', 'tut_oa_h1'),
          this.createCardInstance('merfolk', 'tut_oa_h2'),
          this.createCardInstance('vampire_bat', 'tut_oa_h3'),
          this.createCardInstance('rust_bucket', 'tut_oa_h4')
        ];
        p2.rows.melee = [
          this.createCardInstance('goblin_soldier', 'tut_oa_p2_1')
        ];
        p2.rows.melee[0].power = 6;
        p2.rows.ranged = [];
        p2.hand = [
          this.createCardInstance('werewolf_pup', 'tut_oa_o1'),
          this.createCardInstance('merfolk', 'tut_oa_o2'),
          this.createCardInstance('vampire_thrall', 'tut_oa_o3'),
          this.createCardInstance('rust_bucket', 'tut_oa_o4')
        ];
        p2.passed = false;
        this.log(`🎯 Leading 18–6! Passing now forces ${oppName} to either lose the round or over-extend 2–3 cards to steal it.`, 'system');
      } else if (stepIdx === 9) {
        // Transition to Round 2 with player holding 5 cards vs Rocky's 4 cards
        this.state.round = 2;
        p1.gems = 1;
        p2.gems = 2;
        p2.roundWins = 1;
        p1.passed = false;
        p2.passed = false;
        p1.hand = [
          this.createCardInstance('werewolf_pup', 'tut_r2_h1'),
          this.createCardInstance('merfolk', 'tut_r2_h2'),
          this.createCardInstance('vampire_bat', 'tut_r2_h3'),
          this.createCardInstance('goblin_archer', 'tut_r2_h4'),
          this.createCardInstance('rust_bucket', 'tut_r2_h5')
        ];
        p1.rows = { melee: [], ranged: [] };
        p2.rows = { melee: [], ranged: [] };
        this.log(`🔔 Round 2 Started! You kept 5 cards vs. ${oppName}'s 4 — you now hold Card Advantage!`, 'system');
      }
      this.render();
    }

    clearTutorialFocusGlow() {
      document.querySelectorAll('.tut-focus-glow').forEach(el => el.classList.remove('tut-focus-glow'));
    }

    renderTutorialBanner() {
      const banner = document.getElementById('gwent-tutorial-banner');
      if (!banner) return;
      this.clearTutorialFocusGlow();
      if (!this.tutorialState?.active) {
        banner.classList.add('hidden');
        return;
      }
      const steps = this.getTutorialSteps();
      const idx = Math.max(0, Math.min(steps.length - 1, this.tutorialState.step || 0));
      const step = steps[idx];
      const pillEl = document.getElementById('tut-step-pill');
      const titleEl = document.getElementById('tut-title');
      const bodyEl = document.getElementById('tut-body');
      const tipEl = document.getElementById('tut-tip');
      const nextBtn = document.getElementById('tut-btn-next');
      const prevBtn = document.getElementById('tut-btn-prev');
      const progressFill = document.getElementById('tut-progress-fill');
      if (pillEl) pillEl.textContent = `🎓 Step ${idx + 1} / ${steps.length}`;
      if (titleEl) titleEl.textContent = step.title;
      if (bodyEl) bodyEl.innerHTML = step.body;
      if (tipEl) tipEl.textContent = step.tip;
      if (nextBtn) nextBtn.textContent = step.isFinal ? 'Finish & Play! ▸' : 'Next ▸';
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (progressFill) progressFill.style.width = `${((idx + 1) / steps.length) * 100}%`;
      banner.dataset.placement = step.placement || 'top';
      banner.classList.remove('collapsed');
      const collapseBtn = document.getElementById('tut-btn-collapse');
      if (collapseBtn) collapseBtn.textContent = '👁️ View Board';
      banner.classList.remove('hidden');
      if (Array.isArray(step.focusIds)) {
        step.focusIds.forEach(id => {
          document.getElementById(id)?.classList.add('tut-focus-glow');
        });
      }
    }

    prevTutorialStep() {
      if (!this.tutorialState?.active) return;
      if (this.tutorialState.step <= 0) return;
      this.tutorialState.step -= 1;
      if (window.sounds?.playClick) window.sounds.playClick();
      this.applyTutorialStepState(this.tutorialState.step);
      this.renderTutorialBanner();
    }

    advanceTutorialStep() {
      if (!this.tutorialState?.active) return;
      const steps = this.getTutorialSteps();
      if (this.tutorialState.step + 1 >= steps.length) {
        this.closeTutorialBanner(true);
        return;
      }
      this.tutorialState.step += 1;
      if (window.sounds?.playClick) window.sounds.playClick();
      this.applyTutorialStepState(this.tutorialState.step);
      this.renderTutorialBanner();
    }

    closeTutorialBanner(markCompleted = true) {
      this.clearTutorialFocusGlow();
      if (this.tutorialState) {
        this.tutorialState.active = false;
      }
      document.getElementById('gwent-tutorial-banner')?.classList.add('hidden');
      if (markCompleted && this.overworld) {
        this.overworld.hasCompletedTutorial = true;
        this.overworld.saveWorldData?.(this.overworld.draftAppearance);
      }
    }

    // -------------------------------------------------------------------------
    // Mulligan Phase
    // -------------------------------------------------------------------------
    mulliganCard(uid) {
      if (!this.state || !this.state.mulliganActive || this.state.mulliganLeft <= 0 || this.state.mulliganRevealing) return;
      const p1 = this.state.players[1];
      const card = p1.hand.find(c => c.uid === uid);
      if (!card || p1.deck.length === 0) return;

      const selected = this.state.mulliganSelectedUids;
      const existingIdx = selected.indexOf(uid);
      if (existingIdx !== -1) {
        selected.splice(existingIdx, 1);
      } else if (selected.length < this.state.mulliganLeft) {
        selected.push(uid);
      } else {
        this.log(`⏳ Up to ${this.state.mulliganLeft} cards can be selected for mulligan. Click a selected card to deselect it.`, 'team1');
        return;
      }

      this.state.inspectedCard = card;
      window.soundFX?.playClick?.();
      this.render();
    }

    confirmMulligan() {
      if (!this.state || !this.state.mulliganActive || this.state.mulliganRevealing) return;
      const selected = this.state.mulliganSelectedUids || [];
      if (selected.length === 0) return;

      const p1 = this.state.players[1];
      const swappedCards = [];
      const drawnUids = [];

      // Draw replacement cards into each selected slot before returning swapped cards to deck
      selected.forEach(uid => {
        const idx = p1.hand.findIndex(c => c.uid === uid);
        if (idx === -1 || p1.deck.length === 0) return;
        const [swapped] = p1.hand.splice(idx, 1);
        const drawn = p1.deck.shift();
        p1.hand.splice(idx, 0, drawn);
        swappedCards.push(swapped);
        drawnUids.push(drawn.uid);
        this.state.inspectedCard = drawn;
        this.log(`🔄 Mulliganed ${swapped.name} → drew ${drawn.name}.`, 'team1');
      });

      // Return swapped cards to random positions in the deck
      swappedCards.forEach(swapped => {
        const insertAt = Math.floor(Math.random() * (p1.deck.length + 1));
        p1.deck.splice(insertAt, 0, swapped);
      });

      this.state.mulliganLeft = Math.max(0, this.state.mulliganLeft - swappedCards.length);
      this.state.mulliganSelectedUids = [];
      window.soundFX?.playCardFlipReveal?.(false);

      if (this.headless || drawnUids.length === 0) {
        this.finishMulligan();
        return;
      }

      this.state.mulliganRevealing = true;
      this.state.mulliganReturning = false;
      this.state.mulliganRevealedUids = drawnUids;
      this.render();

      clearTimeout(this._mulliganRevealTimer);
      clearTimeout(this._mulliganReturnTimer);
      this._mulliganRevealTimer = setTimeout(() => {
        if (!this.state || !this.state.mulliganRevealing) return;
        this.state.mulliganReturning = true;
        document.getElementById('gwent-mulligan-stage')?.classList.add('is-returning');
        this._mulliganReturnTimer = setTimeout(() => {
          if (!this.state) return;
          this.state.mulliganRevealing = false;
          this.state.mulliganReturning = false;
          this.state.mulliganRevealedUids = [];
          this.finishMulligan();
        }, 340);
      }, 1350);
    }

    finishMulligan() {
      if (!this.state || this.state.mulliganRevealing) return;
      clearTimeout(this._mulliganRevealTimer);
      clearTimeout(this._mulliganReturnTimer);
      this.state.mulliganActive = false;
      this.state.mulliganSelectedUids = [];
      this.state.mulliganRevealing = false;
      this.state.mulliganReturning = false;
      this.state.mulliganRevealedUids = [];
      this.state.selectedHandUid = null;
      if (!this.headless) {
        this.state.mulliganRetreating = true;
        clearTimeout(this._mulliganRetreatTimer);
        this._mulliganRetreatTimer = setTimeout(() => {
          if (this.state) this.state.mulliganRetreating = false;
          document.getElementById('gwent-player-hand')?.classList.remove('mulligan-retreating');
        }, 420);
      }
      window.soundFX?.playClick?.();
      const starterName = this.state.players[this.state.turnTeam]?.name || 'Player 1';
      this.log(`⚔️ Mulligan complete! ${starterName} moves first in Round 1.`, 'system');
      this.render();

      if (!this.headless && this.gameMode === 'ai' && this.state.turnTeam === 2) {
        this.aiTimeout = setTimeout(() => this.runAiTurn(), 1300);
      } else if (!this.headless) {
        this.checkAutoEndTurn(this.state.turnTeam);
      }
    }

    // -------------------------------------------------------------------------
    // Commander Cards & Shared Face-Down Spell/Trap Slot
    // -------------------------------------------------------------------------
    canDeployCommander(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.pendingOptionalPlay) return false;
      if (team !== this.state.turnTeam) return false;
      const p = this.state.players?.[team];
      if (!p || p.passed || p.commanderId) return false;
      return (p.hand || []).some(c => c && c.cardType === 'commander');
    }

    deployCommanderCard(team, uid) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return false;
      if (team !== this.state.turnTeam) return false;
      const player = this.state.players?.[team];
      if (!player || player.passed || player.commanderId) return false;
      const idx = player.hand.findIndex(c => c.uid === uid);
      if (idx === -1) return false;
      const card = player.hand[idx];
      if (card.cardType !== 'commander') return false;

      player.hand.splice(idx, 1);
      player.commanderId = card.id;
      player.commanderCard = card;
      player.commanderUsedThisRound = false;
      player.commanderUsedThisMatch = false;
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      this.state.pendingTargetMode = null;
      this.hideAbilityPopup();

      window.soundFX?.playCardFlipReveal?.(true);
      this.log(`👑 ${player.name} placed ${card.name} into the Commander Slot — ${card.passiveDesc}`, team === 1 ? 'team1' : 'team2');
      this.render();
      this.checkAutoEndTurn(team);
      return true;
    }

    canSetAnySpellTrap(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.pendingOptionalPlay) return false;
      if (team !== this.state.turnTeam || this.state.setSpellTrapThisTurn) return false;
      const p = this.state.players?.[team];
      if (!p || p.passed || p.spellTrapSlot) return false;
      return (p.hand || []).some(c => c && (c.cardType === 'spell' || c.cardType === 'trap'));
    }

    isCommanderActiveReady(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return false;
      const p = this.state.players?.[team];
      if (!p || p.passed || !p.commanderId) return false;
      const cmd = CardReg.getCommander(p.commanderId);
      if (!cmd) return false;
      if (String(cmd.targetMode || '').startsWith('passive')) return false;
      const used = cmd.cooldown === 'match' ? p.commanderUsedThisMatch : p.commanderUsedThisRound;
      if (used) return false;
      if (cmd.targetMode === 'ally') return this.getAllBoardCards(team).length > 0;
      if (cmd.targetMode === 'enemy') return this.getAllBoardCards(team === 1 ? 2 : 1).length > 0;
      if (cmd.id === 'cmd_alpha_packmaster') return this.getAllBoardCards(team).length > 0;
      return true;
    }

    isArmedSpellReady(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return false;
      const p = this.state.players?.[team];
      const slot = p?.spellTrapSlot;
      if (!p || p.passed || !slot || !slot.armed || slot.card?.cardType !== 'spell') return false;
      const card = slot.card;
      if (card.targetMode === 'ally') return this.getAllBoardCards(team).length > 0;
      if (card.targetMode === 'enemy') return this.getAllBoardCards(team === 1 ? 2 : 1).length > 0;
      if (card.id === 'spell_faction_rally') return this.getAllBoardCards(team).length > 0;
      if (card.id === 'spell_soul_recall') return (p.graveyard || []).length > 0;
      return true;
    }

    setSpellTrapCard(team, uid) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return false;
      if (team !== this.state.turnTeam) return false;
      const player = this.state.players?.[team];
      if (!player || player.passed) return false;
      if (this.state.setSpellTrapThisTurn) {
        this.log(`⏳ ${player.name} already set a Spell/Trap card this turn.`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      if (player.spellTrapSlot) {
        this.log(`🔮 Your Spell/Trap slot is already occupied (${player.spellTrapSlot.card.name}).`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      const idx = player.hand.findIndex(c => c.uid === uid);
      if (idx === -1) return false;
      const card = player.hand[idx];
      if (card.cardType !== 'spell' && card.cardType !== 'trap') return false;

      player.hand.splice(idx, 1);
      player.spellTrapSlot = { card, armed: false };
      this.state.setSpellTrapThisTurn = true;
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      this.state.pendingTargetMode = null;
      this.hideAbilityPopup();

      window.soundFX?.playCardFlipReveal?.(false);
      const logType = team === 1 ? 'team1' : 'team2';
      const hiddenLabel = (team === 1 || this.gameMode === '2p') ? `${card.name} (${card.cardType.toUpperCase()})` : 'a hidden card';
      const readyHint = card.cardType === 'trap' ? 'arms at end of turn' : 'arms on your next turn';
      this.log(`🔮 ${player.name} set ${hiddenLabel} face-down (${readyHint}).`, logType);
      const oppTeam = team === 1 ? 2 : 1;
      this.checkAndTriggerTrap(oppTeam, 'on_enemy_set_spell_trap', {
        placedCard: card,
        placedTeam: team
      });

      this.render();
      this.checkAutoEndTurn(team);
      return true;
    }

    activateArmedSpell(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || team !== this.state.turnTeam) return false;
      const p = this.state.players?.[team];
      const slot = p?.spellTrapSlot;
      if (!p || p.passed || !slot || slot.card?.cardType !== 'spell') return false;
      if (!slot.armed) {
        this.log(`⏳ ${slot.card.name} is still charging and becomes active on your next turn.`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      if (!this.isArmedSpellReady(team)) {
        this.log(`⚠️ No valid targets available to cast ${slot.card.name} right now.`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      const card = slot.card;
      if (this.state.pendingTargetMode?.kind === 'spell' && this.state.pendingTargetMode?.team === team) {
        this.state.pendingTargetMode = null;
        this.render();
        return false;
      }
      if (card.targetMode === 'ally' || card.targetMode === 'enemy') {
        this.state.selectedHandUid = null;
        this.state.selectedAttackerUid = null;
        this.state.pendingTargetMode = {
          kind: 'spell',
          team,
          targetType: card.targetMode,
          sourceName: card.name
        };
        window.soundFX?.playClick?.();
        this.log(`✨ ${card.name}: Click a glowing ${card.targetMode === 'ally' ? 'allied' : 'enemy'} unit on the board.`, team === 1 ? 'team1' : 'team2');
        this.render();
        return true;
      }
      return this.executeSpellEffect(team, null, null);
    }

    activateCommander(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || team !== this.state.turnTeam) return false;
      const p = this.state.players?.[team];
      if (!p || p.passed || !p.commanderId) return false;
      const cmd = CardReg.getCommander(p.commanderId);
      const used = cmd.cooldown === 'match' ? p.commanderUsedThisMatch : p.commanderUsedThisRound;
      if (used) {
        this.log(`⏳ ${cmd.name}'s command ability is already used this ${cmd.cooldown}.`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      if (!this.isCommanderActiveReady(team)) {
        this.log(`⚠️ No valid targets available for ${cmd.name}'s ${cmd.activeTitle}.`, team === 1 ? 'team1' : 'team2');
        return false;
      }
      if (this.state.pendingTargetMode?.kind === 'commander' && this.state.pendingTargetMode?.team === team) {
        this.state.pendingTargetMode = null;
        this.render();
        return false;
      }
      if (cmd.targetMode === 'ally' || cmd.targetMode === 'enemy') {
        this.state.selectedHandUid = null;
        this.state.selectedAttackerUid = null;
        this.state.pendingTargetMode = {
          kind: 'commander',
          team,
          targetType: cmd.targetMode,
          sourceName: cmd.activeTitle
        };
        window.soundFX?.playClick?.();
        this.log(`👑 ${cmd.activeTitle}: Click a glowing ${cmd.targetMode === 'ally' ? 'allied' : 'enemy'} unit.`, team === 1 ? 'team1' : 'team2');
        this.render();
        return true;
      }
      return this.executeCommanderEffect(team, null, null);
    }

    resolvePendingTarget(targetTeam, targetCard) {
      const mode = this.state?.pendingTargetMode;
      if (!mode || !targetCard) return false;
      if (mode.kind === 'adjacent_attack' && mode.sourceCard && targetCard.uid === mode.sourceCard.uid) {
        this.state.pendingTargetMode = null;
        this._hoveredEnemyTargetUid = null;
        window.soundFX?.playClick?.();
        if (mode.skipLog) this.log(mode.skipLog, mode.team === 1 ? 'team1' : 'team2');
        this.render();
        this.checkAutoEndTurn(mode.team);
        return true;
      }
      const valid = (mode.targetType === 'ally' && targetTeam === mode.team) ||
                    (mode.targetType === 'enemy' && targetTeam !== mode.team);
      if (!valid) return false;

      if (mode.kind === 'adjacent_attack') {
        const chosen = (mode.candidates || []).find(cand => cand?.card?.uid === targetCard.uid);
        if (!chosen) return false;
        this.state.pendingTargetMode = null;
        this._hoveredEnemyTargetUid = null;
        if (typeof mode.onSelect === 'function') mode.onSelect(chosen);
        this.render();
        this.checkAutoEndTurn(mode.team);
        return true;
      }

      this.state.pendingTargetMode = null;
      this._hoveredEnemyTargetUid = null;
      if (mode.kind === 'spell') {
        return this.executeSpellEffect(mode.team, targetTeam, targetCard);
      }
      if (mode.kind === 'commander') {
        return this.executeCommanderEffect(mode.team, targetTeam, targetCard);
      }
      return false;
    }

    executeSpellEffect(team, targetTeam, targetCard) {
      const p = this.state?.players?.[team];
      const slot = p?.spellTrapSlot;
      if (!p || !slot || !slot.armed || slot.card?.cardType !== 'spell') return false;
      const card = slot.card;
      const logType = team === 1 ? 'team1' : 'team2';

      if (card.id === 'spell_smoke_screen') {
        const oppTeam = team === 1 ? 2 : 1;
        const oppPlayer = this.state.players[oppTeam];
        oppPlayer.rangedSmokeScreenTurns = Math.max(oppPlayer.rangedSmokeScreenTurns || 0, 2);
        window.soundFX?.playElementAttack?.('air');
        this.log(`🌫️ ${p.name} cast ${card.name}: ${oppPlayer.name}'s Ranged row is shrouded in fog for 2 turns — no Ranged unit can attack!`, logType);
      } else if (card.id === 'spell_ice_storm') {
        const oppTeam = team === 1 ? 2 : 1;
        const oppPlayer = this.state.players[oppTeam];
        oppPlayer.meleeIceStormTurns = Math.max(oppPlayer.meleeIceStormTurns || 0, 2);
        window.soundFX?.playElementAttack?.('water');
        this.log(`❄️ ${p.name} cast ${card.name}: ${oppPlayer.name}'s Melee row is immobilized for 2 turns — no Melee unit can attack!`, logType);
      } else if (card.id === 'spell_aegis_ward') {
        if (!targetCard) return false;
        targetCard.shield = true;
        targetCard.armor = (targetCard.armor || 0) + 2;
        window.soundFX?.playArmorHit?.();
        this.log(`🛡️ ${p.name} cast ${card.name}: ${targetCard.name} gained Shield and +2 Armor!`, logType);
      } else if (card.id === 'spell_faction_rally') {
        const meleeScore = this.getRowScore(team, 'melee');
        const rangedScore = this.getRowScore(team, 'ranged');
        const bestRow = (p.rows.melee.length > 0 && (meleeScore >= rangedScore || p.rows.ranged.length === 0)) ? 'melee' : 'ranged';
        const rowCards = p.rows[bestRow] || [];
        if (rowCards.length === 0) return false;
        const roleCounts = {};
        rowCards.forEach(c => { roleCounts[c.role] = (roleCounts[c.role] || 0) + 1; });
        const hasFactionPair = Object.values(roleCounts).some(cnt => cnt >= 2);
        const pwrGain = hasFactionPair ? 2 : 1;
        rowCards.forEach(c => {
          c.power += pwrGain;
          c.armor = (c.armor || 0) + 2;
        });
        window.soundFX?.playHeal?.();
        this.log(`📯 ${p.name} cast ${card.name} on ${ROW_LABELS[bestRow]}: allies gained +${pwrGain} Power & +2 Armor!`, logType);
      } else if (card.id === 'spell_frostbound_stasis') {
        if (!targetCard) return false;
        targetCard.frozenTurns = Math.max(targetCard.frozenTurns || 0, 1);
        targetCard.attackedThisTurn = true;
        const allies = this.getAllBoardCards(team).sort((a, b) => (a.armor || 0) - (b.armor || 0));
        if (allies[0]) allies[0].armor = (allies[0].armor || 0) + 2;
        window.soundFX?.playElementAttack?.('water');
        this.log(`❄️ ${p.name} cast ${card.name}: Froze ${targetCard.name}${allies[0] ? ` & gave ${allies[0].name} +2 Armor` : ''}!`, logType);
      } else if (card.id === 'spell_wildfire') {
        if (!targetCard) return false;
        const tgtTeam = targetTeam ?? (team === 1 ? 2 : 1);
        const tgtRows = this.state.players?.[tgtTeam]?.rows;
        const tgtRow = (tgtRows?.melee || []).some(c => c.uid === targetCard.uid) ? 'melee' : 'ranged';
        targetCard.wildfireBurn = true;
        window.soundFX?.playElementAttack?.('fire');
        this.log(`🔥 ${p.name} cast ${card.name}: Ignited ${targetCard.name} for 1 immediate damage! It will burn for 1 damage and spread to adjacent cards at the start of each turn.`, logType);
        this.damageUnit(targetCard, 1, tgtTeam, tgtRow);
      } else if (card.id === 'spell_soul_recall') {
        if (!p.graveyard || p.graveyard.length === 0) return false;
        p.graveyard.sort((a, b) => (b.basePower || 0) - (a.basePower || 0));
        const recalled = p.graveyard.shift();
        recalled.power = recalled.basePower;
        recalled.armor = GWENT_CARDS[recalled.id]?.armor || 0;
        recalled.shield = Boolean(GWENT_CARDS[recalled.id]?.shield);
        recalled.bonusDeployArmor = (recalled.bonusDeployArmor || 0) + 2;
        recalled.attackedThisTurn = false;
        recalled.frozenTurns = 0;
        recalled.wildfireBurn = false;
        p.hand.push(recalled);
        window.soundFX?.playHeal?.();
        this.log(`✨ ${p.name} cast ${card.name}: Returned ${recalled.name} to hand (+2 Armor on replay)!`, logType);
      }

      card._playedInMatch = true;
      p._usedSpecialCards = p._usedSpecialCards || [];
      p._usedSpecialCards.push(card);
      if (Array.isArray(this._simCardsPlayed)) {
        this._simCardsPlayed.push({ id: card.id, team, round: this.state.round });
      }
      p.spellTrapSlot = null;
      if (this.isAiTeam(team)) {
        this.showTriggeredCardReveal(card, {
          badge: '✨ SPELL CAST',
          team,
          summary: `${p.name} activated ${card.name}!`,
          durationMs: 3600
        });
      }
      this.showTurnSwitchBanner(`✨ ${card.name.toUpperCase()} CAST!`, `${p.name} activated Spell`, team, 1900);
      this.render();
      this.checkAutoEndTurn(team);
      return true;
    }

    executeCommanderEffect(team, targetTeam, targetCard) {
      const p = this.state?.players?.[team];
      if (!p || !p.commanderId) return false;
      const cmd = CardReg.getCommander(p.commanderId);
      const logType = team === 1 ? 'team1' : 'team2';

      if (cmd.id === 'cmd_warden_oakhaven') {
        if (!targetCard) return false;
        targetCard.shield = true;
        window.soundFX?.playArmorHit?.();
        this.log(`🛡️ ${cmd.name} (${cmd.activeTitle}): Granted Shield to ${targetCard.name}!`, logType);
      } else if (cmd.id === 'cmd_alpha_packmaster') {
        const allies = this.getAllBoardCards(team);
        if (allies.length === 0) return false;
        const counts = {};
        allies.forEach(c => { counts[c.role] = (counts[c.role] || 0) + 1; });
        const topRole = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
        allies.filter(c => c.role === topRole).forEach(c => {
          c.armor = (c.armor || 0) + 2;
        });
        window.soundFX?.playHowl?.();
        this.log(`🐺 ${cmd.name} (${cmd.activeTitle}): All ${topRole} allies gained +2 Armor!`, logType);
      } else if (cmd.id === 'cmd_tidecaller_sovereign') {
        if (!targetCard) return false;
        targetCard.frozenTurns = Math.max(targetCard.frozenTurns || 0, 1);
        targetCard.attackedThisTurn = true;
        window.soundFX?.playElementAttack?.('water');
        this.log(`🌊 ${cmd.name} (${cmd.activeTitle}): Froze ${targetCard.name} for 1 turn!`, logType);
      } else if (cmd.id === 'cmd_ironclad_artificer') {
        if (!targetCard) return false;
        targetCard.armor = (targetCard.armor || 0) + 3;
        window.soundFX?.playArmorHit?.();
        this.log(`⚙️ ${cmd.name} (${cmd.activeTitle}): Granted ${targetCard.name} +3 Armor!`, logType);
      }

      p.commanderUsedThisRound = true;
      if (cmd.cooldown === 'match') p.commanderUsedThisMatch = true;
      if (this.isAiTeam(team) && p.commanderCard) {
        this.showTriggeredCardReveal(p.commanderCard, {
          badge: `${cmd.icon || '👑'} COMMANDER ABILITY`,
          team,
          summary: `${cmd.name} activated ${cmd.activeTitle}!`,
          durationMs: 3600
        });
      }
      this.showTurnSwitchBanner(`${cmd.icon} ${cmd.activeTitle.toUpperCase()}!`, cmd.name, team, 1700);
      this.render();
      this.checkAutoEndTurn(team);
      return true;
    }

    checkAndTriggerTrap(defenderTeam, triggerType, ctx = {}) {
      const defPlayer = this.state?.players?.[defenderTeam];
      const slot = defPlayer?.spellTrapSlot;
      if (!defPlayer || !slot || !slot.armed || slot.card?.cardType !== 'trap' || slot.card?.trigger !== triggerType) {
        return ctx;
      }
      const trap = slot.card;
      const logType = defenderTeam === 1 ? 'team1' : 'team2';

      if (trap.id === 'trap_survive_another_day') {
        const tgt = ctx.targetCard;
        const wouldBeLethal = Boolean(
          ctx.targetRow !== 'commander' &&
          tgt &&
          !tgt.shield &&
          !(tgt.armor > 0) &&
          ((tgt.power || 0) - (ctx.damage || 0)) <= 0
        );
        if (!wouldBeLethal) return ctx;

        defPlayer.spellTrapSlot = null;
        trap._playedInMatch = true;
        defPlayer._usedSpecialCards = defPlayer._usedSpecialCards || [];
        defPlayer._usedSpecialCards.push(trap);
        if (Array.isArray(this._simCardsPlayed)) {
          this._simCardsPlayed.push({ id: trap.id, team: defenderTeam, round: this.state.round });
        }

        const rowArr = defPlayer.rows?.[ctx.targetRow] || [];
        const tgtIdx = rowArr.findIndex(c => c.uid === tgt.uid);
        if (tgtIdx !== -1) rowArr.splice(tgtIdx, 1);
        tgt.frozenTurns = 0;
        tgt.attackedThisTurn = false;
        tgt.shield = false;
        tgt.power = (tgt.power || 0) + 2;
        tgt.armor = (tgt.armor || 0) + 2;
        defPlayer.hand.push(tgt);
        ctx.cancelAttack = true;
        window.soundFX?.playElementAttack?.('plant');
        this.log(
          `🌿 TRAP SPRUNG — ${trap.name}! Canceled ${ctx.attacker?.name || 'the enemy'}'s lethal attack and returned ${tgt.name} to ${defPlayer.name}'s hand with +2 Power and +2 Armor!`,
          logType
        );
        this.showTriggeredCardReveal(trap, {
          badge: `${trap.icon || '⚡'} TRAP SPRUNG`,
          team: defenderTeam,
          summary: `Returned ${tgt.name} to hand with +2 Power & +2 Armor!`,
          durationMs: 3900
        });
        this.showTurnSwitchBanner(`${trap.icon} TRAP: ${trap.name.toUpperCase()}!`, `${defPlayer.name}'s Ambush Triggered`, defenderTeam, 2000);
        return ctx;
      }

      defPlayer.spellTrapSlot = null;
      trap._playedInMatch = true;
      defPlayer._usedSpecialCards = defPlayer._usedSpecialCards || [];
      defPlayer._usedSpecialCards.push(trap);
      if (Array.isArray(this._simCardsPlayed)) {
        this._simCardsPlayed.push({ id: trap.id, team: defenderTeam, round: this.state.round });
      }

      let trapSummary = `${defPlayer.name}'s trap triggered!`;
      if (trap.id === 'trap_bombs_away') {
        const enemyTeam = ctx.passedTeam || (defenderTeam === 1 ? 2 : 1);
        const enemyPlayer = this.state.players[enemyTeam];
        const meleeTargets = [...(enemyPlayer?.rows?.melee || [])];
        trapSummary = `Dealt 2 damage to ${meleeTargets.length} enemy Melee unit(s)!`;
        window.soundFX?.playElementAttack?.('fire');
        this.log(
          `💣 TRAP SPRUNG — ${trap.name}! Blasted ${enemyPlayer?.name || 'enemy'}'s Melee row for 2 damage to ${meleeTargets.length} unit(s)!`,
          logType
        );
        meleeTargets.forEach(u => {
          if (!this.isMatchOver) this.damageUnit(u, 2, enemyTeam, 'melee');
        });
      } else if (trap.id === 'trap_mirror_aegis' && ctx.targetCard) {
        ctx.targetCard.shield = true;
        ctx.targetCard.armor = (ctx.targetCard.armor || 0) + 2;
        trapSummary = `${ctx.targetCard.name} gained Shield and +2 Armor!`;
        window.soundFX?.playArmorHit?.();
        this.log(`🪞 TRAP SPRUNG — ${trap.name}! ${ctx.targetCard.name} gained Shield and +2 Armor!`, logType);
      } else if (trap.id === 'trap_bramble_snare' && ctx.attacker) {
        ctx.damage = Math.max(1, Math.floor((ctx.damage || 1) / 2));
        ctx.attacker.frozenTurns = Math.max(ctx.attacker.frozenTurns || 0, 1);
        trapSummary = `Halved damage to ${ctx.damage} and Froze ${ctx.attacker.name}!`;
        window.soundFX?.playElementAttack?.('plant');
        this.log(`🌿 TRAP SPRUNG — ${trap.name}! Halved damage to ${ctx.damage} and Froze ${ctx.attacker.name}!`, logType);
      } else if (trap.id === 'trap_thorns_ambush' && ctx.attacker) {
        if (ctx.targetCard) ctx.targetCard.armor = (ctx.targetCard.armor || 0) + 1;
        const atkRow = (this.state.players[ctx.attackerTeam]?.rows?.melee || []).some(c => c.uid === ctx.attacker.uid) ? 'melee' : 'ranged';
        trapSummary = `Dealt 3 damage to ${ctx.attacker.name} & gave defender +1 Armor!`;
        this.log(`⚡ TRAP SPRUNG — ${trap.name}! Counter-struck ${ctx.attacker.name} for 3 damage before combat!`, logType);
        this.damageUnit(ctx.attacker, 3, ctx.attackerTeam, atkRow);
        const attackerSurvived = (this.state.players[ctx.attackerTeam]?.rows?.[atkRow] || []).some(c => c.uid === ctx.attacker.uid);
        if (!attackerSurvived) ctx.cancelAttack = true;
      } else if (trap.id === 'trap_dampening_rune' && ctx.deployedCard) {
        this.getAllBoardCards(defenderTeam).forEach(c => {
          c.armor = (c.armor || 0) + 1;
        });
        ctx.deployedCard.power = Math.max(1, (ctx.deployedCard.power || 1) - 2);
        trapSummary = `Allies gained +1 Armor & ${ctx.deployedCard.name} lost 2 Power!`;
        window.soundFX?.playArmorHit?.();
        this.log(`🔮 TRAP SPRUNG — ${trap.name}! All ${defPlayer.name} allies gained +1 Armor and ${ctx.deployedCard.name} lost 2 Power!`, logType);
      } else if (trap.id === 'trap_chessmaster' && ctx.placedCard) {
        const enemyTeam = ctx.placedTeam || (defenderTeam === 1 ? 2 : 1);
        const enemyPlayer = this.state.players[enemyTeam];
        if (enemyPlayer?.spellTrapSlot?.card?.uid === ctx.placedCard.uid) {
          enemyPlayer.spellTrapSlot = null;
        }
        ctx.placedCard._playedInMatch = true;
        enemyPlayer._usedSpecialCards = enemyPlayer._usedSpecialCards || [];
        enemyPlayer._usedSpecialCards.push(ctx.placedCard);

        let drawnCard = null;
        if (Array.isArray(defPlayer.deck) && defPlayer.deck.length > 0) {
          const randIdx = Math.floor(Math.random() * defPlayer.deck.length);
          drawnCard = defPlayer.deck.splice(randIdx, 1)[0];
          defPlayer.hand.push(drawnCard);
        }
        window.soundFX?.playCardFlipReveal?.(true);
        const drawNote = drawnCard ? ` and drew ${drawnCard.name} into hand` : ' (deck empty)';
        trapSummary = `Destroyed ${enemyPlayer?.name || 'enemy'}'s ${ctx.placedCard.name}${drawNote}!`;
        this.log(
          `♟️ TRAP SPRUNG — ${trap.name}! Destroyed ${enemyPlayer?.name || 'enemy'}'s ${ctx.placedCard.name}${drawNote}!`,
          logType
        );
      }

      this.showTriggeredCardReveal(trap, {
        badge: `${trap.icon || '⚡'} TRAP SPRUNG`,
        team: defenderTeam,
        summary: trapSummary,
        durationMs: 3900
      });
      this.showTurnSwitchBanner(`${trap.icon} TRAP: ${trap.name.toUpperCase()}!`, `${defPlayer.name}'s Ambush Triggered`, defenderTeam, 2000);
      return ctx;
    }

    // -------------------------------------------------------------------------
    // Scoring Helpers
    // -------------------------------------------------------------------------
    getRowScore(team, rowKey) {
      const cards = this.state.players[team].rows[rowKey];
      return cards.reduce((sum, c) => sum + Math.max(0, c.power), 0);
    }

    getTotalScore(team) {
      const r = this.state.players[team].rows;
      return ['melee', 'ranged'].reduce((sum, k) => sum + this.getRowScore(team, k), 0);
    }

    getAllBoardCards(team) {
      const r = this.state.players[team].rows;
      return [...r.melee, ...r.ranged];
    }

    getBoostableAlliesFor(sourceCard, team) {
      if (!sourceCard?.boostRoleAbility) return [];
      const cfg = sourceCard.boostRoleAbility;
      if (cfg.replacesAttack && sourceCard.attackedThisTurn) return [];
      const targetRole = cfg.role;
      const isShield = cfg.stat === 'shield';
      return this.getAllBoardCards(team).filter(c =>
        c.uid !== sourceCard.uid &&
        (!targetRole || c.role === targetRole) &&
        (!isShield || !c.shield) &&
        (cfg.replacesAttack || !c.mansonBoostedThisTurn)
      );
    }

    hasRowRoleAlly(card, team, role) {
      if (!card || !role || !this.state?.players?.[team]?.rows) return false;
      const rows = this.state.players[team].rows;
      const rowKey = ['melee', 'ranged'].find(rk => rows[rk].some(c => c.uid === card.uid));
      if (!rowKey) return false;
      return rows[rowKey].some(c => c.uid !== card.uid && c.role === role);
    }

    isDoubleHitActive(card, team) {
      const tmpl = GWENT_CARDS[card?.id];
      const role = card?.doubleHitIfRowRole || tmpl?.doubleHitIfRowRole;
      if (role && this.hasRowRoleAlly(card, team, role)) return true;
      const ifOutnumbered = Boolean(card?.doubleHitIfOutnumbered || tmpl?.doubleHitIfOutnumbered);
      if (ifOutnumbered && team != null) {
        const oppTeam = team === 1 ? 2 : 1;
        return this.getAllBoardCards(oppTeam).length > this.getAllBoardCards(team).length;
      }
      return false;
    }

    canAttackKillTarget(attacker, attackerTeam, targetCard) {
      if (!attacker || !targetCard) return false;
      const dmg = Math.max(1, attacker.power);
      const hits = this.isDoubleHitActive(attacker, attackerTeam) ? 2 : 1;
      let deflect = Boolean(targetCard.deflectOnce);
      let shield = Boolean(targetCard.shield);
      let armor = targetCard.armor || 0;
      let power = targetCard.power || 0;
      for (let i = 0; i < hits; i++) {
        if (power <= 0) break;
        if (deflect) { deflect = false; continue; }
        if (shield) { shield = false; continue; }
        if (armor > 0) { armor = Math.max(0, armor - dmg); continue; }
        power = Math.max(0, power - dmg);
      }
      return power <= 0;
    }

    getCardRowKey(team, cardUid) {
      const rows = this.state?.players?.[team]?.rows;
      if (!rows) return null;
      for (const rk of ['melee', 'ranged']) {
        if ((rows[rk] || []).some(c => c.uid === cardUid)) return rk;
      }
      return null;
    }

    isCommanderTargetable(defenderTeam) {
      const p1 = this.state?.players?.[1];
      const p2 = this.state?.players?.[2];
      const defPlayer = this.state?.players?.[defenderTeam];
      if (!defPlayer || !defPlayer.commanderCard || defPlayer.commanderCard.power <= 0) return false;
      if ((p1?.turnsThisRound || 0) < 1 || (p2?.turnsThisRound || 0) < 1) return false;
      return this.getAllBoardCards(defenderTeam).length === 0;
    }

    canCardAttackTargetRow(attackerTeam, attackerUid, targetRow) {
      if (targetRow === 'commander') {
        const oppTeam = attackerTeam === 1 ? 2 : 1;
        return this.isCommanderTargetable(oppTeam);
      }
      const attackerRow = this.getCardRowKey(attackerTeam, attackerUid);
      if (targetRow === 'ranged') {
        const oppTeam = attackerTeam === 1 ? 2 : 1;
        const oppMelee = this.state?.players?.[oppTeam]?.rows?.melee || [];
        const attackerRowList = this.state?.players?.[attackerTeam]?.rows?.[attackerRow] || [];
        const attacker = attackerRowList.find(c => c.uid === attackerUid);
        const meleeRow = this.state?.players?.[attackerTeam]?.rows?.melee || [];
        const hasSeaDragon = attackerRow === 'melee' && meleeRow.some(c => c.id === 'sea_dragon' || c.allowsMeleeWaterTribeToAttackRanged);
        const isTidal = attacker && (attacker.id === 'sea_dragon' || attacker.allowsMeleeWaterTribeToAttackRanged || (hasSeaDragon && attacker.role === 'Water Tribe'));
        if (oppMelee.length > 0 && !isTidal) {
          return false;
        }
      }
      return true;
    }

    getValidAttackTargets(attackerTeam, attackerUid) {
      const oppTeam = attackerTeam === 1 ? 2 : 1;
      const oppPlayer = this.state?.players?.[oppTeam];
      const rows = oppPlayer?.rows;
      if (!rows) return [];
      const targets = [];
      ['melee', 'ranged'].forEach(rk => {
        if (this.canCardAttackTargetRow(attackerTeam, attackerUid, rk)) {
          (rows[rk] || []).forEach(c => {
            if (!(c.unattackableTurns > 0)) {
              targets.push({ card: c, rowKey: rk });
            }
          });
        }
      });
      if (this.isCommanderTargetable(oppTeam) && oppPlayer.commanderCard) {
        targets.push({ card: oppPlayer.commanderCard, rowKey: 'commander' });
      }
      return targets;
    }

    canTeamAttackThisTurn(team) {
      return Boolean(this.state?.players?.[team]);
    }

    canPlaceAnyCard(team) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.pendingOptionalPlay) {
        return false;
      }
      if (team !== this.state.turnTeam) return false;
      const player = this.state.players?.[team];
      if (!player || player.passed || this.state.playedCardThisTurn) {
        return false;
      }
      return (player.hand || []).some(card =>
        card && (card.row === 'agile' || card.row === 'melee' || card.row === 'ranged')
      );
    }

    canPerformAnyAttack(team) {
      if (!this.canTeamAttackThisTurn(team)) return false;
      return this.getAllBoardCards(team).some(c =>
        !c.attackedThisTurn && this.getValidAttackTargets(team, c.uid).length > 0
      );
    }

    canUseAnyAbility(team) {
      if (this.state?.pendingOptionalPlay || this.state?.pendingTargetMode) return true;
      if (this.canDeployCommander(team) || this.canSetAnySpellTrap(team) || this.isArmedSpellReady(team) || this.isCommanderActiveReady(team)) return true;
      return this.getAllBoardCards(team).some(c =>
        this.getBoostableAlliesFor(c, team).length > 0
      );
    }

    hasReadyAttackers(team) {
      return this.canPerformAnyAttack(team) || this.getAllBoardCards(team).some(c =>
        this.getBoostableAlliesFor(c, team).length > 0
      );
    }

    hasAnyAvailableAction(team) {
      return this.canPlaceAnyCard(team) || this.canUseAnyAbility(team) || this.canPerformAnyAttack(team);
    }

    clearAutoEndTimers() {
      if (this.autoEndTimeout) {
        clearTimeout(this.autoEndTimeout);
        this.autoEndTimeout = null;
      }
      if (this.turnBannerTimeout) {
        clearTimeout(this.turnBannerTimeout);
        this.turnBannerTimeout = null;
      }
      if (this.autoRevealTimeout) {
        clearTimeout(this.autoRevealTimeout);
        this.autoRevealTimeout = null;
      }
      if (this.state) this.state.autoEndingTurn = false;
      document.getElementById('gwent-turn-switch-banner')?.classList.add('hidden');
      document.getElementById('gwent-auto-reveal-banner')?.remove();
    }

    showTriggeredCardReveal(card, { badge = 'AUTO EFFECT', team = null, summary = '', durationMs = 3500 } = {}) {
      if (this.headless || !card) return;
      const battlefield = document.getElementById('gwent-battlefield');
      if (!battlefield) return;

      if (this.autoRevealTimeout) {
        clearTimeout(this.autoRevealTimeout);
        this.autoRevealTimeout = null;
      }
      document.getElementById('gwent-auto-reveal-banner')?.remove();

      const def = CardReg.getCard?.(card.id) || CardReg.getCommander?.(card.id) || null;
      const rawCardImg = (card.cardImg && card.cardImg !== 'Cards/Mythos_Card_Back.png')
        ? card.cardImg
        : ((def?.cardImg && def.cardImg !== 'Cards/Mythos_Card_Back.png') ? def.cardImg : null);
      const imgSrc = card.traditionalCardImg || def?.traditionalCardImg || rawCardImg || null;
      const desc = card.abilityDesc || card.passiveDesc || def?.abilityDesc || def?.passiveDesc || '';
      const teamName = team && this.state?.players?.[team]?.name ? ` • ${this.state.players[team].name}` : '';

      const banner = document.createElement('div');
      banner.id = 'gwent-auto-reveal-banner';
      banner.className = `gwent-auto-reveal-banner${team === 1 ? ' team-1' : (team === 2 ? ' team-2' : '')}`;
      banner.title = 'Click to dismiss';

      if (imgSrc) {
        const img = document.createElement('img');
        img.className = 'auto-reveal-card-img';
        img.src = imgSrc;
        img.alt = card.name || 'Card';
        img.draggable = false;
        banner.appendChild(img);
      } else {
        const iconTile = document.createElement('div');
        iconTile.className = 'auto-reveal-card-fallback';
        iconTile.textContent = card.icon || def?.icon || '🔮';
        banner.appendChild(iconTile);
      }

      const body = document.createElement('div');
      body.className = 'auto-reveal-body';

      const badgeEl = document.createElement('div');
      badgeEl.className = 'auto-reveal-badge';
      badgeEl.textContent = `${badge}${teamName}`;
      body.appendChild(badgeEl);

      const nameEl = document.createElement('div');
      nameEl.className = 'auto-reveal-name';
      nameEl.textContent = card.name || def?.name || 'Card';
      body.appendChild(nameEl);

      if (summary) {
        const sumEl = document.createElement('div');
        sumEl.className = 'auto-reveal-summary';
        sumEl.textContent = summary;
        body.appendChild(sumEl);
      }

      if (desc) {
        const descEl = document.createElement('div');
        descEl.className = 'auto-reveal-desc';
        descEl.textContent = desc;
        body.appendChild(descEl);
      }

      banner.appendChild(body);
      const dismiss = () => {
        if (this.autoRevealTimeout) {
          clearTimeout(this.autoRevealTimeout);
          this.autoRevealTimeout = null;
        }
        banner.remove();
      };
      banner.addEventListener('click', dismiss, { once: true });
      battlefield.appendChild(banner);
      this.autoRevealTimeout = setTimeout(dismiss, durationMs);
    }

    showTurnSwitchBanner(reasonText, nextText, nextTeam = null, durationMs = 2600) {
      if (this.headless) return;
      const banner = document.getElementById('gwent-turn-switch-banner');
      const reasonEl = document.getElementById('gwent-turn-switch-banner-reason');
      const nextEl = document.getElementById('gwent-turn-switch-banner-next');
      if (!banner || !reasonEl || !nextEl) return;

      if (this.turnBannerTimeout) {
        clearTimeout(this.turnBannerTimeout);
        this.turnBannerTimeout = null;
      }

      reasonEl.textContent = reasonText || 'NO VALID MOVES LEFT';
      nextEl.textContent = nextText || '';
      banner.classList.remove('hidden', 'to-team1', 'to-team2');
      if (nextTeam === 1) banner.classList.add('to-team1');
      else if (nextTeam === 2) banner.classList.add('to-team2');
      void banner.offsetWidth;

      this.turnBannerTimeout = setTimeout(() => {
        banner.classList.add('hidden');
        this.turnBannerTimeout = null;
      }, durationMs);
    }

    /** Automatically end the active turn when no card placements, abilities, or attacks remain. */
    checkAutoEndTurn(team = this.state?.turnTeam) {
      if (this.autoEndTimeout) return true;
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.pendingOptionalPlay) {
        return false;
      }
      if (team !== this.state.turnTeam) return false;
      if (this.headless) return false;
      if (this.isAiTeam(team)) return false;
      const player = this.state.players?.[team];
      if (!player || player.passed) return false;
      if (this.hasAnyAvailableAction(team)) return false;

      const hasPlaceableHandCard = (player.hand || []).some(
        c => c && (
          c.row === 'agile' || c.row === 'melee' || c.row === 'ranged' ||
          ((c.cardType === 'spell' || c.cardType === 'trap') && !player.spellTrapSlot) ||
          (c.cardType === 'commander' && !player.commanderId)
        )
      );
      let reasonText = 'NO VALID MOVES LEFT';
      if (!this.state.playedCardThisTurn && !hasPlaceableHandCard) {
        reasonText = 'OUT OF CARDS — AUTO-PASSED';
      } else if (this.state.playedCardThisTurn && !this.canTeamAttackThisTurn(team)) {
        reasonText = 'CARD DEPLOYED — ATTACKS UNLOCK NEXT TURN';
      }

      const oppTeam = team === 1 ? 2 : 1;
      const opp = this.state.players?.[oppTeam];
      const playerWillAutoPass = !hasPlaceableHandCard;
      let nextText = '';
      let bannerTeam = null;
      if (opp?.passed && playerWillAutoPass) {
        nextText = '⚖️ Resolving Round...';
      } else if (!opp?.passed && opp) {
        bannerTeam = oppTeam;
        nextText = `${oppTeam === 1 ? '☀️ ' : '🌙 '}${opp.name}'s Turn`;
      } else {
        bannerTeam = team;
        nextText = `${team === 1 ? '☀️ ' : '🌙 '}${player.name}'s Next Turn`;
      }

      this.state.autoEndingTurn = true;
      window.soundFX?.playMove?.();
      this.showTurnSwitchBanner(reasonText, nextText, bannerTeam, 2600);
      this.render();
      this.log(`⏭️ ${player.name}: ${reasonText} — switching turn.`, team === 1 ? 'team1' : 'team2');

      this.autoEndTimeout = setTimeout(() => {
        this.autoEndTimeout = null;
        if (!this.state || this.isMatchOver || this.state.turnTeam !== team) return;
        this.state.autoEndingTurn = false;
        this.advanceTurn();
      }, 950);
      return true;
    }

    resetTurnAttackFlags(team) {
      if (!this.state) return;
      this.state.playedCardThisTurn = false;
      this.state.setSpellTrapThisTurn = false;
      this.state.pendingTargetMode = null;
      const p = this.state.players?.[team];
      if (p) {
        if (p.meleeIceStormTurns > 0) {
          p.meleeIceStormActiveThisTurn = true;
          p.meleeIceStormTurns -= 1;
          this.log(`❄️ Ice Storm immobilizes ${p.name}'s Melee row! No Melee unit can attack this turn.`, team === 1 ? 'team1' : 'team2');
        } else {
          p.meleeIceStormActiveThisTurn = false;
        }
        if (p.rangedSmokeScreenTurns > 0) {
          p.rangedSmokeScreenActiveThisTurn = true;
          p.rangedSmokeScreenTurns -= 1;
          this.log(`🌫️ Smoke Screen blankets ${p.name}'s Ranged row! No Ranged unit can attack this turn.`, team === 1 ? 'team1' : 'team2');
        } else {
          p.rangedSmokeScreenActiveThisTurn = false;
        }
      }
      const meleeFrozen = Boolean(p?.meleeIceStormActiveThisTurn);
      const rangedSmoked = Boolean(p?.rangedSmokeScreenActiveThisTurn);
      if (p?.rows) {
        const logType = team === 1 ? 'team1' : 'team2';
        ['melee', 'ranged'].forEach(rk => {
          if (this.isMatchOver) return;
          const rowArr = [...(p.rows[rk] || [])];
          const burningIndices = [];
          for (let i = 0; i < rowArr.length; i++) {
            if (rowArr[i]?.wildfireBurn) burningIndices.push(i);
          }
          if (burningIndices.length === 0) return;

          const toDamage = new Set();
          const spreadNames = [];
          burningIndices.forEach(i => {
            const center = rowArr[i];
            if (center) toDamage.add(center);
            [rowArr[i - 1], rowArr[i + 1]].forEach(n => {
              if (!n) return;
              if (!n.wildfireBurn) {
                n.wildfireBurn = true;
                spreadNames.push(n.name);
              }
              toDamage.add(n);
            });
          });

          window.soundFX?.playElementAttack?.('fire');
          const spreadNote = spreadNames.length > 0 ? ` and spread to ${spreadNames.join(', ')}` : '';
          this.log(`🔥 Wildfire burns ${toDamage.size} unit(s) in ${p.name}'s ${ROW_LABELS[rk]} for 1 damage${spreadNote}!`, logType);
          for (const unit of toDamage) {
            if (this.isMatchOver) break;
            this.damageUnit(unit, 1, team, rk);
          }
        });
        if (!this.isMatchOver) {
          let anyHealed = false;
          const battlefield = typeof document !== 'undefined' ? document.getElementById('gwent-battlefield') : null;
          ['melee', 'ranged'].forEach(rk => {
            const rowArr = p.rows[rk] || [];
            for (let i = 0; i < rowArr.length; i++) {
              const healer = rowArr[i];
              const healAmt = healer?.startOfTurnAdjacentHeal || 0;
              if (!healAmt) continue;
              const healedNotes = [];
              [rowArr[i - 1], rowArr[i + 1]].forEach(neighbor => {
                if (!neighbor) return;
                const healed = healAmt;
                neighbor.power = (neighbor.power || 0) + healed;
                anyHealed = true;
                healedNotes.push(`${neighbor.name} (+${healed})`);
                const nEl = battlefield?.querySelector(`.gwent-card[data-uid="${neighbor.uid}"]`);
                if (battlefield && nEl) {
                  const bfRect = battlefield.getBoundingClientRect();
                  const nRect = nEl.getBoundingClientRect();
                  const pop = document.createElement('div');
                  pop.className = 'gwent-dmg-pop boost-pop';
                  pop.textContent = `+${healed} ❤️`;
                  pop.style.left = `${(nRect.left + nRect.width / 2) - bfRect.left}px`;
                  pop.style.top = `${(nRect.top + nRect.height / 2) - bfRect.top}px`;
                  battlefield.appendChild(pop);
                  setTimeout(() => pop.remove(), 680);
                }
              });
              if (healedNotes.length > 0) {
                this.log(`✨ ${healer.name}'s Acolyte's Mend healed ${healedNotes.join(' & ')}!`, logType);
              }
            }
          });
          if (anyHealed) {
            window.soundFX?.playHeal?.();
          }
        }
      }
      ['melee', 'ranged'].forEach(rk => {
        (p?.rows?.[rk] || []).forEach(c => {
          const iceLocked = rk === 'melee' && meleeFrozen;
          const smokeLocked = rk === 'ranged' && rangedSmoked;
          c.isSmokedThisTurn = smokeLocked;
          if (c.frozenTurns > 0) {
            c.frozenTurns -= 1;
            c.isFrozenThisTurn = true;
            c.attackedThisTurn = true;
            this.log(`❄️ ${c.name} is frozen and cannot attack this turn!`, team === 1 ? 'team1' : 'team2');
          } else if (iceLocked) {
            c.isFrozenThisTurn = true;
            c.attackedThisTurn = true;
          } else if (smokeLocked) {
            c.isFrozenThisTurn = false;
            c.attackedThisTurn = true;
          } else {
            c.isFrozenThisTurn = false;
            c.attackedThisTurn = false;
          }
          c.mansonBoostedThisTurn = false;
        });
      });
    }

    // -------------------------------------------------------------------------
    // Playing Cards & Resolving Mythos Abilities
    // -------------------------------------------------------------------------
    selectHandCard(uid) {
      if (this.isMatchOver || !this.state) return;
      if (this.state.mulliganActive) {
        this.mulliganCard(uid);
        return;
      }

      const activeTeam = this.state.turnTeam;
      if (this.gameMode === 'ai' && activeTeam !== 1) return;

      const player = this.state.players[activeTeam];
      const card = player.hand.find(c => c.uid === uid);
      if (!card) return;

      this.state.inspectedCard = card;
      window.soundFX?.playClick?.();

      const isCommander = card.cardType === 'commander';
      if (isCommander) {
        if (player.passed || player.commanderId) {
          this.state.selectedHandUid = null;
          this.showAbilityPopup(card);
          this.render();
          return;
        }
        if (this.state.selectedHandUid === uid) {
          this.deployCommanderCard(activeTeam, uid);
          return;
        }
        this.state.selectedAttackerUid = null;
        this.state.pendingTargetMode = null;
        this.state.selectedHandUid = uid;
        this.showAbilityPopup(card);
        this.render();
        return;
      }

      const isSpellOrTrap = card.cardType === 'spell' || card.cardType === 'trap';
      if (isSpellOrTrap) {
        if (player.passed || this.state.setSpellTrapThisTurn || player.spellTrapSlot) {
          this.state.selectedHandUid = null;
          this.showAbilityPopup(card);
          this.render();
          return;
        }
        if (this.state.selectedHandUid === uid) {
          this.setSpellTrapCard(activeTeam, uid);
          return;
        }
        this.state.selectedAttackerUid = null;
        this.state.pendingTargetMode = null;
        this.state.selectedHandUid = uid;
        this.showAbilityPopup(card);
        this.render();
        return;
      }

      if (player.passed || this.state.playedCardThisTurn) {
        this.state.selectedHandUid = null;
        this.showAbilityPopup(card);
        this.render();
        return;
      }

      this.state.selectedAttackerUid = null;
      this.state.pendingTargetMode = null;
      this.state.selectedHandUid = uid;
      this.showAbilityPopup(card);
      this.render();
    }

    showAbilityPopup(card) {
      const popup = document.getElementById('gwent-ability-popup');
      if (!popup || !card) return;
      const nameEl = document.getElementById('ap-name');
      const roleEl = document.getElementById('ap-role');
      const rowEl = document.getElementById('ap-row');
      const pwrEl = document.getElementById('ap-power');
      const bodyEl = document.getElementById('ap-ability');

      if (nameEl) nameEl.textContent = card.name;
      if (roleEl) roleEl.textContent = card.role || 'Unit';
      if (rowEl) rowEl.textContent = `${ROW_ICONS[card.row]} ${ROW_LABELS[card.row]}`;
      if (pwrEl) pwrEl.textContent = `Base Power: ${card.power}${card.armor > 0 ? ` • 🛡️${card.armor}` : ''}`;
      if (bodyEl) {
        const passiveHtml = card.passiveDesc
          ? `<br><span style="color:#94a3b8;"><b>${card.passiveTitle}:</b> ${card.passiveDesc}</span>`
          : '';
        bodyEl.innerHTML = `<b>${card.abilityTitle}:</b> ${card.abilityDesc}${passiveHtml}`;
      }
      popup.classList.remove('hidden');
    }

    hideAbilityPopup() {
      document.getElementById('gwent-ability-popup')?.classList.add('hidden');
    }

    handleBoardCardClick(ownerTeam, card, rowKey, clickEvent = null) {
      if (!this.state) return;
      this.state.inspectedCard = card;
      this.renderInspector(card);

      if (this.isMatchOver || this.state.mulliganActive) return;
      const activeTeam = this.state.turnTeam;
      if (this.gameMode === 'ai' && activeTeam !== 1) return;
      if (this.state.players[activeTeam].passed) return;

      if (this.state.pendingTargetMode) {
        if (this.resolvePendingTarget(ownerTeam, card)) return;
      }

      // If a hand card is selected for deployment, clicking left/right side of a board card in a valid row places it on that side
      if (ownerTeam === activeTeam && this.state.selectedHandUid && !this.state.playedCardThisTurn) {
        const selectedHandCard = this.state.players[activeTeam].hand.find(c => c.uid === this.state.selectedHandUid);
        if (selectedHandCard && (selectedHandCard.row === 'agile' || selectedHandCard.row === rowKey)) {
          const rect = clickEvent?.currentTarget?.getBoundingClientRect?.();
          const rowCards = this.state.players[activeTeam].rows[rowKey] || [];
          const cardIdx = rowCards.findIndex(c => c.uid === card.uid);
          if (cardIdx !== -1) {
            const placeLeft = rect ? (clickEvent.clientX - rect.left) < (rect.width / 2) : false;
            this.playCardToRow(activeTeam, this.state.selectedHandUid, rowKey, placeLeft ? cardIdx : cardIdx + 1);
            return;
          }
        }
      }

      const oppTeam = activeTeam === 1 ? 2 : 1;

      if (ownerTeam === activeTeam) {
        const selectedCard = this.state.selectedAttackerUid
          ? this.getAllBoardCards(activeTeam).find(c => c.uid === this.state.selectedAttackerUid)
          : null;

        if (selectedCard && selectedCard.uid !== card.uid && selectedCard.boostRoleAbility) {
          const boostable = this.getBoostableAlliesFor(selectedCard, activeTeam);
          if (boostable.some(c => c.uid === card.uid)) {
            this.executeAllyBoost(activeTeam, selectedCard, card);
            return;
          }
        }

        if (this.state.selectedAttackerUid === card.uid) {
          this.state.selectedAttackerUid = null;
          window.soundFX?.playClick?.();
          this.render();
          return;
        }

        const hasAnyOpp = this.getAllBoardCards(oppTeam).length > 0;
        const validTargets = this.getValidAttackTargets(activeTeam, card.uid);
        const canAttack = this.canTeamAttackThisTurn(activeTeam) && !card.attackedThisTurn && validTargets.length > 0;
        const canBoost = this.getBoostableAlliesFor(card, activeTeam).length > 0;
        if (!canAttack && !canBoost) {
          if (!this.canTeamAttackThisTurn(activeTeam)) {
            this.log(`⏳ Neither player can attack on their first turn of Round ${this.state.round}.`, activeTeam === 1 ? 'team1' : 'team2');
          } else if (rowKey === 'melee' && this.state.players[activeTeam]?.meleeIceStormActiveThisTurn) {
            this.log(`❄️ ${card.name} is immobilized by Ice Storm and cannot attack this turn!`, activeTeam === 1 ? 'team1' : 'team2');
          } else if (rowKey === 'ranged' && this.state.players[activeTeam]?.rangedSmokeScreenActiveThisTurn) {
            this.log(`🌫️ ${card.name} is obscured by Smoke Screen and cannot attack this turn!`, activeTeam === 1 ? 'team1' : 'team2');
          } else if (card.attackedThisTurn) {
            this.log(`⏳ ${card.name} has already attacked this turn.`, activeTeam === 1 ? 'team1' : 'team2');
          } else if (hasAnyOpp) {
            this.log(`🛡️ ${card.name} has no valid targets — opposing cards are protected or untargetable.`, activeTeam === 1 ? 'team1' : 'team2');
          } else {
            this.log(`⚔️ No opposing cards on the board to attack.`, 'system');
          }
          return;
        }
        this.state.selectedHandUid = null;
        this.state.selectedAttackerUid = card.uid;
        window.soundFX?.playClick?.();
        this.render();
      } else if (this.state.selectedAttackerUid) {
        const attacker = this.getAllBoardCards(activeTeam).find(c => c.uid === this.state.selectedAttackerUid);
        if (attacker && attacker.attackedThisTurn) {
          this.log(`⏳ ${attacker.name} has already attacked this turn. Click a glowing Wolf Pack ally to boost or click ${attacker.name} to cancel.`, activeTeam === 1 ? 'team1' : 'team2');
          return;
        }
        if (attacker && !this.canCardAttackTargetRow(activeTeam, attacker.uid, rowKey)) {
          this.log(`🛡️ Opponent's Melee row protects their Ranged row — clear Melee first!`, activeTeam === 1 ? 'team1' : 'team2');
          return;
        }
        this.executeBoardAttack(activeTeam, this.state.selectedAttackerUid, ownerTeam, card, rowKey);
      }
    }

    executeAllyBoost(team, sourceCard, targetCard) {
      const cfg = sourceCard.boostRoleAbility || {};
      const amt = cfg.amount || 1;
      const isArmor = cfg.stat === 'armor';
      const isShield = cfg.stat === 'shield';
      if (isShield) {
        targetCard.shield = true;
      } else if (isArmor) {
        targetCard.armor = (targetCard.armor || 0) + amt;
      } else {
        targetCard.power += amt;
      }
      if (cfg.replacesAttack) {
        sourceCard.attackedThisTurn = true;
      } else {
        targetCard.mansonBoostedThisTurn = true;
      }

      const icon = cfg.icon || (isShield ? '🔰' : (isArmor ? '🛡️' : '🐺'));
      const battlefield = document.getElementById('gwent-battlefield');
      const tgtEl = battlefield?.querySelector(`.gwent-card[data-uid="${targetCard.uid}"], .gwent-cmd-slot[data-uid="${targetCard.uid}"]`);
      if (battlefield && tgtEl) {
        const bfRect = battlefield.getBoundingClientRect();
        const tRect = tgtEl.getBoundingClientRect();
        const pop = document.createElement('div');
        pop.className = 'gwent-dmg-pop boost-pop';
        pop.textContent = isShield ? `${icon} SHIELD` : `+${amt} ${icon}`;
        pop.style.left = `${(tRect.left + tRect.width / 2) - bfRect.left}px`;
        pop.style.top = `${(tRect.top + tRect.height / 2) - bfRect.top}px`;
        battlefield.appendChild(pop);
        setTimeout(() => pop.remove(), 680);
      }

      if (isShield) {
        window.soundFX?.playArmorHit?.();
        window.soundFX?.playHeal?.();
        this.log(
          `${icon} ${sourceCard.name} granted ${targetCard.name} a Shield${cfg.replacesAttack ? ' (in place of attacking)' : ''}!`,
          team === 1 ? 'team1' : 'team2'
        );
      } else if (isArmor) {
        window.soundFX?.playRock?.();
        this.log(
          `${icon} ${sourceCard.name} granted ${targetCard.name} +${amt} Armor${cfg.replacesAttack ? ' (in place of attacking)' : ''}!`,
          team === 1 ? 'team1' : 'team2'
        );
      } else {
        window.soundFX?.playHowl?.();
        window.soundFX?.playHeal?.();
        this.log(`🐺 ${sourceCard.name} raised ${targetCard.name}'s Power by +${amt}!`, team === 1 ? 'team1' : 'team2');
      }

      const noAttacksLeftForSource = sourceCard.attackedThisTurn || this.getValidAttackTargets(team, sourceCard.uid).length === 0;
      if (noAttacksLeftForSource && this.getBoostableAlliesFor(sourceCard, team).length === 0) {
        this.state.selectedAttackerUid = null;
      }

      this.render();
      this.checkAutoEndTurn(team);
    }

    executeBoardAttack(attackerTeam, attackerUid, targetTeam, targetCard, targetRow) {
      if (!this.canTeamAttackThisTurn(attackerTeam)) return;
      if (!this.canCardAttackTargetRow(attackerTeam, attackerUid, targetRow)) return;
      const attacker = this.getAllBoardCards(attackerTeam).find(c => c.uid === attackerUid);
      if (!attacker || attacker.attackedThisTurn) return;
      if (targetCard?.unattackableTurns > 0) return;

      let dmg = Math.max(1, attacker.power);
      attacker.attackedThisTurn = true;
      this.state.selectedAttackerUid = null;

      // Trigger opponent's armed Trap (on_enemy_attack) before damage lands
      const trapCtx = this.checkAndTriggerTrap(targetTeam, 'on_enemy_attack', {
        attacker,
        attackerTeam,
        targetCard,
        targetRow,
        damage: dmg,
        cancelAttack: false
      });
      dmg = trapCtx.damage;
      if (trapCtx.cancelAttack) {
        this.render();
        this.checkAutoEndTurn(attackerTeam);
        return;
      }

      // Capture positions before damageUnit/render in case Twin Tide triggers a second visual strike
      const srcMetrics = this.getBattlefieldCardMetrics(attacker.uid);
      const tgtMetrics = this.getBattlefieldCardMetrics(targetCard.uid);

      // Trigger line animation & class/element-matched attack sound before re-rendering
      this.playAttackLineAnimation(attacker.uid, targetCard.uid, dmg, attacker.element);
      window.soundFX?.playElementAttack?.(attacker.element);

      const logType = attackerTeam === 1 ? 'team1' : 'team2';
      const hitTwice = this.isDoubleHitActive(attacker, attackerTeam);
      this.log(`⚔️ ${attacker.name} attacked ${targetCard.name} for ${dmg} damage!`, logType);
      this.damageUnit(targetCard, dmg, targetTeam, targetRow);
      if (this.isMatchOver) {
        this.render();
        return;
      }

      let targetDestroyed = targetRow === 'commander'
        ? (targetCard.power <= 0)
        : !this.state.players[targetTeam]?.rows?.[targetRow]?.some(c => c.uid === targetCard.uid);
      if (hitTwice && !targetDestroyed) {
        const isOutnumberedHit = Boolean(attacker?.doubleHitIfOutnumbered || GWENT_CARDS[attacker?.id]?.doubleHitIfOutnumbered);
        const doubleHitIcon = isOutnumberedHit ? '🪓' : '🔱';
        const doubleHitColor = isOutnumberedHit ? '#ef4444' : '#38bdf8';
        const doubleHitName = isOutnumberedHit ? (attacker.abilityTitle || 'Berzerker Fury') : 'Twin Tide';
        this.log(`${doubleHitIcon} ${attacker.name}'s ${doubleHitName} strikes ${targetCard.name} a second time for ${dmg} damage!`, logType);
        this.damageUnit(targetCard, dmg, targetTeam, targetRow);
        if (this.isMatchOver) {
          this.render();
          return;
        }
        targetDestroyed = targetRow === 'commander'
          ? (targetCard.power <= 0)
          : !this.state.players[targetTeam]?.rows?.[targetRow]?.some(c => c.uid === targetCard.uid);

        if (srcMetrics && tgtMetrics) {
          setTimeout(() => {
            if (!srcMetrics.battlefield.isConnected) return;
            this.spawnAttackBeam(srcMetrics.battlefield, srcMetrics.x, srcMetrics.y, tgtMetrics.x, tgtMetrics.y, attacker.element || 'water', 950, doubleHitColor);
            this.spawnAttackRing(srcMetrics.battlefield, tgtMetrics, 'gwent-attack-target-ring', doubleHitColor, 950);
            const pop = document.createElement('div');
            pop.className = 'gwent-dmg-pop twin-tide-pop';
            pop.textContent = `${doubleHitIcon} -${dmg}`;
            pop.style.left = `${tgtMetrics.x}px`;
            pop.style.top = `${tgtMetrics.y - 26}px`;
            srcMetrics.battlefield.appendChild(pop);
            setTimeout(() => pop.remove(), 950);
            window.soundFX?.playElementAttack?.(attacker.element);
          }, 260);
        }
      }
      if (targetDestroyed && attacker.onKillPowerGain > 0 && (attacker.killBonusPower || 0) < (attacker.onKillMaxBonus || 0)) {
        const remainingCap = (attacker.onKillMaxBonus || 0) - (attacker.killBonusPower || 0);
        const gain = Math.min(attacker.onKillPowerGain, remainingCap);
        if (gain > 0) {
          attacker.killBonusPower = (attacker.killBonusPower || 0) + gain;
          attacker.power += gain;
          window.soundFX?.playHeal?.();
          this.log(`😈 ${attacker.name} destroyed ${targetCard.name} and gained +${gain} Power (${attacker.killBonusPower}/${attacker.onKillMaxBonus} bonus)!`, logType);
        }
      }

      if (attacker.lifestealHeal && attacker.power < attacker.basePower) {
        const rawHeal = Math.max(1, Math.floor(dmg / 2));
        const healed = Math.min(attacker.basePower - attacker.power, rawHeal);
        if (healed > 0) {
          attacker.power += healed;
          const battlefield = document.getElementById('gwent-battlefield');
          const atkEl = battlefield?.querySelector(`.gwent-card[data-uid="${attacker.uid}"]`);
          if (battlefield && atkEl) {
            const bfRect = battlefield.getBoundingClientRect();
            const aRect = atkEl.getBoundingClientRect();
            const pop = document.createElement('div');
            pop.className = 'gwent-dmg-pop boost-pop';
            pop.textContent = `+${healed} ❤️`;
            pop.style.left = `${(aRect.left + aRect.width / 2) - bfRect.left}px`;
            pop.style.top = `${(aRect.top + aRect.height / 2) - bfRect.top}px`;
            battlefield.appendChild(pop);
            setTimeout(() => pop.remove(), 680);
          }
          window.soundFX?.playHeal?.();
          this.log(`🩸 ${attacker.name} drained ${healed} HP to heal itself!`, logType);
        }
      }

      this.render();
      this.checkAutoEndTurn(attackerTeam);
    }

    getBattlefieldCardMetrics(uid) {
      const battlefield = document.getElementById('gwent-battlefield');
      const cardEl = battlefield?.querySelector(`.gwent-card[data-uid="${uid}"], .gwent-cmd-slot[data-uid="${uid}"]`);
      if (!battlefield || !cardEl) return null;
      const bfRect = battlefield.getBoundingClientRect();
      const rect = cardEl.getBoundingClientRect();
      return {
        battlefield,
        x: (rect.left + rect.width / 2) - bfRect.left,
        y: (rect.top + rect.height / 2) - bfRect.top,
        width: rect.width,
        height: rect.height
      };
    }

    getElementBeamColor(element = 'fire') {
      const colors = {
        fire: '#fb923c',
        earth: '#eab308',
        plant: '#4ade80',
        poison: '#c084fc',
        air: '#bae6fd',
        water: '#06b6d4',
        metal: '#cbd5e1'
      };
      return colors[element] || '#f87171';
    }

    spawnAttackBeam(battlefield, x1, y1, x2, y2, element = 'fire', durationMs = 1150, colorOverride = null) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.max(10, Math.hypot(dx, dy));
      const pullback = Math.min(12, dist * 0.2);
      const endX = x2 - (dx / dist) * pullback;
      const endY = y2 - (dy / dist) * pullback;
      const len = Math.max(10, Math.hypot(endX - x1, endY - y1));
      const strokeColor = colorOverride || this.getElementBeamColor(element);
      const markerId = `gwent-beam-arrow-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'gwent-attack-svg');

      const defs = document.createElementNS(svgNS, 'defs');
      const marker = document.createElementNS(svgNS, 'marker');
      marker.setAttribute('id', markerId);
      marker.setAttribute('markerWidth', '7');
      marker.setAttribute('markerHeight', '7');
      marker.setAttribute('refX', '5');
      marker.setAttribute('refY', '3');
      marker.setAttribute('orient', 'auto');
      marker.setAttribute('markerUnits', 'strokeWidth');
      const arrowPath = document.createElementNS(svgNS, 'path');
      arrowPath.setAttribute('d', 'M 0 0.5 L 6 3 L 0 5.5 z');
      arrowPath.setAttribute('fill', strokeColor);
      marker.appendChild(arrowPath);
      defs.appendChild(marker);
      svg.appendChild(defs);

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', endX);
      line.setAttribute('y2', endY);
      line.setAttribute('class', 'gwent-attack-beam');
      line.setAttribute('marker-end', `url(#${markerId})`);
      line.style.color = strokeColor;
      line.style.stroke = strokeColor;
      line.style.strokeDasharray = `${len}`;
      line.style.setProperty('--beam-len', `${len}`);

      svg.appendChild(line);
      battlefield.appendChild(svg);
      setTimeout(() => svg.remove(), durationMs);
    }

    spawnAttackRing(battlefield, metrics, className, color, durationMs = 1150) {
      if (!battlefield || !metrics) return;
      const ring = document.createElement('div');
      ring.className = className;
      ring.style.color = color;
      ring.style.left = `${metrics.x}px`;
      ring.style.top = `${metrics.y}px`;
      ring.style.width = `${metrics.width + 10}px`;
      ring.style.height = `${metrics.height + 10}px`;
      battlefield.appendChild(ring);
      setTimeout(() => ring.remove(), durationMs);
    }

    clearAttackTargetPreviewLine() {
      document.getElementById('gwent-target-preview-svg')?.remove();
      document.querySelectorAll('.gwent-card.adjacent-splash-preview').forEach(el => {
        el.classList.remove('adjacent-splash-preview');
      });
    }

    renderAttackTargetPreviewLine() {
      this.clearAttackTargetPreviewLine();
      if (!this.state || this.isMatchOver || this.state.mulliganActive) return;

      const pm = this.state.pendingTargetMode;
      const activeTeam = pm?.kind === 'adjacent_attack' ? pm.team : this.state.turnTeam;
      let originCard = null;
      let isAdjacentAttack = false;
      let validEnemyTargets = [];
      let allyTarget = null;

      if (pm?.kind === 'adjacent_attack' && pm.sourceCard) {
        originCard = pm.sourceCard;
        isAdjacentAttack = true;
        validEnemyTargets = pm.candidates || [];
      } else if (this.state.selectedAttackerUid) {
        originCard = this.getAllBoardCards(activeTeam).find(c => c.uid === this.state.selectedAttackerUid) || null;
        if (!originCard) return;
        isAdjacentAttack = Boolean(originCard.adjacentAttack || originCard.splashAdjacent);
        if (!originCard.attackedThisTurn && this.canTeamAttackThisTurn(activeTeam)) {
          validEnemyTargets = this.getValidAttackTargets(activeTeam, originCard.uid) || [];
        }
        const boostableAllies = this.getBoostableAlliesFor(originCard, activeTeam);
        allyTarget = boostableAllies.length > 0
          ? boostableAllies[Math.floor((boostableAllies.length - 1) / 2)]
          : null;
      } else {
        return;
      }

      if (!originCard) return;

      let centerEnemyEntry = null;
      if (validEnemyTargets.length > 0) {
        if (this._hoveredEnemyTargetUid) {
          centerEnemyEntry = validEnemyTargets.find(t => t?.card?.uid === this._hoveredEnemyTargetUid) || null;
        }
        if (!centerEnemyEntry) {
          const meleeTargets = validEnemyTargets.filter(t => t.rowKey === 'melee');
          const pool = meleeTargets.length > 0 ? meleeTargets : validEnemyTargets;
          centerEnemyEntry = pool[Math.floor((pool.length - 1) / 2)] || null;
        }
      }

      let enemyCards = [];
      if (centerEnemyEntry?.card) {
        if (isAdjacentAttack && (centerEnemyEntry.rowKey === 'melee' || centerEnemyEntry.rowKey === 'ranged')) {
          const oppTeam = activeTeam === 1 ? 2 : 1;
          const rowArr = this.state.players?.[oppTeam]?.rows?.[centerEnemyEntry.rowKey] || [];
          const idx = rowArr.indexOf(centerEnemyEntry.card);
          enemyCards = idx !== -1
            ? [rowArr[idx - 1], rowArr[idx], rowArr[idx + 1]].filter(Boolean)
            : [centerEnemyEntry.card];
        } else {
          enemyCards = [centerEnemyEntry.card];
        }
      }

      if (enemyCards.length === 0 && !allyTarget) return;

      const from = this.getBattlefieldCardMetrics(originCard.uid);
      if (!from) return;

      const enemyMetrics = enemyCards
        .map(c => ({ card: c, metrics: this.getBattlefieldCardMetrics(c.uid) }))
        .filter(item => Boolean(item.metrics));
      const allyTo = allyTarget ? this.getBattlefieldCardMetrics(allyTarget.uid) : null;
      if (enemyMetrics.length === 0 && !allyTo) return;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('id', 'gwent-target-preview-svg');
      svg.setAttribute('class', 'gwent-attack-svg gwent-target-preview-svg');

      const defs = document.createElementNS(svgNS, 'defs');
      const createArrowMarker = (id, fill) => {
        const marker = document.createElementNS(svgNS, 'marker');
        marker.setAttribute('id', id);
        marker.setAttribute('markerWidth', '10');
        marker.setAttribute('markerHeight', '10');
        marker.setAttribute('refX', '7');
        marker.setAttribute('refY', '3.5');
        marker.setAttribute('orient', 'auto');
        marker.setAttribute('markerUnits', 'strokeWidth');
        const arrowPath = document.createElementNS(svgNS, 'path');
        arrowPath.setAttribute('d', 'M 0 0.5 L 8 3.5 L 0 6.5 z');
        arrowPath.setAttribute('fill', fill);
        marker.appendChild(arrowPath);
        return marker;
      };
      defs.appendChild(createArrowMarker('gwent-attack-arrow-red', '#ef4444'));
      defs.appendChild(createArrowMarker('gwent-ally-arrow-green', '#22c55e'));
      svg.appendChild(defs);

      const appendTargetLine = (to, isAlly) => {
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) return false;

        const pullback = Math.min(16, dist * 0.25);
        const endX = to.x - (dx / dist) * pullback;
        const endY = to.y - (dy / dist) * pullback;
        const variantClass = isAlly ? ' ally-target' : '';

        const glowLine = document.createElementNS(svgNS, 'line');
        glowLine.setAttribute('x1', from.x);
        glowLine.setAttribute('y1', from.y);
        glowLine.setAttribute('x2', endX);
        glowLine.setAttribute('y2', endY);
        glowLine.setAttribute('class', `gwent-target-line-glow${variantClass}`);
        svg.appendChild(glowLine);

        const coreLine = document.createElementNS(svgNS, 'line');
        coreLine.setAttribute('x1', from.x);
        coreLine.setAttribute('y1', from.y);
        coreLine.setAttribute('x2', endX);
        coreLine.setAttribute('y2', endY);
        coreLine.setAttribute('class', `gwent-target-line-core${variantClass}`);
        coreLine.setAttribute('marker-end', `url(#${isAlly ? 'gwent-ally-arrow-green' : 'gwent-attack-arrow-red'})`);
        svg.appendChild(coreLine);

        const reticle = document.createElementNS(svgNS, 'circle');
        reticle.setAttribute('cx', to.x);
        reticle.setAttribute('cy', to.y);
        reticle.setAttribute('r', '13');
        reticle.setAttribute('class', `gwent-target-reticle${variantClass}`);
        svg.appendChild(reticle);

        return true;
      };

      let drewEnemy = false;
      enemyMetrics.forEach(({ card, metrics }) => {
        if (appendTargetLine(metrics, false)) {
          drewEnemy = true;
          if (isAdjacentAttack && enemyMetrics.length > 1) {
            from.battlefield.querySelector(`.gwent-card[data-uid="${card.uid}"]`)?.classList.add('adjacent-splash-preview');
          }
        }
      });
      const drewAlly = allyTo ? appendTargetLine(allyTo, true) : false;
      if (!drewEnemy && !drewAlly) return;

      if (drewEnemy && drewAlly) {
        const allyDot = document.createElementNS(svgNS, 'circle');
        allyDot.setAttribute('cx', from.x);
        allyDot.setAttribute('cy', from.y);
        allyDot.setAttribute('r', '7.5');
        allyDot.setAttribute('class', 'gwent-target-dot ally-target');
        svg.appendChild(allyDot);

        const enemyDot = document.createElementNS(svgNS, 'circle');
        enemyDot.setAttribute('cx', from.x);
        enemyDot.setAttribute('cy', from.y);
        enemyDot.setAttribute('r', '5');
        enemyDot.setAttribute('class', 'gwent-target-dot');
        svg.appendChild(enemyDot);
      } else {
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('cx', from.x);
        dot.setAttribute('cy', from.y);
        dot.setAttribute('r', '5.5');
        dot.setAttribute('class', drewAlly ? 'gwent-target-dot ally-target' : 'gwent-target-dot');
        svg.appendChild(dot);
      }

      from.battlefield.appendChild(svg);
    }

    playAttackLineAnimation(attackerUid, targetUid, dmg, element = 'fire') {
      const src = this.getBattlefieldCardMetrics(attackerUid);
      const tgt = this.getBattlefieldCardMetrics(targetUid);
      if (!src || !tgt) return;

      const durationMs = 1150;
      const color = '#ef4444';
      this.spawnAttackRing(src.battlefield, src, 'gwent-attack-source-ring', color, durationMs);
      this.spawnAttackRing(src.battlefield, tgt, 'gwent-attack-target-ring', color, durationMs);
      this.spawnAttackBeam(src.battlefield, src.x, src.y, tgt.x, tgt.y, element, durationMs, color);

      const dmgPop = document.createElement('div');
      dmgPop.className = 'gwent-dmg-pop';
      dmgPop.textContent = `-${dmg}`;
      dmgPop.style.left = `${tgt.x}px`;
      dmgPop.style.top = `${tgt.y}px`;
      src.battlefield.appendChild(dmgPop);

      setTimeout(() => {
        dmgPop.remove();
      }, durationMs);
    }

    playAbilitySourceFlare(sourceMetrics, label = '🔥 Ember Volley', durationMs = 820) {
      if (this.headless || !sourceMetrics?.battlefield) return;
      const { battlefield, x, y, width, height } = sourceMetrics;

      const halo = document.createElement('div');
      halo.className = 'gwent-ability-source-halo';
      halo.style.left = `${x}px`;
      halo.style.top = `${y}px`;
      halo.style.width = `${width + 8}px`;
      halo.style.height = `${height + 8}px`;
      battlefield.appendChild(halo);

      const tag = document.createElement('div');
      tag.className = 'gwent-ability-source-tag';
      tag.textContent = label;
      tag.style.left = `${x}px`;
      tag.style.top = `${Math.max(8, y - height / 2 - 6)}px`;
      battlefield.appendChild(tag);

      setTimeout(() => {
        halo.remove();
        tag.remove();
      }, durationMs);
    }

    playEmberProjectileAnimation(sourceMetrics, targetMetrics, element = 'fire', delayMs = 0) {
      if (this.headless || !sourceMetrics?.battlefield || !targetMetrics) return;
      const { battlefield, x: x1, y: y1 } = sourceMetrics;
      const { x: x2, y: y2 } = targetMetrics;

      setTimeout(() => {
        if (!battlefield.isConnected) return;
        this.spawnAttackBeam(battlefield, x1, y1, x2, y2, element, 560);

        const orb = document.createElement('div');
        orb.className = 'gwent-ember-orb';
        orb.style.left = `${x1}px`;
        orb.style.top = `${y1}px`;
        orb.style.setProperty('--dx', `${x2 - x1}px`);
        orb.style.setProperty('--dy', `${y2 - y1}px`);
        battlefield.appendChild(orb);

        window.soundFX?.playFire?.();

        setTimeout(() => {
          orb.remove();
          if (!battlefield.isConnected) return;
          const impact = document.createElement('div');
          impact.className = 'gwent-ember-impact';
          impact.style.left = `${x2}px`;
          impact.style.top = `${y2}px`;
          battlefield.appendChild(impact);
          setTimeout(() => impact.remove(), 360);
        }, 240);
      }, delayMs);
    }

    playCardToRow(team, uid, targetRow, insertIndex = null) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return;
      if (team !== this.state.turnTeam) return;

      const player = this.state.players[team];
      const oppTeam = team === 1 ? 2 : 1;
      const opp = this.state.players[oppTeam];
      if (player.passed) return;
      if (this.state.playedCardThisTurn) {
        this.log(`⏳ ${player.name} already deployed a card this turn. Attack with ready cards or click End Turn.`, team === 1 ? 'team1' : 'team2');
        return;
      }

      const idx = player.hand.findIndex(c => c.uid === uid);
      if (idx === -1) return;
      const card = player.hand[idx];

      if (card.row !== 'agile' && card.row !== targetRow) return;

      const prePlayMyScore = this.getTotalScore(team);
      const prePlayOppScore = this.getTotalScore(oppTeam);
      const alliesOnBoardBefore = this.getAllBoardCards(team).length;

      player.hand.splice(idx, 1);
      if (this._simSummoningSickness) {
        card.attackedThisTurn = true;
      }
      if (targetRow === 'melee' && player.meleeIceStormActiveThisTurn) {
        card.isFrozenThisTurn = true;
        card.attackedThisTurn = true;
      }
      if (targetRow === 'ranged' && player.rangedSmokeScreenActiveThisTurn) {
        card.isSmokedThisTurn = true;
        card.attackedThisTurn = true;
      }
      if (typeof insertIndex === 'number' && !Number.isNaN(insertIndex)) {
        const clampedIdx = Math.max(0, Math.min(player.rows[targetRow].length, insertIndex));
        player.rows[targetRow].splice(clampedIdx, 0, card);
      } else {
        player.rows[targetRow].push(card);
      }
      card._playBoardAnim = true;
      card._playedInMatch = true;
      this.state.playedCardThisTurn = true;
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      this.state.inspectedCard = card;
      this.hideAbilityPopup();

      window.soundFX?.playCardFlipReveal?.(card.rarity === 'gold');
      const logType = team === 1 ? 'team1' : 'team2';
      this.log(`${team === 1 ? '☀️' : '🌙'} ${player.name} deployed ${card.name} (${card.power}) to ${ROW_LABELS[targetRow]}.`, logType);

      // Resolve Card Ability
      this.resolveCardAbility(team, card, targetRow, prePlayMyScore, prePlayOppScore, alliesOnBoardBefore);

      // Apply Soul Recall bonus deploy armor & Commander deploy passives
      if (card.bonusDeployArmor > 0) {
        card.armor = (card.armor || 0) + card.bonusDeployArmor;
        card.bonusDeployArmor = 0;
      }
      const cmdId = player.commanderId;
      if (cmdId === 'cmd_warden_oakhaven' && !player.firstUnitPlayedThisRound) {
        player.firstUnitPlayedThisRound = true;
        card.armor = (card.armor || 0) + 2;
        this.log(`🛡️ Warden of Oakhaven: ${card.name} gained +2 Armor on deploy!`, logType);
      } else if (cmdId === 'cmd_tidecaller_sovereign' && targetRow === 'ranged') {
        card.armor = (card.armor || 0) + 2;
        this.log(`🌊 Tidecaller Sovereign: ${card.name} entered Ranged with +2 Armor!`, logType);
      } else if (cmdId === 'cmd_alpha_packmaster') {
        const allyMatch = (player.rows[targetRow] || []).find(c => c.uid !== card.uid && c.role === card.role);
        if (allyMatch) {
          card.power += 1;
          card.armor = (card.armor || 0) + 1;
          allyMatch.power += 1;
          allyMatch.armor = (allyMatch.armor || 0) + 1;
          this.log(`🐺 Alpha Packmaster: ${card.name} & ${allyMatch.name} gained +1 Power & +1 Armor!`, logType);
        }
      }

      // Trigger opponent's armed deploy Trap (e.g., Dampening Rune)
      this.checkAndTriggerTrap(oppTeam, 'on_enemy_deploy', {
        deployedCard: card,
        deployedTeam: team,
        targetRow
      });

      if (team === 1 && this.tutorialState?.active && this.tutorialState.step === 2) {
        this.advanceTutorialStep();
      }

      this.render();
      this.checkAutoEndTurn(team);
    }

    promptOptionalHandPlay({ team, targetRow, logType, sourceName, title, sound = 'howl', candidates = [] }) {
      if (!this.state || !Array.isArray(candidates) || candidates.length === 0) return;
      const player = this.state.players[team];
      if (!player) return;

      this.state.pendingOptionalPlay = true;
      document.getElementById('gwent-optional-play-modal')?.remove();
      document.getElementById('gwent-forced-pass-modal')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'gwent-optional-play-modal';
      overlay.className = 'modal-overlay';
      overlay.style.zIndex = '125';

      const cardsHtml = candidates.map(c => {
        const imgSrc = c.traditionalCardImg || c.cardImg || 'Cards/Mythos_Card_Back.png';
        const rowLabel = ROW_LABELS[c.row] || c.row || 'Melee';
        return `
          <button type="button" class="ui-btn" data-opt-uid="${c.uid}" style="display:flex; flex-direction:column; align-items:center; gap:6px; padding:8px; width:118px; background:rgba(30,22,16,0.95); border:1.5px solid #b45309; border-radius:10px; color:#fef3c7;">
            <img src="${imgSrc}" alt="${c.name}" style="width:86px; height:115px; object-fit:cover; border-radius:6px;">
            <div style="font-size:12px; font-weight:700; line-height:1.2; text-align:center;">${c.name}</div>
            <div style="font-size:11px; color:#fcd34d;">⚔️ ${c.power} • ${rowLabel}</div>
          </button>
        `;
      }).join('');

      overlay.innerHTML = `
        <div style="max-width:520px; width:92%; background:linear-gradient(180deg,#1f1812,#120e0a); border:2px solid #d97706; border-radius:14px; padding:18px; box-shadow:0 18px 48px rgba(0,0,0,0.85); color:#fef3c7;">
          <div style="font-family:'Cinzel',serif; font-size:17px; font-weight:800; color:#fde68a; margin-bottom:4px;">${title}</div>
          <div style="font-size:13px; color:#d6cbb8; margin-bottom:14px;">${sourceName}: Choose a 1- or 2-star Goblin Army card to also play from your hand, or skip.</div>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-bottom:14px;">${cardsHtml}</div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="button" id="btn-optional-play-skip" class="ui-btn" style="padding:8px 16px;">Skip (Keep in Hand)</button>
          </div>
        </div>
      `;

      const cleanup = () => {
        overlay.remove();
        if (this.state) this.state.pendingOptionalPlay = false;
      };

      overlay.querySelectorAll('[data-opt-uid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosenUid = btn.dataset.optUid;
          cleanup();
          const handIdx = player.hand.findIndex(c => c.uid === chosenUid);
          if (handIdx !== -1) {
            const [bonusCard] = player.hand.splice(handIdx, 1);
            const bonusRow = bonusCard.row === 'agile'
              ? (targetRow || 'ranged')
              : (bonusCard.row || 'melee');
            const bonusPreMyScore = this.getTotalScore(team);
            const bonusPreOppScore = this.getTotalScore(team === 1 ? 2 : 1);
            const bonusAlliesBefore = this.getAllBoardCards(team).length;
            player.rows[bonusRow].push(bonusCard);
            window.soundFX?.playCardFlipReveal?.(bonusCard.rarity === 'gold');
            this.log(
              `${title}! ${sourceName} also plays ${bonusCard.name} (${bonusCard.power}) to ${ROW_LABELS[bonusRow] || bonusRow}!`,
              logType
            );
            this.state._suppressExtraGoblinPlay = true;
            try {
              this.resolveCardAbility(team, bonusCard, bonusRow, bonusPreMyScore, bonusPreOppScore, bonusAlliesBefore);
            } finally {
              this.state._suppressExtraGoblinPlay = false;
            }
          }
          this.render();
          this.checkAutoEndTurn(team);
        });
      });

      overlay.querySelector('#btn-optional-play-skip')?.addEventListener('click', () => {
        cleanup();
        window.soundFX?.playClick?.();
        this.log(`${title}: ${sourceName} holds the Goblin Army in reserve.`, logType);
        this.render();
        this.checkAutoEndTurn(team);
      });

      document.body.appendChild(overlay);
    }

    promptEnemyTargetChoice({ team, logType, sourceCard = null, sourceName, adjacentSplash = false, title, subtitle = null, skipLog = null, accentColor = '#38bdf8', candidates = [], onSelect }) {
      if (!this.state || !Array.isArray(candidates) || candidates.length === 0) return;

      if (adjacentSplash && sourceCard) {
        this._hoveredEnemyTargetUid = null;
        this.state.pendingTargetMode = {
          kind: 'adjacent_attack',
          team,
          targetType: 'enemy',
          sourceCard,
          sourceName,
          title,
          subtitle,
          skipLog,
          accentColor,
          candidates,
          onSelect
        };
        this.log(`🎯 ${title || sourceName}: Hover an enemy on the board to see all 3 cards hit, click to strike (or click ${sourceName} to skip).`, logType);
        this.render();
        return;
      }

      this.state.pendingOptionalPlay = true;
      document.getElementById('gwent-optional-play-modal')?.remove();
      document.getElementById('gwent-forced-pass-modal')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'gwent-optional-play-modal';
      overlay.style.cssText = 'position:fixed; inset:0; z-index:9999; background:rgba(8,10,16,0.78); display:flex; align-items:center; justify-content:center; padding:16px;';

      const cardsHtml = candidates.map(({ card, rowKey }) => {
        const imgSrc = card.cardImg || card.traditionalCardImg || '';
        const rowLabel = ROW_LABELS[rowKey] || rowKey || 'Melee';
        const frozenTag = card.frozenTurns > 0 ? ' • ❄️ Frozen' : '';
        return `
          <button type="button" class="ui-btn" data-target-uid="${card.uid}" style="display:flex; flex-direction:column; align-items:center; gap:6px; padding:8px; width:122px; background:rgba(20,30,46,0.95); border:1.5px solid #38bdf8; border-radius:10px; color:#e0f2fe;">
            <img src="${imgSrc}" alt="${card.name}" style="width:86px; height:115px; object-fit:cover; border-radius:6px;">
            <span style="font-size:12px; font-weight:700; text-align:center; line-height:1.2;">${card.name}</span>
            <span style="font-size:11px; color:#bae6fd;">⚔️ ${card.power} • 🛡️ ${card.armor || 0}</span>
            <span style="font-size:10px; color:#7dd3fc;">${rowLabel}${frozenTag}</span>
          </button>
        `;
      }).join('');

      overlay.innerHTML = `
        <div style="max-width:560px; width:100%; background:#0f172a; border:2px solid ${accentColor}; border-radius:14px; padding:18px; box-shadow:0 18px 48px rgba(0,0,0,0.7); color:#e0f2fe;">
          <div style="font-size:16px; font-weight:800; color:${accentColor}; margin-bottom:6px;">${title}</div>
          <div style="font-size:13px; color:#bae6fd; margin-bottom:14px;">${subtitle || `Choose an enemy unit for <strong>${sourceName}</strong> to freeze for its next turn:`}</div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:14px;">${cardsHtml}</div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="button" id="btn-enemy-target-skip" class="ui-btn" style="padding:7px 14px; background:rgba(71,85,105,0.45); border:1px solid #94a3b8; border-radius:8px; color:#e2e8f0; font-size:12px; font-weight:700;">Skip</button>
          </div>
        </div>
      `;

      const cleanup = () => {
        if (this.state) this.state.pendingOptionalPlay = false;
        overlay.remove();
      };

      overlay.querySelectorAll('[data-target-uid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const uid = btn.getAttribute('data-target-uid');
          const chosen = candidates.find(c => c.card.uid === uid);
          cleanup();
          if (chosen && typeof onSelect === 'function') {
            onSelect(chosen);
          }
          this.render();
          this.checkAutoEndTurn(team);
        });
      });

      overlay.querySelector('#btn-enemy-target-skip')?.addEventListener('click', () => {
        cleanup();
        window.soundFX?.playClick?.();
        this.log(skipLog || `❄️ ${sourceName} held its Freeze in reserve.`, logType);
        this.render();
        this.checkAutoEndTurn(team);
      });

      document.body.appendChild(overlay);
    }

    promptEnemyRowChoice({
      team, oppTeam, logType, sourceName, title, subtitle, onSelect,
      skipLog = null,
      accentColor = '#4ade80',
      bgColor = '#0f1f14',
      titleColor = '#86efac',
      textColor = '#bbf7d0',
      btnBgColor = 'rgba(20,36,24,0.95)',
      rowMetaFn = null,
      meleeLabel = '⚔️ Enemy Melee Row',
      rangedLabel = '🏹 Enemy Ranged Row'
    }) {
      const oppRows = this.state?.players?.[oppTeam]?.rows;
      if (!this.state || !oppRows) return;

      this.state.pendingOptionalPlay = true;
      document.getElementById('gwent-optional-play-modal')?.remove();
      document.getElementById('gwent-forced-pass-modal')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'gwent-optional-play-modal';
      overlay.style.cssText = 'position:fixed; inset:0; z-index:9999; background:rgba(8,10,16,0.78); display:flex; align-items:center; justify-content:center; padding:16px;';

      const rowSummary = (rk, label) => {
        const list = oppRows[rk] || [];
        const armorSum = list.reduce((s, c) => s + (c.armor || 0), 0);
        const metaText = typeof rowMetaFn === 'function'
          ? rowMetaFn(rk, list, oppRows)
          : `${list.length} unit(s) • 🛡️ ${armorSum} total Armor`;
        return `
          <button type="button" class="ui-btn" data-target-row="${rk}" style="flex:1; min-width:170px; padding:12px 14px; background:${btnBgColor}; border:1.5px solid ${accentColor}; border-radius:10px; color:${textColor}; display:flex; flex-direction:column; align-items:center; gap:4px;">
            <span style="font-size:14px; font-weight:800;">${label}</span>
            <span style="font-size:12px; color:${textColor}; opacity:0.92;">${metaText}</span>
          </button>
        `;
      };

      overlay.innerHTML = `
        <div style="max-width:460px; width:100%; background:${bgColor}; border:2px solid ${accentColor}; border-radius:14px; padding:18px; box-shadow:0 18px 48px rgba(0,0,0,0.7); color:${textColor};">
          <div style="font-size:16px; font-weight:800; color:${titleColor}; margin-bottom:6px;">${title}</div>
          <div style="font-size:13px; color:${textColor}; margin-bottom:14px;">${subtitle}</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
            ${rowSummary('melee', meleeLabel)}
            ${rowSummary('ranged', rangedLabel)}
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="button" id="btn-enemy-row-skip" class="ui-btn" style="padding:7px 14px; background:rgba(71,85,105,0.45); border:1px solid #94a3b8; border-radius:8px; color:#e2e8f0; font-size:12px; font-weight:700;">Skip</button>
          </div>
        </div>
      `;

      const cleanup = () => {
        if (this.state) this.state.pendingOptionalPlay = false;
        overlay.remove();
      };

      overlay.querySelectorAll('[data-target-row]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rk = btn.getAttribute('data-target-row');
          cleanup();
          if (rk && typeof onSelect === 'function') {
            onSelect(rk);
          }
          this.render();
          this.checkAutoEndTurn(team);
        });
      });

      overlay.querySelector('#btn-enemy-row-skip')?.addEventListener('click', () => {
        cleanup();
        window.soundFX?.playClick?.();
        this.log(skipLog || `🦎 ${sourceName} held Corrosive Gaze in reserve.`, logType);
        this.render();
        this.checkAutoEndTurn(team);
      });

      document.body.appendChild(overlay);
    }

    damageUnit(targetCard, amount, ownerTeam, rowKey, _fromDeflect = false) {
      if (amount > 0 && targetCard?.deflectOnce && !_fromDeflect) {
        targetCard.deflectOnce = false;
        const oppTeam = ownerTeam === 1 ? 2 : 1;
        const oppRows = this.state?.players?.[oppTeam]?.rows;
        const oppTargets = [];
        if (oppRows) {
          ['melee', 'ranged'].forEach(rk => {
            (oppRows[rk] || []).forEach(c => oppTargets.push({ card: c, rowKey: rk }));
          });
        }
        window.soundFX?.playShieldBreak?.();
        if (oppTargets.length > 0) {
          const pick = oppTargets[Math.floor(Math.random() * oppTargets.length)];
          this.log(`🪞 ${targetCard.name}'s Hex Mirror deflected ${amount} damage back to ${pick.card.name}!`, 'system');
          this.damageUnit(pick.card, amount, oppTeam, pick.rowKey, true);
        } else {
          this.log(`🪞 ${targetCard.name}'s Hex Mirror deflected the attack into thin air!`, 'system');
        }
        return;
      }

      const battlefield = document.getElementById('gwent-battlefield');
      const tgtEl = battlefield?.querySelector(`.gwent-card[data-uid="${targetCard.uid}"], .gwent-cmd-slot[data-uid="${targetCard.uid}"]`);

      if (amount > 0 && targetCard.shield) {
        targetCard.shield = false;
        if (battlefield && tgtEl) {
          const bfRect = battlefield.getBoundingClientRect();
          const tRect = tgtEl.getBoundingClientRect();
          const pop = document.createElement('div');
          pop.className = 'gwent-dmg-pop shield-pop';
          pop.textContent = '🔰 SHIELD';
          pop.style.left = `${(tRect.left + tRect.width / 2) - bfRect.left}px`;
          pop.style.top = `${(tRect.top + tRect.height / 2) - bfRect.top}px`;
          battlefield.appendChild(pop);
          setTimeout(() => pop.remove(), 680);
        }
        window.soundFX?.playShieldBreak?.();
        this.log(`🔰 ${targetCard.name}'s Shield absorbed the damage and shattered!`, 'system');
        if (this.state?.players?.[ownerTeam]?.commanderId === 'cmd_ironclad_artificer') {
          targetCard.armor = (targetCard.armor || 0) + 2;
          targetCard.power += 1;
          this.log(`⚙️ Ironclad Artificer: ${targetCard.name} gained +2 Armor & +1 Power from shattered Shield!`, ownerTeam === 1 ? 'team1' : 'team2');
          if (this.state.players[ownerTeam]?.commanderCard) {
            this.showTriggeredCardReveal(this.state.players[ownerTeam].commanderCard, {
              badge: '⚙️ REACTIVE PLATING',
              team: ownerTeam,
              summary: `${targetCard.name} gained +2 Armor & +1 Power from shattered Shield!`,
              durationMs: 3100
            });
          }
        }
        return;
      }

      // King Asamoah — Royal Intercept: once per round, intercept lethal damage to an allied unit
      if (
        rowKey !== 'commander' &&
        amount > 0 &&
        !(targetCard.armor > 0) &&
        (targetCard.power - amount) <= 0
      ) {
        const owner = this.state?.players?.[ownerTeam];
        if (
          owner &&
          owner.commanderId === 'cmd_king_asamoah' &&
          owner.commanderCard &&
          owner.commanderCard.power > 0 &&
          !owner.commanderUsedThisRound
        ) {
          owner.commanderUsedThisRound = true;
          const interceptDmg = Math.max(1, Math.floor(amount / 2));
          targetCard.armor = (targetCard.armor || 0) + 1;
          this.log(
            `🦍 Royal Intercept! King Asamoah absorbed ${interceptDmg} damage (half of ${amount}) to save ${targetCard.name} and granted it +1 Armor!`,
            ownerTeam === 1 ? 'team1' : 'team2'
          );
          this.showTriggeredCardReveal(owner.commanderCard, {
            badge: '🦍 ROYAL INTERCEPT',
            team: ownerTeam,
            summary: `Took ${interceptDmg} damage (half of ${amount}) to save ${targetCard.name} & granted +1 Armor!`,
            durationMs: 3600
          });
          this.damageUnit(owner.commanderCard, interceptDmg, ownerTeam, 'commander', true);
          return;
        }
      }

      if (battlefield && tgtEl) {
        const bfRect = battlefield.getBoundingClientRect();
        const tRect = tgtEl.getBoundingClientRect();
        const dmgPop = document.createElement('div');
        dmgPop.className = 'gwent-dmg-pop';
        dmgPop.textContent = `-${amount}`;
        dmgPop.style.left = `${(tRect.left + tRect.width / 2) - bfRect.left}px`;
        dmgPop.style.top = `${(tRect.top + tRect.height / 2) - bfRect.top}px`;
        battlefield.appendChild(dmgPop);
        setTimeout(() => dmgPop.remove(), 680);
      }

      if (targetCard.armor > 0) {
        targetCard.armor = Math.max(0, targetCard.armor - amount);
        window.soundFX?.playArmorHit?.();
        return;
      }
      if (amount > 0) {
        window.soundFX?.playHit?.();
        targetCard.power = Math.max(0, targetCard.power - amount);
      }
      if (targetCard.power <= 0) {
        if (rowKey === 'commander') {
          window.soundFX?.playDefeat?.();
          const ownerName = this.state.players[ownerTeam]?.name || `Player ${ownerTeam}`;
          const winningTeam = ownerTeam === 1 ? 2 : 1;
          const winnerName = this.state.players[winningTeam]?.name || `Player ${winningTeam}`;
          this._simCommanderKoWinner = winningTeam;
          this.log(`👑💀 ${ownerName}'s Commander (${targetCard.name}) was defeated! ${winnerName} wins the match immediately!`, 'system');
          this.finishMatch(winningTeam);
          return;
        }
        const rowArr = this.state.players[ownerTeam].rows[rowKey];
        const i = rowArr.indexOf(targetCard);
        if (i !== -1) rowArr.splice(i, 1);
        if (!targetCard.isToken) {
          this.state.players[ownerTeam].graveyard.push(targetCard);
        }
        window.soundFX?.playDefeat?.();
        this.log(`💀 ${targetCard.name} was destroyed and sent to the Graveyard!`, 'system');

        const spawnCfg = targetCard.isSpawnedCopy ? null : (targetCard.spawnOnDeath || CardReg.getCard(targetCard.id)?.spawnOnDeath);
        if (spawnCfg) {
          const insertAt = i !== -1 ? i : rowArr.length;
          const spawnPower = spawnCfg.spawnPower ?? Math.max(1, Math.floor((targetCard.basePower || 2) / 2));
          const count = spawnCfg.count || 2;
          for (let s = 0; s < count; s++) {
            const spawnId = spawnCfg.cardId || targetCard.id;
            const spawned = this.createCardInstance(
              spawnId,
              `${spawnId}_spawn_${Date.now()}_${s}_${Math.random().toString(36).slice(2, 5)}`
            );
            if (spawned) {
              spawned.power = spawnPower;
              spawned.basePower = spawnPower;
              spawned.armor = 0;
              spawned.isSpawnedCopy = true;
              spawned.isToken = true;
              spawned.spawnOnDeath = null;
              rowArr.splice(insertAt + s, 0, spawned);
            }
          }
          this.log(`🦇 ${targetCard.name} split into ${count} Vampire Bats (${spawnPower} Base Power each)!`, ownerTeam === 1 ? 'team1' : 'team2');
        }

        const owner = this.state.players[ownerTeam];
        if (
          owner &&
          owner.commanderId === 'cmd_hydra' &&
          owner.commanderCard &&
          owner.commanderCard.power > 0 &&
          !owner.commanderUsedThisRound
        ) {
          owner.commanderUsedThisRound = true;
          const insertAt = i !== -1 ? i : rowArr.length;
          for (let h = 0; h < 2; h++) {
            const headToken = this.createCardInstance(
              'hydra_head_token',
              `hydra_head_${Date.now()}_${h}_${Math.random().toString(36).slice(2, 5)}`
            );
            if (headToken) {
              headToken.power = 1;
              headToken.basePower = 1;
              headToken.armor = 0;
              headToken.isToken = true;
              rowArr.splice(insertAt + h, 0, headToken);
            }
          }
          window.soundFX?.playElementAttack?.('water');
          this.log(
            `🐍 Sever & Regrow! Hydra summoned 2 Hydra Head tokens (1 Power / 0 Armor) onto ${ROW_LABELS[rowKey] || rowKey}!`,
            ownerTeam === 1 ? 'team1' : 'team2'
          );
          this.showTriggeredCardReveal(owner.commanderCard, {
            badge: '🐍 SEVER & REGROW',
            team: ownerTeam,
            summary: `Summoned 2 Hydra Head tokens (1 Power / 0 Armor) onto ${ROW_LABELS[rowKey] || rowKey}!`,
            durationMs: 3600
          });
        }
      }
    }

    findStrongestEnemy(oppTeam, allowedRows = ['melee', 'ranged']) {
      let best = null;
      allowedRows.forEach(rk => {
        this.state.players[oppTeam].rows[rk].forEach(c => {
          if (!best || c.power > best.card.power) {
            best = { card: c, rowKey: rk };
          }
        });
      });
      return best;
    }

    resolveCardAbility(team, card, targetRow, prePlayMyScore, prePlayOppScore, alliesOnBoardBefore) {
      const oppTeam = team === 1 ? 2 : 1;
      const logType = team === 1 ? 'team1' : 'team2';
      const cardDef = CardReg.getCard(card.id);
      if (!cardDef) return;
      CardReg.executeEffects(cardDef, {
        game: this,
        team,
        oppTeam,
        card,
        targetRow,
        prePlayMyScore,
        prePlayOppScore,
        alliesOnBoardBefore,
        logType
      });
    }

    // -------------------------------------------------------------------------
    // Passing, Turn Progression & Round Resolution
    // -------------------------------------------------------------------------
    endTurn(team = this.state?.turnTeam) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.autoEndingTurn) return;
      if (team !== this.state.turnTeam) return;
      if (this.gameMode === 'ai' && team !== 1) return;

      const player = this.state.players[team];
      if (player.passed) return;

      if (!this.state.playedCardThisTurn) {
        this.showForcedPassWarning(team);
        return;
      }

      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      this.hideAbilityPopup();
      window.soundFX?.playClick?.();
      this.log(`⏭️ ${player.name} ended their turn.`, team === 1 ? 'team1' : 'team2');

      this.advanceTurn();
    }

    showForcedPassWarning(team = this.state?.turnTeam) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive) return;
      const player = this.state.players[team];
      const oppTeam = team === 1 ? 2 : 1;
      const opp = this.state.players[oppTeam];
      if (!player || player.passed) return;

      const myScore = this.getTotalScore(team);
      const oppScore = this.getTotalScore(oppTeam);
      const oppPassed = Boolean(opp?.passed);

      let outcomeBadge = '';
      let outcomeColor = '#fcd34d';
      let outcomeBg = 'rgba(245, 158, 11, 0.14)';
      let outcomeBorder = 'rgba(251, 191, 36, 0.55)';
      let outcomeDetail = '';

      if (myScore > oppScore) {
        outcomeBadge = oppPassed ? '🏆 YOU WOULD WIN THIS ROUND' : '📈 CURRENTLY WINNING (AHEAD)';
        outcomeColor = '#86efac';
        outcomeBg = 'rgba(22, 163, 74, 0.16)';
        outcomeBorder = 'rgba(74, 222, 128, 0.55)';
        outcomeDetail = oppPassed
          ? `${opp.name} has already passed. Passing now ends Round ${this.state.round} and you <b>WIN</b> (${myScore} vs ${oppScore})!`
          : `You are ahead (${myScore} vs ${oppScore}) and would <b>WIN</b> if the round ended now, though ${opp.name} can still play cards.`;
      } else if (myScore < oppScore) {
        outcomeBadge = oppPassed ? '💀 YOU WOULD LOSE THIS ROUND' : '⚠️ CURRENTLY LOSING (BEHIND)';
        outcomeColor = '#fca5a5';
        outcomeBg = 'rgba(220, 38, 38, 0.16)';
        outcomeBorder = 'rgba(248, 113, 113, 0.55)';
        outcomeDetail = oppPassed
          ? `${opp.name} has already passed. Passing now ends Round ${this.state.round} and you <b>LOSE</b> (${myScore} vs ${oppScore}), costing you a Life Gem!`
          : `You are behind (${myScore} vs ${oppScore}) and would <b>LOSE</b> Round ${this.state.round} if forced to pass now (and ${opp.name} can still play more cards).`;
      } else {
        outcomeBadge = oppPassed ? '⚖️ ROUND WOULD END IN A DRAW' : '⚖️ CURRENTLY TIED (DRAW)';
        outcomeColor = '#fde68a';
        outcomeBg = 'rgba(234, 179, 8, 0.16)';
        outcomeBorder = 'rgba(250, 204, 21, 0.55)';
        outcomeDetail = oppPassed
          ? `${opp.name} has already passed. Passing now ends Round ${this.state.round} in a <b>DRAW</b> (${myScore} – ${oppScore}) — both sides lose a Life Gem.`
          : `The score is tied (${myScore} – ${oppScore}). A draw costs both sides a Life Gem, and ${opp.name} can still play cards.`;
      }

      document.getElementById('gwent-forced-pass-modal')?.remove();
      window.soundFX?.playClick?.();

      const overlay = document.createElement('div');
      overlay.id = 'gwent-forced-pass-modal';
      overlay.className = 'modal-overlay';
      overlay.style.zIndex = '130';
      overlay.innerHTML = `
        <div style="max-width:460px; width:92%; background:linear-gradient(180deg,#231912,#120d09); border:2px solid #d97706; border-radius:14px; padding:20px; box-shadow:0 20px 54px rgba(0,0,0,0.88), inset 0 1px 0 rgba(254,243,199,0.14); color:#fef3c7;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
            <span style="font-size:24px; line-height:1;">⚠️</span>
            <div>
              <div style="font-family:'Cinzel',serif; font-size:17px; font-weight:800; color:#fde68a; letter-spacing:0.4px;">FORCED PASS WARNING</div>
              <div style="font-size:12px; color:#d6cbb8;">No card played from your hand this turn</div>
            </div>
          </div>
          <p style="font-size:13.5px; line-height:1.45; color:#e7dcc8; margin:0 0 12px 0;">
            You did not play a card this turn. Ending your turn now will <b>force you to pass</b> for the rest of Round ${this.state.round}.
          </p>
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.35); border:1px solid rgba(217,119,6,0.35); border-radius:10px; padding:10px 14px; margin-bottom:12px;">
            <div style="text-align:center; flex:1;">
              <div style="font-size:11px; color:#cbbba0; text-transform:uppercase;">${player.name}</div>
              <div style="font-size:22px; font-weight:800; color:#fde68a;">${myScore}</div>
            </div>
            <div style="font-size:12px; font-weight:700; color:#a89880; padding:0 10px;">VS</div>
            <div style="text-align:center; flex:1;">
              <div style="font-size:11px; color:#cbbba0; text-transform:uppercase;">${opp.name}${oppPassed ? ' (Passed)' : ''}</div>
              <div style="font-size:22px; font-weight:800; color:#93c5fd;">${oppScore}</div>
            </div>
          </div>
          <div style="background:${outcomeBg}; border:1.5px solid ${outcomeBorder}; border-radius:10px; padding:10px 12px; margin-bottom:16px;">
            <div style="font-size:12.5px; font-weight:800; color:${outcomeColor}; letter-spacing:0.3px; margin-bottom:4px;">${outcomeBadge}</div>
            <div style="font-size:12.5px; line-height:1.4; color:#f5ebd6;">${outcomeDetail}</div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap;">
            <button type="button" id="btn-forced-pass-cancel" class="ui-btn secondary" style="padding:8px 14px;">Keep Playing</button>
            <button type="button" id="btn-forced-pass-confirm" class="ui-btn primary-btn" style="padding:8px 16px; background:linear-gradient(135deg,#b45309,#d97706); border-color:#fbbf24;">Confirm Forced Pass</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      overlay.querySelector('#btn-forced-pass-cancel')?.addEventListener('click', () => {
        window.soundFX?.playClick?.();
        overlay.remove();
      });
      overlay.querySelector('#btn-forced-pass-confirm')?.addEventListener('click', () => {
        overlay.remove();
        this.passRound(team);
      });
    }

    passRound(team = this.state?.turnTeam) {
      if (this.isMatchOver || !this.state || this.state.mulliganActive || this.state.autoEndingTurn) return;
      if (team !== this.state.turnTeam) return;

      if (team === 1 && this.tutorialState?.active && [6, 7, 8].includes(this.tutorialState.step)) {
        const nextStep = this.tutorialState.step === 8 ? 9 : 8;
        this.tutorialState.step = nextStep;
        this.applyTutorialStepState(nextStep);
        this.renderTutorialBanner();
        return;
      }

      const player = this.state.players[team];
      if (player.passed) return;

      if (this.headless && Array.isArray(this._simPassEvents)) {
        const oppTeam = team === 1 ? 2 : 1;
        const myScore = this.getTotalScore(team);
        const oppScore = this.getTotalScore(oppTeam);
        this._simPassEvents.push({
          round: this.state.round,
          team,
          myScore,
          oppScore,
          ahead: myScore > oppScore,
          behind: myScore < oppScore,
          tied: myScore === oppScore,
          turnsPlayed: player.turnsThisRound || 0,
          handLeft: player.hand.length,
          oppPassed: Boolean(this.state.players[oppTeam]?.passed),
          autoOutOfCards: player.hand.length === 0
        });
      }

      player.passed = true;
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;
      this.hideAbilityPopup();
      window.soundFX?.playMove?.();
      this.log(`🏳️ ${player.name} passed Round ${this.state.round}.`, team === 1 ? 'team1' : 'team2');
      this.checkAndTriggerTrap(team === 1 ? 2 : 1, 'on_enemy_pass', { passedTeam: team });
      if (this.isMatchOver) {
        this.render();
        return;
      }

      this.render();
      this.advanceTurn();
    }

    advanceTurn() {
      this.state.autoEndingTurn = false;
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];
      const finishedTeam = this.state.turnTeam;
      if (this.state.players[finishedTeam] && !this.state.players[finishedTeam].passed) {
        this.applyTurnEndBoardPassives(finishedTeam);
      }
      // Arm face-down Traps as soon as the setter ends their turn (ready to protect on opponent's turn)
      const finishedSlot = this.state.players[finishedTeam]?.spellTrapSlot;
      if (finishedSlot && !finishedSlot.armed && finishedSlot.card?.cardType === 'trap') {
        finishedSlot.armed = true;
      }
      if (this.state.players[finishedTeam]) {
        this.state.players[finishedTeam].turnsThisRound = (this.state.players[finishedTeam].turnsThisRound || 0) + 1;
        this.state.players[finishedTeam].meleeIceStormActiveThisTurn = false;
        this.state.players[finishedTeam].rangedSmokeScreenActiveThisTurn = false;
      }

      // Auto-pass when a player has no placeable cards left (preserving remaining board attacks/abilities if turn just passed to them)
      const hasPlaceableHandCard = (teamNum) => {
        const tp = this.state.players[teamNum];
        return (tp?.hand || []).some(c =>
          c && (
            c.row === 'agile' || c.row === 'melee' || c.row === 'ranged' ||
            ((c.cardType === 'spell' || c.cardType === 'trap') && !tp.spellTrapSlot) ||
            (c.cardType === 'commander' && !tp.commanderId)
          )
        );
      };
      let autoPassedName = null;
      if (!p1.passed && !hasPlaceableHandCard(1) && (finishedTeam === 1 || !this.hasReadyAttackers(1))) {
        p1.passed = true;
        autoPassedName = p1.name;
        this.log(`🏳️ ${p1.name} has no cards left and passes automatically.`, 'team1');
        this.checkAndTriggerTrap(2, 'on_enemy_pass', { passedTeam: 1 });
        if (this.isMatchOver) {
          this.render();
          return;
        }
      }
      const p2CanActBeforePass = this.gameMode === '2p' && finishedTeam !== 2 && this.hasReadyAttackers(2);
      if (!p2.passed && !hasPlaceableHandCard(2) && !p2CanActBeforePass) {
        p2.passed = true;
        autoPassedName = p2.name;
        this.log(`🏳️ ${p2.name} has no cards left and passes automatically.`, 'team2');
        this.checkAndTriggerTrap(1, 'on_enemy_pass', { passedTeam: 2 });
        if (this.isMatchOver) {
          this.render();
          return;
        }
      }

      if (p1.passed && p2.passed) {
        this.endRound();
        return;
      }

      // Switch to other player if they haven't passed; otherwise keep current player's turn
      const nextTeam = this.state.turnTeam === 1 ? 2 : 1;
      if (!this.state.players[nextTeam].passed) {
        this.state.turnTeam = nextTeam;
      }

      if (autoPassedName && !this.turnBannerTimeout) {
        this.showTurnSwitchBanner(
          `${autoPassedName.toUpperCase()} OUT OF CARDS — AUTO-PASSED`,
          `${this.state.turnTeam === 1 ? '☀️' : '🌙'} ${this.state.players[this.state.turnTeam].name}'s Turn`,
          this.state.turnTeam,
          2600
        );
      }

      // Reset per-turn attack & card-play state for the active player's new turn
      this.resetTurnAttackFlags(this.state.turnTeam);
      const nextSlot = this.state.players[this.state.turnTeam]?.spellTrapSlot;
      if (nextSlot && !nextSlot.armed && nextSlot.card?.cardType === 'spell') {
        nextSlot.armed = true;
        this.log(`✨ ${this.state.players[this.state.turnTeam].name}'s ${nextSlot.card.name} is now armed and ready to cast!`, this.state.turnTeam === 1 ? 'team1' : 'team2');
      }
      this.applyTurnStartBoardPassives(this.state.turnTeam);
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;

      this.render();

      if (!this.headless && this.gameMode === 'ai' && this.state.turnTeam === 2 && !this.isMatchOver) {
        this.aiTimeout = setTimeout(() => this.runAiTurn(), 1300);
      } else if (!this.headless) {
        this.checkAutoEndTurn(this.state.turnTeam);
      }
    }

    applyTurnStartBoardPassives(team) {
      const player = this.state?.players?.[team];
      if (!player || player.passed) return;
      const logType = team === 1 ? 'team1' : 'team2';
      let triggered = false;

      ['melee', 'ranged'].forEach(rk => {
        const rowArr = player.rows?.[rk] || [];
        rowArr.forEach(c => {
          if (c && c.unattackableTurns > 0) {
            c.unattackableTurns -= 1;
            if (c.unattackableTurns === 0) {
              this.log(`✨ ${c.name}'s Innocent Ward wore off — she can now be attacked.`, logType);
            }
          }
        });
        for (let i = 0; i < rowArr.length - 1; i++) {
          if (rowArr[i]?.id === 'mothman' && rowArr[i + 1]) {
            rowArr[i + 1].armor = (rowArr[i + 1].armor || 0) + 1;
            this.log(`🦋 Mothman's Omen Carapace granted +1 Armor to ${rowArr[i + 1].name}!`, logType);
            triggered = true;
          }
        }
      });

      if (triggered) {
        window.soundFX?.playRock?.();
      }
    }

    applyTurnEndBoardPassives(team) {
      const player = this.state?.players?.[team];
      if (!player || player.passed) return;
      const oppTeam = team === 1 ? 2 : 1;
      const logType = team === 1 ? 'team1' : 'team2';
      let triggered = false;

      ['melee', 'ranged'].forEach(rk => {
        const rowArr = [...(player.rows?.[rk] || [])];
        rowArr.forEach(card => {
          const spec = card?.endOfTurnRandomAttacks;
          if (!spec || card.power <= 0) return;
          const count = spec.count || 3;
          const dmg = spec.damage || 1;
          const sourceMetrics = this.getBattlefieldCardMetrics(card.uid);
          let cardTriggered = false;

          for (let i = 0; i < count; i++) {
            const oppRows = this.state?.players?.[oppTeam]?.rows;
            if (!oppRows) break;
            const candidates = [];
            ['melee', 'ranged'].forEach(ork => {
              (oppRows[ork] || []).forEach(enemy => {
                if (enemy && enemy.power > 0) {
                  candidates.push({ card: enemy, rowKey: ork });
                }
              });
            });
            if (candidates.length === 0) break;
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            const targetMetrics = this.getBattlefieldCardMetrics(pick.card.uid);
            if (sourceMetrics && targetMetrics) {
              if (!cardTriggered) {
                this.playAbilitySourceFlare(sourceMetrics, `🔥 ${card.abilityTitle || 'Ember Volley'}`);
              }
              this.playEmberProjectileAnimation(sourceMetrics, targetMetrics, card.element || 'fire', i * 150);
            }
            this.log(`🔥 ${card.name}'s ${card.abilityTitle || 'Ember Volley'} strikes ${pick.card.name} for ${dmg} damage!`, logType);
            this.damageUnit(pick.card, dmg, oppTeam, pick.rowKey);
            cardTriggered = true;
            triggered = true;
          }
        });
      });

      if (triggered) {
        window.soundFX?.playFire?.();
      }
    }

    endRound() {
      this.clearAutoEndTimers();
      const s1 = this.getTotalScore(1);
      const s2 = this.getTotalScore(2);
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];

      let bannerTitle = '';
      if (s1 > s2) {
        p2.gems = Math.max(0, p2.gems - 1);
        p1.roundWins = (p1.roundWins || 0) + 1;
        bannerTitle = `☀️ ${p1.name.toUpperCase()} WINS ROUND ${this.state.round}!`;
        window.soundFX?.playHeal?.();
        this.log(`🏆 ${p1.name} won Round ${this.state.round} (${s1} vs ${s2})! ${p2.name} loses a Life Gem.`, 'system');
      } else if (s2 > s1) {
        p1.gems = Math.max(0, p1.gems - 1);
        p2.roundWins = (p2.roundWins || 0) + 1;
        bannerTitle = `🌙 ${p2.name.toUpperCase()} WINS ROUND ${this.state.round}`;
        window.soundFX?.playDefeat?.();
        this.log(`💀 ${p2.name} won Round ${this.state.round} (${s2} vs ${s1}). ${p1.name} loses a Life Gem.`, 'system');
      } else {
        p1.gems = Math.max(0, p1.gems - 1);
        p2.gems = Math.max(0, p2.gems - 1);
        bannerTitle = `⚖️ ROUND ${this.state.round} DRAW!`;
        window.soundFX?.playClick?.();
        this.log(`⚖️ Round ${this.state.round} ended in a draw (${s1} - ${s2}). Both sides lose a Life Gem.`, 'system');
      }

      const overlay = document.getElementById('gwent-round-overlay');
      const titleEl = document.getElementById('round-overlay-title');
      const subEl = document.getElementById('round-overlay-sub');
      if (overlay && titleEl && subEl) {
        titleEl.textContent = bannerTitle;
        subEl.textContent = `${p1.name} ${s1} — ${s2} ${p2.name}`;
        overlay.classList.remove('hidden');
      }

      if (this.state.round === 1) {
        this.state.round1LoserTeam = s1 > s2 ? 2 : (s2 > s1 ? 1 : null);
      }
      this.state.lastRoundLoserTeam = s1 > s2 ? 2 : (s2 > s1 ? 1 : null);

      this.render();

      const proceedNext = () => {
        if (overlay) overlay.classList.add('hidden');
        if (p1.gems <= 0 || p2.gems <= 0) {
          this.finishMatch(p1.gems > p2.gems ? 1 : (p2.gems > p1.gems ? 2 : 2));
        } else {
          let nextStarter = s1 >= s2 ? 1 : 2;
          if (this.headless && this._simStarterMode) {
            if (this._simStarterMode === 'loser') {
              nextStarter = s1 > s2 ? 2 : (s2 > s1 ? 1 : (this.state.round % 2 === 0 ? 1 : 2));
            } else if (this._simStarterMode === 'alternate') {
              nextStarter = this._simLastRoundStarter === 1 ? 2 : 1;
            } else if (this._simStarterMode === 'random') {
              nextStarter = Math.random() < 0.5 ? 1 : 2;
            }
            this._simLastRoundStarter = nextStarter;
          }
          this.startNextRound(nextStarter);
        }
      };

      if (this.headless) {
        if (Array.isArray(this._simRoundScores)) {
          const b1 = this.getAllBoardCards(1);
          const b2 = this.getAllBoardCards(2);
          const maxP = (arr) => arr.reduce((m, c) => Math.max(m, c.power || 0), 0);
          const resCount = (arr) => arr.filter(c => c.resilient).length;
          this._simRoundScores.push({
            round: this.state.round,
            s1,
            s2,
            p1HandAfter: p1.hand.length,
            p2HandAfter: p2.hand.length,
            p1MaxPwr: maxP(b1),
            p2MaxPwr: maxP(b2),
            p1BoardCount: b1.length,
            p2BoardCount: b2.length,
            p1Resilient: resCount(b1),
            p2Resilient: resCount(b2)
          });
        }
        proceedNext();
      } else {
        setTimeout(proceedNext, 1700);
      }
    }

    startNextRound(startingTeam) {
      this.state.round += 1;
      this.state.turnTeam = startingTeam;
      this.state.playedCardThisTurn = false;
      this.state.pendingOptionalPlay = false;
      document.getElementById('gwent-optional-play-modal')?.remove();
      document.getElementById('gwent-forced-pass-modal')?.remove();
      this.state.selectedHandUid = null;
      this.state.selectedAttackerUid = null;

      [1, 2].forEach(team => {
        const p = this.state.players[team];
        p.passed = false;
        p.turnsThisRound = 0;
        p.commanderUsedThisRound = false;
        p.firstUnitPlayedThisRound = false;
        p.meleeIceStormTurns = 0;
        p.meleeIceStormActiveThisTurn = false;
        p.rangedSmokeScreenTurns = 0;
        p.rangedSmokeScreenActiveThisTurn = false;

        if (p.spellTrapSlot?.card?.cardType === 'spell') {
          const expiredSpell = p.spellTrapSlot.card;
          p.spellTrapSlot = null;
          expiredSpell._playedInMatch = true;
          p._usedSpecialCards = p._usedSpecialCards || [];
          p._usedSpecialCards.push(expiredSpell);
          this.log(`✨ ${p.name}'s unplayed ${expiredSpell.name} Spell faded from the board at the end of the round.`, team === 1 ? 'team1' : 'team2');
        } else if (p.spellTrapSlot?.card?.cardType === 'trap') {
          p.spellTrapSlot.armed = true;
        }

        // Move non-resilient board cards to graveyard; keep resilient cards on the battlefield
        ['melee', 'ranged'].forEach(rk => {
          const survivors = [];
          while (p.rows[rk].length > 0) {
            const c = p.rows[rk].pop();
            if (c.resilient) {
              c.attackedThisTurn = false;
              c.frozenTurns = 0;
              c.isFrozenThisTurn = false;
              c.isSmokedThisTurn = false;
              c.wildfireBurn = false;
              c.mansonBoostedThisTurn = false;
              survivors.unshift(c);
              this.log(`🛡️ ${p.name}'s ${c.name} is Resilient and stays on the battlefield!`, team === 1 ? 'team1' : 'team2');
            } else {
              c.power = c.basePower;
              c.armor = GWENT_CARDS[c.id]?.armor || 0;
              c.shield = Boolean(GWENT_CARDS[c.id]?.shield);
              c.frozenTurns = 0;
              c.isFrozenThisTurn = false;
              c.isSmokedThisTurn = false;
              c.mansonBoostedThisTurn = false;
              c.attackedThisTurn = false;
              c.wildfireBurn = false;
              if (!c.isToken) p.graveyard.push(c);
            }
          }
          p.rows[rk] = survivors;
        });

        // Phoenix Rebirth passive
        if (!p.phoenixReborn) {
          const phxIdx = p.graveyard.findIndex(c => c.id === 'phoenix');
          if (phxIdx !== -1) {
            const [phx] = p.graveyard.splice(phxIdx, 1);
            phx.power = 4;
            phx.rebirthUsed = true;
            p.phoenixReborn = true;
            p.rows.ranged.push(phx);
            this.log(`🔥 ${p.name}'s Phoenix rose from the Graveyard onto Ranged with 4 Power!`, team === 1 ? 'team1' : 'team2');
            this.showTriggeredCardReveal(phx, {
              badge: '🔥 REBORN',
              team,
              summary: 'Rose automatically from the Graveyard onto Ranged with 4 Power!',
              durationMs: 3400
            });
          }
        }

        // Round 1 loser draws 3 cards entering Round 2; Round 3 draws 2 cards (or _simR3DrawCount / _simFillHandTo5 if testing)
        const isR1LoserDraw = this.state.round === 2 && this.state.round1LoserTeam === team;
        const isPrevLoserDraw = this._simPrevLoserDraw3 && this.state.lastRoundLoserTeam === team;
        let drawCount = (isR1LoserDraw || isPrevLoserDraw) ? 3 : 2;
        if (this.state.round === 3 && typeof this._simR3DrawCount === 'number') {
          drawCount = this._simR3DrawCount;
        }
        if (this._simBothDraw3) {
          drawCount = 3;
        }
        if (this._simFillHandTo5) {
          drawCount = Math.max(0, 5 - p.hand.length);
        }
        const drawn = p.deck.splice(0, drawCount);
        p.hand.push(...drawn);
      });

      window.soundFX?.playCardFlipReveal?.(false);
      const starterName = this.state.players[startingTeam]?.name || 'Player 1';
      if (this.state.round === 2 && this.state.round1LoserTeam) {
        const loserTeam = this.state.round1LoserTeam;
        const winnerTeam = loserTeam === 1 ? 2 : 1;
        const loserName = this.state.players[loserTeam]?.name || 'Round 1 Loser';
        const winnerName = this.state.players[winnerTeam]?.name || 'Round 1 Winner';
        this.log(`🃏 Round 2 begins! ${loserName} drew up to 3 cards and ${winnerName} drew up to 2 cards. ${starterName} goes first.`, 'system');
      } else {
        this.log(`🃏 Round ${this.state.round} begins! Both players drew up to 2 cards. ${starterName} goes first.`, 'system');
      }
      this.render();

      if (!this.headless && this.gameMode === 'ai' && this.state.turnTeam === 2) {
        this.aiTimeout = setTimeout(() => this.runAiTurn(), 1300);
      } else if (!this.headless) {
        this.checkAutoEndTurn(this.state.turnTeam);
      }
    }

    // -------------------------------------------------------------------------
    // Smart Gwent AI
    // -------------------------------------------------------------------------
    shouldPassRound2ToSaveLastCard(team, oppTeam, myScore, oppScore) {
      if (!this.state || this.state.round !== 2) return false;
      const me = this.state.players[team];
      // Only save for Round 3 when AI still has 2 gems (won Round 1); never concede a must-win Round 2 at 1 gem
      if (!me || me.gems < 2 || me.hand.length !== 1) return false;

      const lastCard = me.hand[0];
      if (!lastCard || lastCard.row === 'spell_trap' || lastCard.row === 'commander') return false;
      const candidateRows = lastCard.row === 'agile' ? ['melee', 'ranged'] : [lastCard.row];
      let bestEst = -Infinity;
      candidateRows.forEach(rk => {
        const est = CardReg.estimateCardValue(lastCard, rk, {
          game: this,
          team,
          oppTeam,
          myScore,
          oppScore
        });
        if (est > bestEst) bestEst = est;
      });

      // Include any ready board boost or attack swing available this turn
      let boardSwing = 0;
      const boardCards = this.getAllBoardCards(team);
      boardCards.forEach(c => {
        if (this.getBoostableAlliesFor(c, team).length > 0) {
          boardSwing += (c.allyBoostAmount || 2);
        }
      });
      if (this.canTeamAttackThisTurn(team)) {
        boardCards.forEach(c => {
          if (!c.attackedThisTurn) {
            const targets = this.getValidAttackTargets(team, c.uid);
            if (targets.length > 0) {
              const dmg = Math.max(1, c.power);
              const bestHit = targets.reduce((mx, t) => Math.max(mx, Math.min(t.card.power || 0, dmg)), 0);
              boardSwing += bestHit;
            }
          }
        });
      }

      return (myScore + bestEst + boardSwing) <= oppScore;
    }

    runAiSpellTrapAndCommander(team) {
      if (!this.state || this.isMatchOver) return;
      const oppTeam = team === 1 ? 2 : 1;
      const me = this.state.players?.[team];
      if (!me || me.passed) return;

      // 0. Deploy Commander card from hand if drawn & Commander Slot is empty
      if (this.canDeployCommander(team)) {
        const cmdCard = (me.hand || []).find(c => c && c.cardType === 'commander');
        if (cmdCard) this.deployCommanderCard(team, cmdCard.uid);
      }

      // 1. Cast armed Spell if ready and beneficial
      if (this.isArmedSpellReady(team)) {
        const spell = me.spellTrapSlot?.card;
        if (spell?.targetMode === 'ally') {
          const allies = this.getAllBoardCards(team).sort((a, b) => (b.power || 0) - (a.power || 0));
          if (allies[0]) this.executeSpellEffect(team, team, allies[0]);
        } else if (spell?.targetMode === 'enemy') {
          if (spell.id === 'spell_wildfire') {
            const oppRows = this.state.players?.[oppTeam]?.rows || {};
            const candidates = [];
            ['melee', 'ranged'].forEach(rk => {
              const rowArr = oppRows[rk] || [];
              rowArr.forEach((c, idx) => {
                if (!c || c.wildfireBurn) return;
                const adjUnlit = [rowArr[idx - 1], rowArr[idx + 1]].filter(n => n && !n.wildfireBurn).length;
                candidates.push({ card: c, score: adjUnlit * 10 + (c.power || 0) });
              });
            });
            candidates.sort((a, b) => b.score - a.score);
            const fallback = candidates[0]?.card || this.getAllBoardCards(oppTeam).sort((a, b) => (b.power || 0) - (a.power || 0))[0];
            if (fallback) this.executeSpellEffect(team, oppTeam, fallback);
          } else {
            const enemies = this.getAllBoardCards(oppTeam).filter(c => !(c.frozenTurns > 0)).sort((a, b) => (b.power || 0) - (a.power || 0));
            if (enemies[0]) this.executeSpellEffect(team, oppTeam, enemies[0]);
          }
        } else {
          this.executeSpellEffect(team, null, null);
        }
      }

      // 2. Use Commander active if ready
      if (this.isCommanderActiveReady(team)) {
        const cmd = CardReg.getCommander(me.commanderId);
        if (cmd?.targetMode === 'ally') {
          const allies = this.getAllBoardCards(team).sort((a, b) => (b.power || 0) - (a.power || 0));
          const target = allies.find(c => cmd.id !== 'cmd_warden_oakhaven' || !c.shield) || allies[0];
          if (target) this.executeCommanderEffect(team, team, target);
        } else if (cmd?.targetMode === 'enemy') {
          const enemies = this.getAllBoardCards(oppTeam).filter(c => !(c.frozenTurns > 0)).sort((a, b) => (b.power || 0) - (a.power || 0));
          if (enemies[0]) this.executeCommanderEffect(team, oppTeam, enemies[0]);
        } else {
          this.executeCommanderEffect(team, null, null);
        }
      }

      // 3. Set a face-down Spell or Trap if slot is empty
      if (this.canSetAnySpellTrap(team)) {
        const stCard = (me.hand || []).find(c => c && (c.cardType === 'trap' || c.cardType === 'spell'));
        if (stCard) this.setSpellTrapCard(team, stCard.uid);
      }
    }

    runAiTurn() {
      if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];

      if (p2.hand.length === 0) {
        this.runAiSpellTrapAndCommander(2);
        this.passRound(2);
        return;
      }

      const myScore = this.getTotalScore(2);
      const oppScore = this.getTotalScore(1);

      // 1. If opponent already passed and AI is ahead, pass immediately!
      if (p1.passed && myScore > oppScore) {
        this.passRound(2);
        return;
      }

      // 2. If Round 1 or 2 (AI still has 2 gems) and trailing by 16+ with fewer cards, pass to save cards
      if (p2.gems === 2 && !p1.passed && (oppScore - myScore >= 16) && p2.hand.length <= p1.hand.length) {
        this.passRound(2);
        return;
      }

      // 2b. Round 2 with 1 card left & 2 gems: if playing the last card cannot win the round, pass to save it for Round 3
      if (this.shouldPassRound2ToSaveLastCard(2, 1, myScore, oppScore)) {
        this.passRound(2);
        return;
      }

      // 3. If AI is ahead by 14+ in Round 1 and opponent hasn't passed, consider passing to force card disadvantage
      if (this.state.round === 1 && !p1.passed && (myScore - oppScore >= 14) && p2.hand.length <= 5) {
        this.passRound(2);
        return;
      }

      // 4. Pick best unit card & row
      let bestChoice = null;
      let bestValue = -999;

      const unitHand = p2.hand.filter(c => c && c.row !== 'spell_trap' && c.row !== 'commander');
      unitHand.forEach(card => {
        const candidateRows = card.row === 'agile' ? ['melee', 'ranged'] : [card.row];
        candidateRows.forEach(rk => {
          const est = CardReg.estimateCardValue(card, rk, {
            game: this,
            team: 2,
            oppTeam: 1,
            myScore,
            oppScore
          });

          // If opponent already passed, prefer the smallest card that still wins the round
          if (p1.passed) {
            const needed = (oppScore - myScore) + 1;
            if (est >= needed) {
              const efficiency = 100 - est;
              if (efficiency > bestValue) {
                bestValue = efficiency;
                bestChoice = { card, row: rk };
              }
            }
          } else if (est > bestValue) {
            bestValue = est;
            bestChoice = { card, row: rk };
          }
        });
      });

      if (!bestChoice) {
        // If AI only holds Spell/Trap cards (no units), set one & finish or pass
        if (unitHand.length === 0) {
          this.runAiSpellTrapAndCommander(2);
          if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
          if (p1.passed && this.getTotalScore(2) <= oppScore) {
            this.passRound(2);
            return;
          }
          this.runAiAttacksAndEnd();
          return;
        }
        if (p1.passed) {
          this.passRound(2);
          return;
        }
        const fallback = unitHand[0];
        bestChoice = { card: fallback, row: fallback.row === 'agile' ? 'melee' : fallback.row };
      }

      this._pendingDeployAnimUntil = 0;
      this.playCardToRow(2, bestChoice.card.uid, bestChoice.row);
      const aiDelay = Math.max(950, (this._pendingDeployAnimUntil || 0) - Date.now() + 220);
      this.aiTimeout = setTimeout(() => {
        if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
        this.runAiSpellTrapAndCommander(2);
        this.runAiAttacksAndEnd();
      }, aiDelay);
    }

    runAiAttacksAndEnd() {
      if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;

      // Use any ally-boost abilities (e.g. Manson, Wolf Father) on unboosted allies first
      const booster = this.getAllBoardCards(2).find(c => this.getBoostableAlliesFor(c, 2).length > 0);
      if (booster) {
        const boostCandidates = this.getBoostableAlliesFor(booster, 2);
        if (booster.boostRoleAbility?.stat === 'shield') {
          boostCandidates.sort((a, b) => (b.power || 0) - (a.power || 0));
        }
        const allyTarget = boostCandidates[0];
        this.aiTimeout = setTimeout(() => {
          if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
          this.executeAllyBoost(2, booster, allyTarget);
          this.runAiAttacksAndEnd();
        }, 850);
        return;
      }

      const readyAttackers = this.canTeamAttackThisTurn(2)
        ? this.getAllBoardCards(2).filter(c => !c.attackedThisTurn && this.getValidAttackTargets(2, c.uid).length > 0)
        : [];

      if (readyAttackers.length === 0) {
        this.aiTimeout = setTimeout(() => {
          if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
          this.advanceTurn();
        }, 650);
        return;
      }

      const attacker = readyAttackers[0];
      const oppTargets = this.getValidAttackTargets(2, attacker.uid);
      // Prefer a target that will be destroyed (accounting for Twin Tide double-hit), otherwise highest-power target
      oppTargets.sort((a, b) => {
        const aKills = this.canAttackKillTarget(attacker, 2, a.card) ? 1 : 0;
        const bKills = this.canAttackKillTarget(attacker, 2, b.card) ? 1 : 0;
        if (bKills !== aKills) return bKills - aKills;
        return b.card.power - a.card.power;
      });
      const target = oppTargets[0];

      this.aiTimeout = setTimeout(() => {
        if (this.isMatchOver || !this.state || this.state.turnTeam !== 2) return;
        this.executeBoardAttack(2, attacker.uid, 1, target.card, target.rowKey);
        this.runAiAttacksAndEnd();
      }, 1250);
    }

    /**
     * Synchronous AI turn for either team (1 or 2), used by the batch simulator.
     */
    runAiTurnSync(team) {
      if (this.isMatchOver || !this.state || this.state.turnTeam !== team) return;
      const oppTeam = team === 1 ? 2 : 1;
      const me = this.state.players[team];
      const opp = this.state.players[oppTeam];

      if (me.passed) {
        this.advanceTurn();
        return;
      }

      if (me.hand.length === 0) {
        // Still use any ready board attackers before passing
        this._runAiBoardActionsSync(team, oppTeam);
        if (!this.isMatchOver && this.state.turnTeam === team && !me.passed) {
          this.passRound(team);
        }
        return;
      }

      const myScore = this.getTotalScore(team);
      const oppScore = this.getTotalScore(oppTeam);
      const passProfile = (this._simPassProfiles && this._simPassProfiles[team]) || 'standard';

      // 1. If opponent already passed and AI is ahead, pass immediately
      if (opp.passed && myScore > oppScore) {
        this.passRound(team);
        return;
      }

      // 1b. Round 2 with 1 card left & 2 gems: if playing the last card cannot win the round, pass to save it for Round 3
      if (passProfile !== 'never_early' && passProfile !== 'r2_bleed' && this.shouldPassRound2ToSaveLastCard(team, oppTeam, myScore, oppScore)) {
        this.passRound(team);
        return;
      }

      // Profile-specific passing rules (when opponent hasn't passed yet)
      if (!opp.passed) {
        if (passProfile === 'r1_dry_pass' && this.state.round === 1) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r1_two_card_bait' && this.state.round === 1 && (me.turnsThisRound || 0) >= 2) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r2_dry_pass_after_r1_win' && this.state.round === 2 && me.gems === 2 && opp.gems === 1) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r1_resilient_bail' && this.state.round === 1 && this.getAllBoardCards(team).some(c => c.resilient)) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'hand_advantage_lock' && me.gems === 2 && me.hand.length < opp.hand.length) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'micro_lead_pass' && this.state.round === 1 && (me.turnsThisRound || 0) >= 1 && myScore > oppScore) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r1_concede_behind' && me.gems === 2 && (oppScore - myScore >= 8)) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r1_tempo_bleed' && this.state.round === 1 && (myScore - oppScore >= 8) && me.hand.length <= 6) {
          this.passRound(team);
          return;
        }
        if (passProfile === 'r2_bleed' && this.state.round === 2 && me.gems === 2 && opp.gems === 1) {
          // Push Round 2 aggressively after winning Round 1: never pass early
        } else if (passProfile !== 'never_early') {
          // 2. Standard concede: Round 1 or 2 (AI still has 2 gems) and trailing by 16+ with fewer/equal cards
          if (me.gems === 2 && (oppScore - myScore >= 16) && me.hand.length <= opp.hand.length) {
            this.passRound(team);
            return;
          }
          // 3. Standard tempo pass: ahead by 14+ in Round 1
          if (this.state.round === 1 && (myScore - oppScore >= 14) && me.hand.length <= 5) {
            this.passRound(team);
            return;
          }
        }
      }

      // 4. Pick best card & row
      let bestChoice = null;
      let bestValue = -999;

      const unitHandSync = me.hand.filter(c => c && c.row !== 'spell_trap' && c.row !== 'commander');
      unitHandSync.forEach(card => {
        const candidateRows = card.row === 'agile' ? ['melee', 'ranged'] : [card.row];
        candidateRows.forEach(rk => {
          const est = CardReg.estimateCardValue(card, rk, {
            game: this,
            team,
            oppTeam,
            myScore,
            oppScore
          });

          if (opp.passed) {
            const needed = (oppScore - myScore) + 1;
            if (est >= needed) {
              const efficiency = 100 - est;
              if (efficiency > bestValue) {
                bestValue = efficiency;
                bestChoice = { card, row: rk };
              }
            }
          } else if (est > bestValue) {
            bestValue = est;
            bestChoice = { card, row: rk };
          }
        });
      });

      if (!bestChoice) {
        if (unitHandSync.length === 0) {
          this.runAiSpellTrapAndCommander(team);
          this._runAiBoardActionsSync(team, oppTeam);
          if (!this.isMatchOver && this.state.turnTeam === team && !me.passed) {
            this.advanceTurn();
          }
          return;
        }
        if (opp.passed) {
          this.passRound(team);
          return;
        }
        const fallback = unitHandSync[0];
        bestChoice = { card: fallback, row: fallback.row === 'agile' ? 'melee' : fallback.row };
      }

      if (Array.isArray(this._simCardsPlayed)) {
        this._simCardsPlayed.push({
          id: bestChoice.card.id,
          team,
          round: this.state.round
        });
      }

      this.playCardToRow(team, bestChoice.card.uid, bestChoice.row);
      this.runAiSpellTrapAndCommander(team);
      this._runAiBoardActionsSync(team, oppTeam);

      if (!this.isMatchOver && this.state.turnTeam === team && !me.passed) {
        this.advanceTurn();
      }
    }

    _runAiBoardActionsSync(team, oppTeam) {
      let guard = 0;
      while (!this.isMatchOver && guard < 30) {
        guard++;
        const booster = this.getAllBoardCards(team).find(c => this.getBoostableAlliesFor(c, team).length > 0);
        if (!booster) break;
        const boostCandidates = this.getBoostableAlliesFor(booster, team);
        if (booster.boostRoleAbility?.stat === 'shield') {
          boostCandidates.sort((a, b) => (b.power || 0) - (a.power || 0));
        }
        const allyTarget = boostCandidates[0];
        this.executeAllyBoost(team, booster, allyTarget);
      }

      guard = 0;
      while (!this.isMatchOver && guard < 40) {
        guard++;
        if (!this.canTeamAttackThisTurn(team)) break;
        const readyAttackers = this.getAllBoardCards(team).filter(
          c => !c.attackedThisTurn && this.getValidAttackTargets(team, c.uid).length > 0
        );
        if (readyAttackers.length === 0) break;

        const attacker = readyAttackers[0];
        const oppTargets = this.getValidAttackTargets(team, attacker.uid);
        oppTargets.sort((a, b) => {
          const aKills = this.canAttackKillTarget(attacker, team, a.card) ? 1 : 0;
          const bKills = this.canAttackKillTarget(attacker, team, b.card) ? 1 : 0;
          if (bKills !== aKills) return bKills - aKills;
          return b.card.power - a.card.power;
        });
        const target = oppTargets[0];
        this.executeBoardAttack(team, attacker.uid, oppTeam, target.card, target.rowKey);
      }
    }

    /**
     * Runs a complete Best-of-3 AI vs AI match synchronously and returns telemetry.
     */
    simulateMatch({ deck1 = null, deck2 = null, name1 = 'P1 AI', name2 = 'P2 AI', starterTeam = null, passProfile1 = 'standard', passProfile2 = 'standard', summoningSickness = false, prevLoserDraw3 = false, r3DrawCount = 2, fillHandTo5 = false, bothDraw3 = false, starterMode = 'winner', startHandSize = 7, commander1 = 'random', commander2 = 'random', includeSpecials = true, forcedSpecial1 = null, forcedSpecial2 = null } = {}) {
      this.headless = true;
      this.gameMode = 'sim';
      this.isMatchOver = false;
      this.winnerTeam = null;
      this._simRoundScores = [];
      this._simCardsPlayed = [];
      this._simPassEvents = [];
      this._simCommanderKoWinner = null;
      this._simPassProfiles = { 1: passProfile1, 2: passProfile2 };
      this._simSummoningSickness = Boolean(summoningSickness);
      this._simPrevLoserDraw3 = Boolean(prevLoserDraw3);
      this._simR3DrawCount = typeof r3DrawCount === 'number' ? r3DrawCount : 2;
      this._simFillHandTo5 = Boolean(fillHandTo5);
      this._simBothDraw3 = Boolean(bothDraw3);
      this._simStarterMode = starterMode || 'winner';

      const p1Deck = this.buildDeck([], deck1);
      const p2Deck = this.buildDeck([], deck2);

      const allCmds = Object.values(CardReg.COMMANDERS || {});
      const pickOne = (arr) => arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : null;
      const resolveCmdDef = (opt) => {
        if (!opt || opt === 'none') return null;
        if (opt === 'random') return pickOne(allCmds);
        return CardReg.COMMANDERS?.[opt] || null;
      };
      const p1CmdDef = resolveCmdDef(commander1);
      const p2CmdDef = resolveCmdDef(commander2);
      const p1CmdCard = p1CmdDef ? this.createCommanderInstance(p1CmdDef.id, `sim_p1_cmd_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`) : null;
      const p2CmdCard = p2CmdDef ? this.createCommanderInstance(p2CmdDef.id, `sim_p2_cmd_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`) : null;

      if (includeSpecials || forcedSpecial1 || forcedSpecial2) {
        const allST = Object.values(CardReg.SPELL_TRAP_CARDS || {});
        const spellPool = allST.filter(c => c.cardType === 'spell');
        const trapPool = allST.filter(c => c.cardType === 'trap');
        const seedSimSpecials = (deck, tag, forcedId = null) => {
          const forcedDef = forcedId ? CardReg.SPELL_TRAP_CARDS?.[forcedId] : null;
          if (!includeSpecials && !forcedDef) return;
          const spell = forcedDef?.cardType === 'spell' ? forcedDef : (includeSpecials ? pickOne(spellPool) : null);
          const trap = forcedDef?.cardType === 'trap' ? forcedDef : (includeSpecials ? pickOne(trapPool) : null);
          const extras = [
            spell ? this.createSpellTrapInstance(spell.id, `sim_${tag}_sp_${Math.random().toString(36).slice(2, 6)}`) : null,
            trap ? this.createSpellTrapInstance(trap.id, `sim_${tag}_tr_${Math.random().toString(36).slice(2, 6)}`) : null
          ].filter(Boolean);
          for (let k = 0; k < extras.length && deck.length > 0; k++) {
            deck.pop();
          }
          deck.push(...extras);
          for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
          }
        };
        seedSimSpecials(p1Deck, 'p1', forcedSpecial1);
        seedSimSpecials(p2Deck, 'p2', forcedSpecial2);
      }

      const p1DeckIds = p1Deck.map(c => c.id);
      const p2DeckIds = p2Deck.map(c => c.id);

      const handCount = Math.max(3, Math.min(12, Number(startHandSize) || 7));
      const p1Hand = p1Deck.splice(0, handCount);
      const p2Hand = p2Deck.splice(0, handCount);
      const firstTeam = (starterTeam === 1 || starterTeam === 2) ? starterTeam : (Math.random() < 0.5 ? 1 : 2);
      this._simLastRoundStarter = firstTeam;

      clearTimeout(this._mulliganRevealTimer);
      clearTimeout(this._mulliganReturnTimer);
      clearTimeout(this._mulliganRetreatTimer);

      this.state = {
        round: 1,
        turnTeam: firstTeam,
        mulliganActive: false,
        mulliganLeft: 0,
        mulliganSelectedUids: [],
        mulliganRevealing: false,
        mulliganReturning: false,
        mulliganRevealedUids: [],
        mulliganRetreating: false,
        playedCardThisTurn: false,
        setSpellTrapThisTurn: false,
        pendingTargetMode: null,
        selectedHandUid: null,
        selectedAttackerUid: null,
        inspectedCard: null,
        players: {
          1: {
            name: name1,
            gems: 2,
            roundWins: 0,
            passed: false,
            turnsThisRound: 0,
            commanderId: p1CmdCard ? p1CmdCard.id : null,
            commanderCard: p1CmdCard,
            commanderUsedThisRound: false,
            commanderUsedThisMatch: false,
            firstUnitPlayedThisRound: false,
            spellTrapSlot: null,
            _usedSpecialCards: [],
            meleeIceStormTurns: 0,
            meleeIceStormActiveThisTurn: false,
            rangedSmokeScreenTurns: 0,
            rangedSmokeScreenActiveThisTurn: false,
            deck: p1Deck,
            hand: p1Hand,
            graveyard: [],
            phoenixReborn: false,
            rows: { melee: [], ranged: [] }
          },
          2: {
            name: name2,
            gems: 2,
            roundWins: 0,
            passed: false,
            turnsThisRound: 0,
            commanderId: p2CmdCard ? p2CmdCard.id : null,
            commanderCard: p2CmdCard,
            commanderUsedThisRound: false,
            commanderUsedThisMatch: false,
            firstUnitPlayedThisRound: false,
            spellTrapSlot: null,
            _usedSpecialCards: [],
            meleeIceStormTurns: 0,
            meleeIceStormActiveThisTurn: false,
            rangedSmokeScreenTurns: 0,
            rangedSmokeScreenActiveThisTurn: false,
            deck: p2Deck,
            hand: p2Hand,
            graveyard: [],
            phoenixReborn: false,
            rows: { melee: [], ranged: [] }
          }
        }
      };

      let steps = 0;
      while (!this.isMatchOver && steps < 250) {
        steps++;
        this.runAiTurnSync(this.state.turnTeam);
      }

      if (!this.isMatchOver) {
        const g1 = this.state.players[1].gems;
        const g2 = this.state.players[2].gems;
        this.winnerTeam = g1 >= g2 ? 1 : 2;
        this.isMatchOver = true;
      }

      return {
        winner: this.winnerTeam,
        firstTeam,
        steps,
        hitStepLimit: steps >= 250,
        roundsPlayed: this._simRoundScores.length || this.state.round,
        roundScores: this._simRoundScores,
        p1Gems: this.state.players[1].gems,
        p2Gems: this.state.players[2].gems,
        p1CommanderId: p1CmdCard ? p1CmdCard.id : null,
        p2CommanderId: p2CmdCard ? p2CmdCard.id : null,
        commanderKoWin: Boolean(this._simCommanderKoWinner),
        p1DeckIds,
        p2DeckIds,
        cardsPlayed: this._simCardsPlayed,
        passEvents: this._simPassEvents
      };
    }

    // -------------------------------------------------------------------------
    // Match End & Overworld Rewards Integration
    // -------------------------------------------------------------------------
    finishMatch(winningTeam) {
      this.isMatchOver = true;
      this.winnerTeam = winningTeam;
      if (this.headless) return;
      const isPlayerVictory = winningTeam === 1;
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];
      const winnerTitle = isPlayerVictory ? `${p1.name.toUpperCase()} WINS!` : `${p2.name.toUpperCase()} WINS!`;

      const titleEl = document.getElementById('winner-title');
      const msgEl = document.getElementById('winner-message');
      if (titleEl) titleEl.textContent = winnerTitle;

      // Preserve all Overworld challenger & tournament reward flows
      if (this.currentChallenger?.isTutorial && msgEl) {
        this.closeTutorialBanner(true);
        const returnOverworldBtn = document.getElementById('btn-return-overworld');
        if (returnOverworldBtn) returnOverworldBtn.innerHTML = '🏠 Return to Rocky\'s House';
        msgEl.innerHTML = isPlayerVictory
          ? `🎓 <b>Tutorial Complete!</b> You won the practice match against <b>${p2.name}</b> — head back to challenge him for real!`
          : `🎓 <b>Tutorial Complete!</b> Great practice run against <b>${p2.name}</b> — now you're ready to challenge him for real!`;
      } else if (this.currentChallenger?.tournamentContext?.type === 'booster_bash' && msgEl) {
        document.getElementById('btn-rematch')?.classList.add('hidden');
        const returnOverworldBtn = document.getElementById('btn-return-overworld');
        if (returnOverworldBtn) returnOverworldBtn.innerHTML = '🃏 Return to Leo\'s Shop';
        if (!this._parkTourneyMatchRecorded && this.overworld?.recordBoosterBashMatchResult) {
          this._parkTourneyMatchRecorded = true;
          this.overworld.recordBoosterBashMatchResult(isPlayerVictory);
        }
        msgEl.innerHTML = isPlayerVictory
          ? `🏆 You defeated <b>${p2.name}</b> in Match ${this.currentChallenger.tournamentContext.round || 1}/3 of the <b>Booster Bash</b>!`
          : `⚔️ <b>${p2.name}</b> won Match ${this.currentChallenger.tournamentContext.round || 1}/3 of the <b>Booster Bash</b>!`;
      } else if (this.currentChallenger?.tournamentContext?.type === 'phone_duel_challenge' && msgEl) {
        const ctx = this.currentChallenger.tournamentContext;
        document.getElementById('btn-rematch')?.classList.add('hidden');
        if (!this._phoneDuelRecorded && this.overworld?.handlePhoneDuelChallengeResult) {
          this._phoneDuelRecorded = true;
          this.overworld.handlePhoneDuelChallengeResult(ctx.meetupId, isPlayerVictory);
        }
        if (isPlayerVictory) {
          let rewardBanner = '';
          if (ctx.rewardType === 'money' && ctx.rewardMoney > 0) {
            const moneyTxt = this.overworld?.formatMoney ? this.overworld.formatMoney(ctx.rewardMoney) : `$${Number(ctx.rewardMoney).toFixed(2)}`;
            rewardBanner = `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(16, 185, 129, 0.2); border: 1.5px solid #34d399; border-radius: 10px; color: #6ee7b7;">💵 <b>CASH PRIZE WON: +${moneyTxt}!</b></div>`;
          } else if (ctx.rewardType === 'card_pick') {
            rewardBanner = `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(245, 158, 11, 0.2); border: 1.5px solid #facc15; border-radius: 10px; color: #fde68a;">🃏 <b>CARD REWARD READY!</b> Return to the Overworld to pick 1 of 3 cards ${p2.name} used!</div>`;
          } else if (ctx.rewardType === 'standard_pack') {
            rewardBanner = `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(59, 130, 246, 0.2); border: 1.5px solid #60a5fa; border-radius: 10px; color: #bfdbfe;">📦 <b>STANDARD PACK WON!</b> 1× Mythos Base Booster Pack added to your Inventory!</div>`;
          } else if (ctx.rewardType === 'premium_pack') {
            rewardBanner = `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(168, 85, 247, 0.22); border: 1.5px solid #e879f9; border-radius: 10px; color: #f5d0fe;">💎 <b>PREMIUM PACK WON!</b> 1× 1st-Edition Premium Pack added to your Inventory!</div>`;
          } else {
            rewardBanner = `<div style="margin-top: 10px; color: #93c5fd;">🤝 Friendly Meetup Complete (+Bond)!</div>`;
          }
          msgEl.innerHTML = `🏆 You defeated <b>${p2.name}</b> in your scheduled Duel Challenge (${p1.gems}–${p2.gems} Gems)!${rewardBanner}`;
        } else {
          msgEl.innerHTML = `⚔️ <b>${p2.name}</b> took this scheduled Duel Challenge (${p1.gems}–${p2.gems} Gems).<div style="margin-top: 10px; color: #cbd5e1;">Good match! Your bond grew slightly (+Bond).</div>`;
        }
      } else if (this.currentChallenger?.tournamentContext?.type === 'oakhaven_league' && msgEl) {
        const ctx = this.currentChallenger.tournamentContext;
        document.getElementById('btn-rematch')?.classList.add('hidden');
        const returnOverworldBtn = document.getElementById('btn-return-overworld');
        if (returnOverworldBtn) returnOverworldBtn.innerHTML = '🏆 View League Standings';
        if (!this._leagueMatchRecorded && this.overworld?.recordOakhavenLeagueMatchResult) {
          this._leagueMatchRecorded = true;
          this.overworld.recordOakhavenLeagueMatchResult(ctx, isPlayerVictory, p1.gems, p2.gems);
        }
        const stageTxt = ctx.stage === 'group'
          ? `Week ${ctx.week} Match ${ctx.matchNum}`
          : (ctx.stage === 'final' ? 'Grand Final' : 'Semifinal');
        msgEl.innerHTML = isPlayerVictory
          ? `🏆 You defeated <b>${p2.name}</b> in Oakhaven League ${stageTxt} (${p1.gems}–${p2.gems} Rounds Won)!<div style="margin-top: 10px; color: #fde68a;">✨ Earned <b>+1 Pt</b> &amp; <b>+${p1.gems} Tiebreak Rounds</b>!</div>`
          : `⚔️ <b>${p2.name}</b> won Oakhaven League ${stageTxt} (${p1.gems}–${p2.gems}).<div style="margin-top: 10px; color: #cbd5e1;">Added <b>+${p1.gems}</b> tiebreak round${p1.gems === 1 ? '' : 's'} to your Season total.</div>`;
      } else if (this.currentChallenger?.id === 'pluto' && msgEl) {
        if (isPlayerVictory) {
          const activeEvent = this.overworld?.getCurrentDayEvent?.();
          const isWagerTuesday = activeEvent?.id === 'wager_tuesday';
          const wagerAmt = isWagerTuesday ? '$2.00' : '$1.00';
          msgEl.innerHTML = `
            You outsmarted <b>Pluto</b> in Mythos (${p1.gems}–${p2.gems} Gems)!<br>
            <div style="margin-top: 14px; padding: 12px 16px; background: rgba(16, 185, 129, 0.22); border: 2px solid #34d399; border-radius: 12px; color: #6ee7b7; text-align: center;">
              🪙 <b>WAGER WON: +${wagerAmt} GOLD!</b><br>
              <span style="font-size: 13px; color: #f8fafc;">Pluto paid out his ${wagerAmt} bet!</span>
            </div>
          `;
          this.overworld?.handlePlutoBattleResult?.(true);
        } else {
          msgEl.innerHTML = `<b>Pluto</b> won the Mythos match.<br><div style="margin-top: 12px; color: #fca5a5;">🪙 You lost your wager to Pluto.</div>`;
          this.overworld?.handlePlutoBattleResult?.(false);
        }
      } else if (isPlayerVictory && this.currentChallenger?.id === 'maya' && msgEl) {
        msgEl.innerHTML = `You defeated <b>Maya</b> in Mythos!<br><div style="margin-top: 12px; color: #86efac;">🌿 Maya: "Breathtaking card synergy!"</div>`;
        this.overworld?.handleMayaBattleResult?.(true);
      } else if (isPlayerVictory && this.currentChallenger?.id === 'silas' && msgEl) {
        msgEl.innerHTML = `You defeated <b>Silas</b> in Mythos!<br><div style="margin-top: 12px; color: #fde68a;">🪵 Silas: "Fine craftsmanship in your maneuvering!"</div>`;
        this.overworld?.handleSilasBattleResult?.(true);
      } else if (isPlayerVictory && this.currentChallenger?.id === 'nova' && msgEl) {
        msgEl.innerHTML = `You defeated <b>Nova</b> in Mythos!<br><div style="margin-top: 12px; color: #e9d5ff;">✨ Earned +$2.00 & Pegasus Foil Card!</div>`;
        this.overworld?.handleNovaBattleResult?.(true);
      } else if (this.currentChallenger?.id === 'berto' && msgEl) {
        document.getElementById('btn-rematch')?.classList.add('hidden');
        if (isPlayerVictory) {
          msgEl.innerHTML = `You defeated <b>Berto</b> in Mythos!<br><div style="margin-top: 12px; color: #fde68a;">🃏 Berto: "Alright, alright—you backed it up! Return to the Bistro to claim 1 of 3 cards before I blow this joint!"</div>`;
          this.overworld?.handleBertoBattleResult?.(true);
        } else {
          msgEl.innerHTML = `<b>Berto</b> won the Mythos match.<br><div style="margin-top: 12px; color: #fca5a5;">😏 Berto: "Told you! Still undefeated on Tuesdays—don't bother asking for a rematch today!"</div>`;
          this.overworld?.handleBertoBattleResult?.(false);
        }
      } else if (this.currentChallenger?.id === 'evelyn' && msgEl) {
        if (isPlayerVictory) {
          msgEl.innerHTML = `You defeated <b>Ms. Evelyn</b> in Mythos!<br><div style="margin-top: 12px; color: #fde68a;">🏫 Ms. Evelyn: "Splendid strategy and poise! Oakhaven Elementary is proud to have a duelist of your caliber."</div>`;
        } else {
          msgEl.innerHTML = `<b>Ms. Evelyn</b> won the Academy exhibition match.<br><div style="margin-top: 12px; color: #cbd5e1;">🏫 Ms. Evelyn: "A thoughtful effort! Adjust your deck synergies in the Binder and challenge me again anytime."</div>`;
        }
      } else if (this.currentChallenger?.tournamentContext?.type === 'park_monday_rr' && msgEl) {
        document.getElementById('btn-rematch')?.classList.add('hidden');
        const returnOverworldBtn = document.getElementById('btn-return-overworld');
        if (returnOverworldBtn) returnOverworldBtn.innerHTML = '🏆 View Tournament Bracket';
        const margin = (p1.gems - p2.gems) * 10;
        let summary = null;
        if (!this._parkTourneyMatchRecorded && this.overworld?.recordParkMondayMatchResult) {
          this._parkTourneyMatchRecorded = true;
          summary = this.overworld.recordParkMondayMatchResult(this.currentChallenger, isPlayerVictory, margin);
        }
        msgEl.innerHTML = isPlayerVictory
          ? `You defeated <b>${p2.name}</b> in Round ${this.currentChallenger.tournamentContext.round || 1} of the Monday Casual Round Robin!`
          : `<b>${p2.name}</b> won Round ${this.currentChallenger.tournamentContext.round || 1}.`;
        if (summary?.completed) {
          msgEl.innerHTML += `<br><div style="margin-top: 10px; color: #fde68a;">🏆 Tournament Complete! Rank: #${summary.playerRank}</div>`;
        }
      } else if (isPlayerVictory && this.currentChallenger && msgEl) {
        const unlockedBinderNow = !this.overworld?.hasOldCardBinder;
        if (unlockedBinderNow) {
          this.overworld?.grantOldCardBinder?.(this.currentChallenger, { showCelebration: true });
        }
        msgEl.innerHTML = unlockedBinderNow
          ? `You defeated <b>${this.currentChallenger.name}</b> in Mythos!<br><div style="margin-top: 12px; color: #93c5fd;">🎁 Old Card Binder unlocked in Overworld!</div>`
          : `You defeated <b>${this.currentChallenger.name}</b> in Mythos!`;
      } else if (msgEl) {
        msgEl.textContent = isPlayerVictory
          ? `You outscored ${p2.name} across ${this.state.round} rounds!`
          : `${p2.name} claimed victory in Round ${this.state.round}.`;
      }

      const activeEvent = this.overworld?.getCurrentDayEvent?.();
      if (!this.currentChallenger?.isTutorial && isPlayerVictory && activeEvent?.id === 'league_night' && this.overworld && msgEl) {
        this.overworld.gold = Math.round(((this.overworld.gold || 0) + 1.50) * 100) / 100;
        this.overworld.updateHUDSaveInfo?.();
        msgEl.innerHTML += `<div style="margin-top: 10px; color: #93c5fd;">🏆 Friday Night Mythos League Bounty: +$1.50!</div>`;
      }

      if (
        !this._firstBattleRewardChecked &&
        !this.currentChallenger?.isTutorial &&
        isPlayerVictory &&
        this.gameMode === 'ai' &&
        this.currentChallenger?.id &&
        this.overworld?.grantFirstBattleReward
      ) {
        this._firstBattleRewardChecked = true;
        const firstReward = this.overworld.grantFirstBattleReward(this.currentChallenger, this._lastOpponentDeckIds || []);
        if (firstReward && msgEl) {
          let rewardLine = '';
          if (firstReward.type === 'money') {
            rewardLine = `💵 <b>+$${firstReward.amount.toFixed(2)}</b> cash bonus!`;
          } else if (firstReward.type === 'base_pack') {
            rewardLine = `🃏 <b>1× Unopened Mythos Base Card Pack</b> added to your bag!`;
          } else if (firstReward.type === 'premium_pack') {
            rewardLine = `💎 <b>1× 1st-Edition Mythos Premium Pack</b> added to your bag!`;
          } else if (firstReward.type === 'card_pick') {
            rewardLine = `⭐ <b>Rare 5% Drop!</b> Pick a <b>3★–5★</b> card from ${firstReward.npcName}'s deck upon returning to Overworld!`;
          }
          if (rewardLine) {
            msgEl.innerHTML += `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(245, 158, 11, 0.16); border: 1px solid #f59e0b; border-radius: 10px; color: #fef3c7;">🎁 <b>First Battle Reward:</b> ${rewardLine}</div>`;
          }
        }
      }

      if (
        !this._barnClubRewardChecked &&
        !this.currentChallenger?.isTutorial &&
        this.gameMode === 'ai' &&
        this.overworld?.currentArea === 'haystack_barn_club_interior' &&
        this.overworld?.grantBarnClubhouseReward
      ) {
        this._barnClubRewardChecked = true;
        const barnReward = this.overworld.grantBarnClubhouseReward(this.currentChallenger, isPlayerVictory);
        if (barnReward && msgEl) {
          if (barnReward.outcome === 'win') {
            msgEl.innerHTML += `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(234, 179, 8, 0.16); border: 1px solid #eab308; border-radius: 10px; color: #fef9c3;">${barnReward.icon} <b>Barn Clubhouse Prize (${barnReward.streak}-Win Streak):</b> <b>${barnReward.label}</b> added to your bag!</div>`;
          } else {
            msgEl.innerHTML += `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(99, 102, 241, 0.16); border: 1px solid #818cf8; border-radius: 10px; color: #e0e7ff;">🫐 <b>Barn Clubhouse Consolation Prize:</b> <b>1× Basket of Berries</b> added to your bag!</div>`;
          }
        }
      }

      if (
        !this.currentChallenger?.isTutorial &&
        isPlayerVictory &&
        this.gameMode === 'ai' &&
        this.currentChallenger?.id === 'pier_finn' &&
        this.overworld?.grantOldFinnFishingPole?.()
      ) {
        if (msgEl) {
          msgEl.innerHTML += `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(14, 165, 233, 0.18); border: 1px solid #38bdf8; border-radius: 10px; color: #e0f2fe;">🎣 <b>Old Finn's Gift:</b> You received <b>Old Finn's Oak Fishing Pole</b>! Equip it from your Inventory to cast into Meadowbrook Lake!</div>`;
        }
      }

      if (
        !this.currentChallenger?.isTutorial &&
        isPlayerVictory &&
        this.gameMode === 'ai' &&
        this.currentChallenger?.id === 'arcade_zeke' &&
        this.overworld?.onArcadeZekeQuestVictory?.()
      ) {
        if (msgEl) {
          msgEl.innerHTML += `<div style="margin-top: 12px; padding: 10px 14px; background: rgba(245, 158, 11, 0.18); border: 1px solid #f59e0b; border-radius: 10px; color: #fef3c7;">📦 <b>Missing Booster Shipment:</b> Zeke handed over <b>Leo's 1st-Edition Booster Crate</b>! Check in with <b>Chief Miller</b> at the Police Station before returning it to Leo.</div>`;
        }
      }

      if (!this.currentChallenger?.isTutorial && this.gameMode === 'ai') {
        if (this.overworld) {
          if (isPlayerVictory) {
            this.overworld.wins = (this.overworld.wins || 0) + 1;
          } else {
            this.overworld.losses = (this.overworld.losses || 0) + 1;
          }
        }
        if (!this._wearAppliedThisMatch && window.MythosCardGrading?.applyWear) {
          this._wearAppliedThisMatch = true;
          const sleeveTier = this.overworld?.deckSleeveTier || 'none';
          const wornNames = [];
          let hasAnyUnsleeved = false;

          if (Array.isArray(this.overworld?.playingDeck)) {
            const allP1Cards = [
              ...(p1.deck || []),
              ...(p1.hand || []),
              ...(p1.graveyard || []),
              ...(p1.rows?.melee || []),
              ...(p1.rows?.ranged || []),
              ...(p1.rows?.siege || [])
            ];
            for (const bc of allP1Cards) {
              if (!Number.isInteger(bc?.deckIndex)) continue;
              const deckEntry = this.overworld.playingDeck[bc.deckIndex];
              if (!deckEntry || !deckEntry.condition) continue;
              const cardSleeveTier = deckEntry.condition.sleeveTier || sleeveTier || 'none';
              if (!deckEntry.condition.isGraded && cardSleeveTier === 'none') {
                hasAnyUnsleeved = true;
              }
              const res = window.MythosCardGrading.applyWear(
                deckEntry.condition,
                bc._playedInMatch ? 'duel_played' : 'duel_deck',
                cardSleeveTier
              );
              if (res?.damaged) {
                wornNames.push(`${bc.name} (${res.summary})`);
              }
            }
          }

          if (p1?.commanderCard?.condition) {
            const cmdCard = p1.commanderCard;
            const cmdSleeveTier = cmdCard.condition.sleeveTier || sleeveTier || 'none';
            if (!cmdCard.condition.isGraded && cmdSleeveTier === 'none') {
              hasAnyUnsleeved = true;
            }
            const cmdRes = window.MythosCardGrading.applyWear(
              cmdCard.condition,
              'duel_played',
              cmdSleeveTier
            );
            this.saveCommanderCondition(cmdCard.id, cmdCard.condition);
            if (cmdRes?.damaged) {
              wornNames.push(`${cmdCard.name} (${cmdRes.summary})`);
            }
          }

          const seenSpecialUids = new Set();
          const p1SpecialCards = [
            ...(p1.deck || []),
            ...(p1.hand || []),
            ...(p1.graveyard || []),
            ...(p1._usedSpecialCards || []),
            ...(p1.spellTrapSlot?.card ? [p1.spellTrapSlot.card] : [])
          ].filter(c => {
            if (!c || (c.cardType !== 'trap' && c.cardType !== 'spell') || !c.condition) return false;
            if (seenSpecialUids.has(c.uid)) return false;
            seenSpecialUids.add(c.uid);
            return true;
          });
          for (const stCard of p1SpecialCards) {
            const stSleeveTier = stCard.condition.sleeveTier || sleeveTier || 'none';
            if (!stCard.condition.isGraded && stSleeveTier === 'none') {
              hasAnyUnsleeved = true;
            }
            const wasPlayed = Boolean(stCard._playedInMatch || p1.spellTrapSlot?.card?.uid === stCard.uid);
            const stRes = window.MythosCardGrading.applyWear(
              stCard.condition,
              wasPlayed ? 'duel_played' : 'duel_deck',
              stSleeveTier
            );
            this.saveCommanderCondition(stCard.id, stCard.condition);
            if (stRes?.damaged) {
              wornNames.push(`${stCard.name} (${stRes.summary})`);
            }
          }

          if (wornNames.length > 0 && msgEl) {
            const sleeveHint = hasAnyUnsleeved ? ' • Tip: sleeve cards with Pro Sleeves ($0.50) or Pro Matte ($1.00)!' : '';
            msgEl.innerHTML += `<div style="margin-top: 10px; padding: 8px 12px; background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(248, 113, 113, 0.45); border-radius: 9px; font-size: 12px; color: #fecaca;">⚠️ <b>Play Wear:</b> ${wornNames.slice(0, 3).join(', ')}${wornNames.length > 3 ? ` +${wornNames.length - 3} more` : ''}${sleeveHint}</div>`;
          }
        }
        if (this.overworld) {
          this.overworld.saveWorldData?.(this.overworld.draftAppearance);
          this.overworld.refreshIntroScreen?.();
        }
      }

      this.elWinnerModal?.classList.remove('hidden');
      this.log(`🏆 MATCH OVER: ${winnerTitle}`, 'system');
    }

    resetMatch() {
      this.elWinnerModal?.classList.add('hidden');
      this.startNewGwentMatch();
    }

    // -------------------------------------------------------------------------
    // Rendering
    // -------------------------------------------------------------------------
    syncBorderCometOverlay(el, active, color = 'gold', radius = 10) {
      if (!el) return;
      const existing = el.querySelector(':scope > svg.gwent-border-runner-svg');
      if (!active) {
        if (existing) existing.remove();
        return;
      }

      const palette = color === 'red'
        ? {
            track: 'rgba(239, 68, 68, 0.24)',
            glow: 'rgba(239, 68, 68, 0.55)',
            core: '#fca5a5',
            shadow: 'drop-shadow(0 0 6px rgba(239, 68, 68, 0.95))'
          }
        : {
            track: 'rgba(251, 191, 36, 0.24)',
            glow: 'rgba(251, 191, 36, 0.55)',
            core: '#fef08a',
            shadow: 'drop-shadow(0 0 6px rgba(251, 191, 36, 0.95))'
          };

      let svg = existing;
      if (!svg) {
        svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'gwent-border-runner-svg');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML =
          '<rect class="gwent-border-runner-track"></rect>' +
          '<rect class="gwent-border-runner-glow"></rect>' +
          '<rect class="gwent-border-runner-core"></rect>';
        el.prepend(svg);
      }

      const applyGeomAndColors = () => {
        const curSvg = el.querySelector(':scope > svg.gwent-border-runner-svg');
        if (!curSvg) return;
        const w = Math.max(40, Math.round(el.clientWidth + 2));
        const h = Math.max(24, Math.round(el.clientHeight + 2));
        const stroke = 2.6;
        const inset = stroke / 2;
        const rx = Math.max(2, Math.min(radius, h / 2 - 2));
        const rw = Math.max(4, w - stroke);
        const rh = Math.max(4, h - stroke);

        curSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        const rects = curSvg.querySelectorAll('rect');
        rects.forEach(r => {
          r.setAttribute('x', inset);
          r.setAttribute('y', inset);
          r.setAttribute('width', rw);
          r.setAttribute('height', rh);
          r.setAttribute('rx', rx);
          r.setAttribute('ry', rx);
          r.setAttribute('pathLength', '100');
        });

        const [track, glow, core] = rects;
        if (track) {
          track.setAttribute('stroke', palette.track);
          track.setAttribute('stroke-width', stroke);
        }
        if (glow) {
          glow.setAttribute('stroke', palette.glow);
          glow.setAttribute('stroke-width', 6.5);
        }
        if (core) {
          core.setAttribute('stroke', palette.core);
          core.setAttribute('stroke-width', stroke);
          core.style.filter = palette.shadow;
        }
      };

      applyGeomAndColors();

      if (!el._cometRO && typeof ResizeObserver === 'function') {
        el._cometRO = new ResizeObserver(() => applyGeomAndColors());
        el._cometRO.observe(el);
      }
    }

    render() {
      if (this.headless || !this.state) return;
      const p1 = this.state.players[1];
      const p2 = this.state.players[2];
      const s1 = this.getTotalScore(1);
      const s2 = this.getTotalScore(2);

      // Header tracker
      const roundNumEl = document.getElementById('round-num');
      if (roundNumEl) roundNumEl.textContent = `${this.state.round}/3`;
      const t1Beasts = document.getElementById('team1-beasts');
      const t2Beasts = document.getElementById('team2-beasts');
      if (t1Beasts) t1Beasts.textContent = `Power: ${s1} • ${'💎'.repeat(p1.gems)}`;
      if (t2Beasts) t2Beasts.textContent = `Power: ${s2} • ${'💎'.repeat(p2.gems)}`;
      document.getElementById('team1-badge')?.classList.toggle('active', this.state.turnTeam === 1);
      document.getElementById('team2-badge')?.classList.toggle('active', this.state.turnTeam === 2);

      // Left Sidebar Scoreboards
      document.getElementById('gwent-p1-name').textContent = p1.name;
      document.getElementById('gwent-p2-name').textContent = p2.name;
      document.getElementById('gwent-p1-score').textContent = s1;
      document.getElementById('gwent-p2-score').textContent = s2;
      document.getElementById('gwent-p1-hand-count').textContent = p1.hand.length;
      document.getElementById('gwent-p1-deck-count').textContent = p1.deck.length;
      document.getElementById('gwent-p2-hand-count').textContent = p2.hand.length;
      document.getElementById('gwent-p2-deck-count').textContent = p2.deck.length;

      document.getElementById('gwent-p1-box')?.classList.toggle('active-turn', this.state.turnTeam === 1 && !this.state.mulliganActive);
      document.getElementById('gwent-p2-box')?.classList.toggle('active-turn', this.state.turnTeam === 2 && !this.state.mulliganActive);
      document.getElementById('gwent-p1-passed')?.classList.toggle('hidden', !p1.passed);
      document.getElementById('gwent-p2-passed')?.classList.toggle('hidden', !p2.passed);
      document.getElementById('hud-opp-passed')?.classList.toggle('hidden', !p2.passed);
      document.querySelector('.gwent-side-player')?.classList.toggle('team-passed', Boolean(p1.passed));
      document.querySelector('.gwent-side-opp')?.classList.toggle('team-passed', Boolean(p2.passed));
      const showTurnHighlight = !this.state.mulliganActive && !this.isMatchOver;
      const isAutoEnding = Boolean(this.state.autoEndingTurn);
      const turnTeam = this.state.turnTeam;
      const turnPlayer = this.state.players[turnTeam];
      const isControllableTurn = showTurnHighlight && !isAutoEnding && (this.gameMode === '2p' || turnTeam === 1) && !turnPlayer.passed;
      const hasPlaceableHand = (turnPlayer.hand || []).some(c => c && (c.row === 'agile' || c.row === 'melee' || c.row === 'ranged'));
      const canPlayCardNow = isControllableTurn && !this.state.playedCardThisTurn && hasPlaceableHand;
      const canAttackTurn = this.canTeamAttackThisTurn(turnTeam);
      const readyBoardActionCount = isControllableTurn
        ? this.getAllBoardCards(turnTeam).filter(c =>
            (canAttackTurn && !c.attackedThisTurn && this.getValidAttackTargets(turnTeam, c.uid).length > 0) ||
            this.getBoostableAlliesFor(c, turnTeam).length > 0
          ).length
        : 0;

      const p1SideEl = document.querySelector('.gwent-side-player');
      const p2SideEl = document.querySelector('.gwent-side-opp');
      const handTrayEl = document.querySelector('.gwent-hand-tray');
      const p1HasActions = isControllableTurn && turnTeam === 1 && readyBoardActionCount > 0;
      const p2HasActions = isControllableTurn && turnTeam === 2 && readyBoardActionCount > 0;

      p1SideEl?.classList.toggle('active-turn-side', showTurnHighlight && turnTeam === 1);
      p2SideEl?.classList.toggle('active-turn-side', showTurnHighlight && turnTeam === 2);
      p1SideEl?.classList.toggle('has-board-actions', p1HasActions);
      p2SideEl?.classList.toggle('has-board-actions', p2HasActions);
      handTrayEl?.classList.toggle('can-play-card', canPlayCardNow);

      this.syncBorderCometOverlay(p1SideEl, p1HasActions, 'red', 10);
      this.syncBorderCometOverlay(p2SideEl, p2HasActions, 'red', 10);
      this.syncBorderCometOverlay(handTrayEl, canPlayCardNow, 'gold', 10);

      const checklistEl = document.getElementById('gwent-turn-checklist');
      const playPillEl = document.getElementById('phase-pill-play');
      const attackPillEl = document.getElementById('phase-pill-attack');
      if (checklistEl) {
        checklistEl.classList.toggle('hidden', !isControllableTurn);
        if (isControllableTurn) {
          if (playPillEl) {
            if (this.state.playedCardThisTurn) {
              playPillEl.className = 'gwent-phase-pill phase-done';
              playPillEl.textContent = '✅ Card Played';
            } else if (canPlayCardNow) {
              playPillEl.className = 'gwent-phase-pill phase-gold-ready';
              playPillEl.textContent = '🃏 Play a Card';
            } else {
              playPillEl.className = 'gwent-phase-pill phase-locked';
              playPillEl.textContent = '🃏 No Cards Left';
            }
          }
          if (attackPillEl) {
            if (readyBoardActionCount > 0) {
              attackPillEl.className = 'gwent-phase-pill phase-attack-ready';
              attackPillEl.textContent = `⚔️ ${readyBoardActionCount} Action${readyBoardActionCount === 1 ? '' : 's'} Ready`;
            } else if (!canAttackTurn) {
              attackPillEl.className = 'gwent-phase-pill phase-locked';
              attackPillEl.textContent = '⏳ Attacks Next Turn';
            } else {
              attackPillEl.className = 'gwent-phase-pill phase-done';
              attackPillEl.textContent = '✅ Board Actions Done';
            }
          }
        }
      }

      this.renderGems('gwent-p1-gems', p1.gems);
      this.renderGems('gwent-p2-gems', p2.gems);
      this.renderBoardRounds(p1, p2);
      this.renderCommandWings();

      document.getElementById('gwent-round-pill').textContent = `ROUND ${this.state.round} • BEST OF 3`;
      document.getElementById('gwent-center-badge').textContent = `MYTHOS • ROUND ${this.state.round}`;
      document.getElementById('gwent-turn-banner').textContent = this.state.mulliganActive
        ? `Opening Mulligan (${this.state.mulliganLeft} left)`
        : (this.state.turnTeam === 1 ? `☀️ ${p1.name}'s Turn` : `🌙 ${p2.name}'s Turn`);

      // End Turn & Pass Buttons (Sidebar + Floating HUD)
      const canAct = !this.isMatchOver && !this.state.mulliganActive && !isAutoEnding && (this.gameMode === '2p' || this.state.turnTeam === 1) && !this.state.players[this.state.turnTeam].passed;
      const endTurnBtn = document.getElementById('btn-gwent-end-turn');
      if (endTurnBtn) {
        endTurnBtn.disabled = !canAct;
        endTurnBtn.classList.toggle('auto-ending', isAutoEnding);
        endTurnBtn.textContent = isAutoEnding ? '⏭️ AUTO-ENDING...' : '⏭️ END TURN';
      }
      const hudEndTurnBtn = document.getElementById('hud-btn-end-turn');
      if (hudEndTurnBtn) {
        hudEndTurnBtn.disabled = !canAct;
        hudEndTurnBtn.classList.toggle('auto-ending', isAutoEnding);
        hudEndTurnBtn.textContent = isAutoEnding ? '⏭️ Auto-Ending...' : '⏭️ End Turn';
      }
      const passBtn = document.getElementById('btn-gwent-pass');
      if (passBtn) passBtn.disabled = !canAct;
      const hudPassBtn = document.getElementById('hud-btn-pass');
      if (hudPassBtn) hudPassBtn.disabled = !canAct;

      const hudP1 = document.getElementById('hud-p1-score');
      if (hudP1) hudP1.textContent = s1;
      const hudP2 = document.getElementById('hud-p2-score');
      if (hudP2) hudP2.textContent = s2;
      const hudRnd = document.getElementById('hud-round-pill');
      if (hudRnd) hudRnd.textContent = `R${this.state.round}`;

      // Mulligan Bar
      const mullBar = document.getElementById('gwent-mulligan-bar');
      const mullSub = document.getElementById('mulligan-sub');
      const mullConfirmBtn = document.getElementById('btn-mulligan-confirm');
      const mullDoneBtn = document.getElementById('btn-mulligan-done');
      const mullSelectedCount = (this.state.mulliganSelectedUids || []).length;
      const isMulliganRevealing = Boolean(this.state.mulliganActive && this.state.mulliganRevealing);
      if (mullBar) mullBar.classList.toggle('hidden', !this.state.mulliganActive);
      if (mullSub) {
        mullSub.innerHTML = isMulliganRevealing
          ? `✨ <b>New card(s) drawn!</b> Adding them to your hand...`
          : `Select up to <b>${this.state.mulliganLeft} card(s)</b> in your hand to move them to the center, then click <b>Mulligan</b> (or press Ready).`;
      }
      if (mullConfirmBtn) {
        mullConfirmBtn.disabled = !this.state.mulliganActive || isMulliganRevealing || mullSelectedCount === 0;
        mullConfirmBtn.textContent = isMulliganRevealing
          ? '✨ Drawing...'
          : `🔄 Mulligan (${mullSelectedCount}/${this.state.mulliganLeft})`;
      }
      if (mullDoneBtn) {
        mullDoneBtn.disabled = isMulliganRevealing;
      }

      // Card Inspector
      this.renderInspector(this.state.inspectedCard);

      // Opponent Hand Strip (hidden backs)
      const oppHandEl = document.getElementById('gwent-opp-hand');
      if (oppHandEl) {
        oppHandEl.innerHTML = '';
        for (let i = 0; i < p2.hand.length; i++) {
          const back = document.createElement('img');
          back.src = 'Cards/Mythos_Card_Back.png';
          back.className = 'gwent-card-back-mini';
          back.alt = 'Hidden Card';
          oppHandEl.appendChild(back);
        }
      }

      // 6 Combat Rows
      const activePlayer = this.state.players[this.state.turnTeam];
      const selectedCard = activePlayer.hand.find(c => c.uid === this.state.selectedHandUid);
      const canPlaySelected = !this.isMatchOver
        && !this.state.mulliganActive
        && !activePlayer.passed
        && !this.state.playedCardThisTurn
        && !(this.gameMode === 'ai' && this.state.turnTeam !== 1)
        && Boolean(selectedCard);
      [1, 2].forEach(team => {
        const boardTotalEl = document.getElementById(`board-total-score-${team}`);
        if (boardTotalEl) boardTotalEl.textContent = this.getTotalScore(team);

        ['melee', 'ranged'].forEach(rk => {
          const scoreEl = document.getElementById(`score-${team}-${rk}`);
          if (scoreEl) scoreEl.textContent = this.getRowScore(team, rk);

          const rowEl = document.getElementById(`row-${team}-${rk}`);
          const isValidDrop = canPlaySelected && team === this.state.turnTeam && (selectedCard.row === 'agile' || selectedCard.row === rk);
          const tp = this.state.players[team];
          const iceTurnsLeft = rk === 'melee'
            ? ((tp?.meleeIceStormTurns || 0) + (tp?.meleeIceStormActiveThisTurn ? 1 : 0))
            : 0;
          const smokeTurnsLeft = rk === 'ranged'
            ? ((tp?.rangedSmokeScreenTurns || 0) + (tp?.rangedSmokeScreenActiveThisTurn ? 1 : 0))
            : 0;
          if (rowEl) {
            rowEl.classList.toggle('valid-drop', Boolean(isValidDrop));
            rowEl.classList.toggle('row-ice-storm', iceTurnsLeft > 0);
            rowEl.classList.toggle('row-smoke-screen', smokeTurnsLeft > 0);
            rowEl.querySelector('.gwent-row-ice-overlay')?.remove();
            rowEl.querySelector('.gwent-row-smoke-overlay')?.remove();
            if (iceTurnsLeft > 0) {
              const iceOverlay = document.createElement('div');
              iceOverlay.className = 'gwent-row-ice-overlay';
              iceOverlay.innerHTML = `${this.buildIceShardCornersHtml('row')}<span class="gwent-row-ice-badge">❄️ ICE STORM • ${iceTurnsLeft}T</span>`;
              rowEl.appendChild(iceOverlay);
            }
            if (smokeTurnsLeft > 0) {
              const smokeOverlay = document.createElement('div');
              smokeOverlay.className = 'gwent-row-smoke-overlay';
              smokeOverlay.innerHTML = `
                <div class="smoke-plume p1"></div>
                <div class="smoke-plume p2"></div>
                <div class="smoke-plume p3"></div>
                <span class="gwent-row-smoke-badge">🌫️ SMOKE SCREEN • ${smokeTurnsLeft}T</span>
              `;
              rowEl.appendChild(smokeOverlay);
            }
          }

          const cardsEl = document.getElementById(`cards-${team}-${rk}`);
          if (cardsEl) {
            cardsEl.innerHTML = '';
            const rowCards = this.state.players[team].rows[rk];
            const showInsertSlots = Boolean(isValidDrop) && rowCards.length > 0;
            cardsEl.classList.toggle('insert-spread', showInsertSlots);

            const makeInsertSlot = (insertIdx) => {
              const slot = document.createElement('div');
              slot.className = 'gwent-insert-slot';
              slot.title = `Place ${selectedCard.name} here`;
              slot.textContent = '+';
              slot.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playCardToRow(team, this.state.selectedHandUid, rk, insertIdx);
              });
              return slot;
            };

            if (showInsertSlots) cardsEl.appendChild(makeInsertSlot(0));
            rowCards.forEach((c, idx) => {
              cardsEl.appendChild(this.createCardElement(c, true, team, rk));
              if (showInsertSlots) cardsEl.appendChild(makeInsertSlot(idx + 1));
            });
          }
        });
      });

      // Player Hand (shows active player's hand in 2P hotseat, or P1 during mulligan / AI mode)
      const viewingTeam = (!this.state.mulliganActive && this.gameMode === '2p') ? this.state.turnTeam : 1;
      const handEl = document.getElementById('gwent-player-hand');
      const hintEl = document.getElementById('gwent-hand-hint');
      if (hintEl) {
        const activeAttacker = this.state.selectedAttackerUid
          ? this.getAllBoardCards(this.state.turnTeam).find(c => c.uid === this.state.selectedAttackerUid)
          : null;
        if (this.state.mulliganActive) {
          const selCount = (this.state.mulliganSelectedUids || []).length;
          hintEl.textContent = `Mulligan: Click up to ${this.state.mulliganLeft} cards to select (${selCount} selected), then click Mulligan — or hold click to inspect.`;
        } else if (this.state.pendingTargetMode) {
          const pm = this.state.pendingTargetMode;
          hintEl.textContent = pm.kind === 'adjacent_attack'
            ? `${pm.title || pm.sourceName}: Hover any enemy card to see all 3 adjacent targets in the attack line, click to strike (or click ${pm.sourceName} to skip).`
            : `${pm.sourceName}: Click a glowing ${pm.targetType === 'ally' ? 'allied' : 'enemy'} card on the board (or click the slot again to cancel).`;
        } else if (activeAttacker) {
          const boostTargets = this.getBoostableAlliesFor(activeAttacker, this.state.turnTeam);
          const cfg = activeAttacker.boostRoleAbility || {};
          const isShieldBoost = cfg.stat === 'shield';
          const boostStatLabel = cfg.stat === 'armor' ? 'Armor' : 'Power';
          const boostAmt = cfg.amount || 1;
          const boostIcon = cfg.icon || (isShieldBoost ? '🔰' : (cfg.stat === 'armor' ? '🛡️' : '🐺'));
          const boostTargetLabel = cfg.role ? `${cfg.role} ally` : 'ally';
          const boostActionDesc = isShieldBoost ? 'grant it a Shield' : `give +${boostAmt} ${boostStatLabel}`;
          if (boostTargets.length > 0 && !activeAttacker.attackedThisTurn) {
            const atkDmg = Math.max(1, activeAttacker.power);
            const insteadNote = cfg.replacesAttack ? ' (in place of attacking)' : '';
            hintEl.textContent = `${boostIcon} ${activeAttacker.name} (${atkDmg} Dmg): Click a glowing ${boostTargetLabel} to ${boostActionDesc}${insteadNote}, or click an enemy to attack.`;
          } else if (boostTargets.length > 0) {
            hintEl.textContent = `${boostIcon} ${activeAttacker.name}: Click a glowing ${boostTargetLabel} to ${boostActionDesc}, or click ${activeAttacker.name} to cancel.`;
          } else {
            const atkDmg = Math.max(1, activeAttacker.power);
            hintEl.textContent = `⚔️ ${activeAttacker.name} ready (${atkDmg} Dmg): Click a glowing opposing card to attack, or click ${activeAttacker.name} again to cancel.`;
          }
        } else if (selectedCard && selectedCard.cardType === 'commander') {
          hintEl.textContent = `Selected ${selectedCard.name} (COMMANDER): Click the Commander Box beside Melee (or click the card again) to place it!`;
        } else if (selectedCard && (selectedCard.cardType === 'spell' || selectedCard.cardType === 'trap')) {
          hintEl.textContent = `Selected ${selectedCard.name} (${selectedCard.cardType.toUpperCase()}): Click your Spell/Trap Slot (or click the card again) to set face-down!`;
        } else if (canPlaySelected) {
          hintEl.textContent = `Selected ${selectedCard.name}: Click the left or right side of a board card (or a highlighted ${ROW_LABELS[selectedCard.row]} row) to deploy.`;
        } else if (this.state.playedCardThisTurn) {
          hintEl.textContent = `Card deployed! Click a glowing board card to attack, or click ⏭️ End Turn.`;
        } else if (!this.canTeamAttackThisTurn(this.state.turnTeam)) {
          hintEl.textContent = `First turn of Round ${this.state.round}: Click a hand card to deploy (attacks unlock on your next turn).`;
        } else {
          hintEl.textContent = `Click a hand card to play, click a ready board card to attack, or hold click to view details.`;
        }
      }
      const stagedUids = this.state.mulliganActive
        ? (this.state.mulliganRevealing ? (this.state.mulliganRevealedUids || []) : (this.state.mulliganSelectedUids || []))
        : [];
      if (handEl) {
        handEl.classList.toggle('mulligan-hand-out', Boolean(this.state.mulliganActive));
        handEl.classList.toggle('mulligan-retreating', Boolean(this.state.mulliganRetreating));
        handEl.innerHTML = '';
        this.state.players[viewingTeam].hand.forEach(c => {
          const el = this.createCardElement(c, false);
          if (c.uid === this.state.selectedHandUid) el.classList.add('selected');
          if (this.state.mulliganActive && stagedUids.includes(c.uid)) {
            el.classList.add('mulligan-in-center');
          }
          el.addEventListener('click', () => {
            if (el.dataset.longPressTriggered === '1') {
              delete el.dataset.longPressTriggered;
              return;
            }
            this.selectHandCard(c.uid);
          });
          handEl.appendChild(el);
        });
      }

      // Mulligan Center-Screen Stage (selected cards & newly drawn reveal cards)
      const battlefieldEl = document.getElementById('gwent-battlefield');
      let mullStage = document.getElementById('gwent-mulligan-stage');
      if (!mullStage && battlefieldEl) {
        mullStage = document.createElement('div');
        mullStage.id = 'gwent-mulligan-stage';
        mullStage.className = 'gwent-mulligan-stage hidden';
        battlefieldEl.appendChild(mullStage);
      }
      if (mullStage) {
        const showStage = Boolean(this.state.mulliganActive && stagedUids.length > 0);
        mullStage.classList.toggle('hidden', !showStage);
        mullStage.classList.toggle('is-revealing', Boolean(this.state.mulliganRevealing));
        mullStage.classList.toggle('is-returning', Boolean(this.state.mulliganReturning));
        mullStage.innerHTML = '';
        if (showStage) {
          const banner = document.createElement('div');
          banner.className = 'mulligan-stage-banner';
          banner.textContent = this.state.mulliganRevealing
            ? (stagedUids.length > 1 ? '✨ NEW CARDS DRAWN' : '✨ NEW CARD DRAWN')
            : '🔄 MULLIGAN QUEUE • Click card to return to hand';
          mullStage.appendChild(banner);

          const cardsWrap = document.createElement('div');
          cardsWrap.className = 'mulligan-stage-cards';
          const p1Hand = this.state.players[1].hand || [];
          stagedUids.forEach((uid, idx) => {
            const cardObj = p1Hand.find(c => c.uid === uid);
            if (!cardObj) return;
            const stageCard = this.createCardElement(cardObj, false);
            stageCard.classList.add('mulligan-stage-card');
            stageCard.style.animationDelay = `${idx * 70}ms`;
            if (this.state.mulliganRevealing) {
              stageCard.classList.add('is-new-card');
            } else {
              stageCard.title = 'Click to return card to your hand';
              stageCard.addEventListener('click', () => {
                if (stageCard.dataset.longPressTriggered === '1') {
                  delete stageCard.dataset.longPressTriggered;
                  return;
                }
                this.mulliganCard(cardObj.uid);
              });
            }
            cardsWrap.appendChild(stageCard);
          });
          mullStage.appendChild(cardsWrap);
        }
      }

      // Graveyards
      this.renderGraveyard(1);
      this.renderGraveyard(2);

      requestAnimationFrame(() => this.renderAttackTargetPreviewLine());
    }

    renderCommandWings() {
      if (!this.state || this.headless) return;
      const hideForTutorial = Boolean(this.tutorialState?.active);
      [1, 2].forEach(team => {
        const sideEl = document.querySelector(team === 1 ? '.gwent-side-player' : '.gwent-side-opp');
        if (!sideEl) return;
        let wing = sideEl.querySelector('.gwent-side-command-wing');
        if (!wing) {
          wing = document.createElement('div');
          wing.className = `gwent-side-command-wing ${team === 1 ? 'player' : 'opp'}`;
          sideEl.appendChild(wing);
        }

        const p = this.state.players[team];
        if (!p || hideForTutorial) {
          wing.classList.add('hidden');
          wing.innerHTML = '';
          return;
        }
        wing.classList.remove('hidden');

        const canControl = !this.isMatchOver && !this.state.mulliganActive && this.state.turnTeam === team && !p.passed && (this.gameMode === '2p' || team === 1);
        const selectedHand = this.state.selectedHandUid ? p.hand.find(c => c.uid === this.state.selectedHandUid) : null;

        // 1. Commander Box (aligned beside Melee row)
        const canPlaceSelectedCmd = canControl && !p.commanderId && selectedHand && selectedHand.cardType === 'commander';
        const cmdBox = document.createElement('div');

        if (!p.commanderId) {
          cmdBox.className = `gwent-cmd-slot is-empty${canPlaceSelectedCmd ? ' can-deploy' : ''}`;
          cmdBox.title = canPlaceSelectedCmd
            ? `Click to place ${selectedHand.name} in Commander Slot`
            : 'Commander Slot (Draw & play a Commander card from your deck)';
          cmdBox.innerHTML = `
            <div class="slot-empty-inner">
              <div class="slot-empty-icon">👑</div>
            </div>
          `;
          if (canPlaceSelectedCmd) {
            cmdBox.addEventListener('click', () => this.deployCommanderCard(team, selectedHand.uid));
          }
        } else {
          const cmd = CardReg.getCommander(p.commanderId);
          const cmdCard = p.commanderCard || this.createCommanderInstance(p.commanderId, `cmd_${team}`, this.getCommanderCondition(p.commanderId, team === 1));
          p.commanderCard = cmdCard;
          const cmdUsed = cmd.cooldown === 'match' ? p.commanderUsedThisMatch : p.commanderUsedThisRound;
          const cmdReady = canControl && this.isCommanderActiveReady(team);
          const cmdTargeted = this.state.pendingTargetMode?.kind === 'commander' && this.state.pendingTargetMode?.team === team;
          const exposed = !this.isMatchOver && this.isCommanderTargetable(team);
          const activeTeam = this.state.turnTeam;
          const canBeAttackedBySelected = Boolean(
            !this.isMatchOver &&
            !this.state.mulliganActive &&
            team !== activeTeam &&
            exposed &&
            this.state.selectedAttackerUid &&
            (this.gameMode === '2p' || activeTeam === 1) &&
            this.canTeamAttackThisTurn(activeTeam) &&
            !this.getAllBoardCards(activeTeam).find(c => c.uid === this.state.selectedAttackerUid)?.attackedThisTurn
          );
          const hp = Math.max(0, cmdCard.power ?? cmd.basePower ?? 12);
          const baseHp = cmdCard.basePower || cmd.basePower || 12;
          const powerClass = hp > baseHp ? 'boosted' : (hp < baseHp ? 'damaged' : '');
          const cmdDefensesHtml = (cmdCard.armor > 0 || cmdCard.shield)
            ? `<div class="gwent-card-defenses">${cmdCard.shield ? '<div class="gwent-card-shield-badge" title="Shield: Ignores next instance of damage">🔰</div>' : ''}${cmdCard.armor > 0 ? `<div class="gwent-card-armor">🛡️${cmdCard.armor}</div>` : ''}</div>`
            : '';
          const CG = window.MythosCardGrading;
          const hasArt = Boolean(cmd.cardImg);
          const isPassiveCmd = String(cmd.targetMode || '').startsWith('passive');
          const cmdActiveGlow = !this.isMatchOver && !this.state.mulliganActive && !cmdUsed && (isPassiveCmd || cmdReady);
          const cmdUnavailable = !this.isMatchOver && !this.state.mulliganActive && (cmdUsed || (!isPassiveCmd && canControl && !cmdReady));

          cmdBox.dataset.uid = cmdCard.uid;
          cmdBox.className = `gwent-cmd-slot has-card${hasArt ? ' has-art' : ''}${cmdActiveGlow ? ' is-active-glow' : ''}${cmdReady ? ' is-ready' : ''}${cmdUnavailable ? ' is-spent' : ''}${cmdTargeted ? ' is-targeting' : ''}${exposed ? ' is-exposed' : ''}${canBeAttackedBySelected ? ' attack-target' : ''}`;
          cmdBox.title = `${cmd.name} (HP: ${hp}/${baseHp}${cmdCard.armor > 0 ? ` • 🛡️${cmdCard.armor}` : ''})\n${exposed ? 'EXPOSED: Board is empty — can be attacked! Defeat wins the match!\n' : 'Protected while any unit is on your board.\n'}Passive (${cmd.passiveTitle}): ${cmd.passiveDesc}\nActive (${cmd.activeTitle}): ${cmd.activeDesc}\nRight-click to inspect card & condition.`;
          if (hasArt) {
            const artSrc = cmd.cardImg;
            const artStyle = CG?.getCardImgStyle ? CG.getCardImgStyle(cmdCard.condition) : '';
            const overlayHtml = (cmdCard.condition && CG?.renderConditionOverlayHtml)
              ? CG.renderConditionOverlayHtml(cmdCard.condition, { compact: true })
              : '';
            cmdBox.innerHTML = `
              <div class="cmd-slot-art-wrap">
                <img class="cmd-slot-art" src="${artSrc}" alt="${cmd.name}" style="${artStyle}" draggable="false">
                ${overlayHtml}
              </div>
              <div class="gwent-card-power ${powerClass}" title="Power: ${hp}">${hp}</div>
              ${cmdDefensesHtml}
            `;
          } else {
            cmdBox.innerHTML = `
              <div class="gwent-card-power ${powerClass}" title="Power: ${hp}">${hp}</div>
              ${cmdDefensesHtml}
              <div class="slot-card-center">
                <span class="cmd-slot-icon">${cmd.icon}</span>
              </div>
            `;
          }
          cmdBox.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.openCardModal(cmdCard);
          });
          if (canBeAttackedBySelected) {
            cmdBox.addEventListener('click', () => {
              this.executeBoardAttack(activeTeam, this.state.selectedAttackerUid, team, cmdCard, 'commander');
            });
          } else if (canControl && cmdReady) {
            cmdBox.addEventListener('click', () => this.activateCommander(team));
          } else {
            cmdBox.addEventListener('click', () => this.openCardModal(cmdCard));
          }
        }

        // 2. Shared Face-Down Spell / Trap Box (aligned beside Ranged row)
        const slot = p.spellTrapSlot;
        const canPlaceSelectedST = canControl && !slot && !this.state.setSpellTrapThisTurn && selectedHand && (selectedHand.cardType === 'spell' || selectedHand.cardType === 'trap');
        const isOwnerView = team === 1 || (this.gameMode === '2p' && this.state.turnTeam === team);
        const spellCastable = Boolean(slot && slot.armed && slot.card?.cardType === 'spell' && canControl && this.isArmedSpellReady(team));
        const spellTargeting = this.state.pendingTargetMode?.kind === 'spell' && this.state.pendingTargetMode?.team === team;

        const stBox = document.createElement('div');
        stBox.className = `gwent-st-slot${slot ? ' has-card' : ' is-empty'}${slot?.armed ? ' is-armed' : ''}${spellCastable ? ' is-castable' : ''}${canPlaceSelectedST ? ' can-set' : ''}${spellTargeting ? ' is-targeting' : ''}`;

        if (!slot) {
          stBox.title = canPlaceSelectedST
            ? `Click to set ${selectedHand.name} face-down`
            : 'Spell / Trap Slot (Set 1 face-down; arms after 1 turn)';
          stBox.innerHTML = `
            <div class="slot-empty-inner">
              <div class="slot-empty-icon">🔮</div>
            </div>
          `;
          if (canPlaceSelectedST) {
            stBox.addEventListener('click', () => this.setSpellTrapCard(team, selectedHand.uid));
          }
        } else {
          const card = slot.card;
          const isTrap = card.cardType === 'trap';
          if (isOwnerView) {
            stBox.title = `${card.name} (${card.cardType.toUpperCase()})\n${card.abilityDesc}\nRight-click to inspect card & condition.`;
            stBox.innerHTML = `<img class="st-slot-card-back" src="Cards/Mythos_Card_Back.png" alt="Face-down card" draggable="false">`;
            stBox.addEventListener('contextmenu', (e) => {
              e.preventDefault();
              this.openCardModal(card);
            });
            if (!isTrap && canControl) {
              stBox.addEventListener('click', () => this.activateArmedSpell(team));
            } else {
              stBox.addEventListener('click', () => this.openCardModal(card));
            }
          } else {
            stBox.title = slot.armed ? 'Face-down Spell or Trap (Armed)' : 'Face-down Spell or Trap (Charging)';
            stBox.innerHTML = `<img class="st-slot-card-back" src="Cards/Mythos_Card_Back.png" alt="Hidden card" draggable="false">`;
          }
        }

        wing.innerHTML = '';
        if (team === 1) {
          // Player 1: Melee is top row -> Commander top, Spell/Trap bottom (beside Ranged)
          wing.appendChild(cmdBox);
          wing.appendChild(stBox);
        } else {
          // Opponent: Ranged is top row -> Spell/Trap top, Commander bottom (beside Melee)
          wing.appendChild(stBox);
          wing.appendChild(cmdBox);
        }
      });
    }

    renderGems(elId, count) {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = '';
      for (let i = 0; i < 2; i++) {
        const span = document.createElement('span');
        span.className = `gem ${i < count ? 'intact' : 'broken'}`;
        span.textContent = '💎';
        el.appendChild(span);
      }
    }

    renderBoardRounds(p1, p2) {
      const p1Wins = typeof p1?.roundWins === 'number' ? p1.roundWins : Math.max(0, 2 - (p2?.gems ?? 2));
      const p2Wins = typeof p2?.roundWins === 'number' ? p2.roundWins : Math.max(0, 2 - (p1?.gems ?? 2));
      const showTurnHighlight = Boolean(this.state) && !this.state.mulliganActive && !this.isMatchOver;
      const isP1Turn = showTurnHighlight && this.state.turnTeam === 1;
      const isP2Turn = showTurnHighlight && this.state.turnTeam === 2;

      const p1NameEl = document.getElementById('board-p1-name');
      const p2NameEl = document.getElementById('board-p2-name');
      const p1Display = p1?.name === 'You' ? 'YOU' : (p1?.name || 'YOU');
      const p2Display = p2?.name || 'OPP';
      if (p1NameEl) {
        p1NameEl.textContent = p1Display;
        p1NameEl.classList.toggle('active-turn', isP1Turn);
      }
      if (p2NameEl) {
        p2NameEl.textContent = p2Display;
        p2NameEl.classList.toggle('active-turn', isP2Turn);
      }

      const p1WinsEl = document.getElementById('board-p1-wins');
      const p2WinsEl = document.getElementById('board-p2-wins');
      if (p1WinsEl) p1WinsEl.textContent = String(p1Wins);
      if (p2WinsEl) p2WinsEl.textContent = String(p2Wins);

      const p1Side = document.getElementById('board-rounds-p1');
      const p2Side = document.getElementById('board-rounds-p2');
      if (p1Side) {
        p1Side.classList.toggle('has-win', p1Wins > 0);
        p1Side.classList.toggle('active-turn', isP1Turn);
        p1Side.classList.toggle('waiting-turn', showTurnHighlight && !isP1Turn);
        p1Side.classList.toggle('is-passed', Boolean(p1?.passed));
        p1Side.title = `${p1?.name || 'You'}${isP1Turn ? ' — Current Turn' : (p1?.passed ? ' — Passed' : '')}: ${p1Wins}/2 rounds won`;
      }
      if (p2Side) {
        p2Side.classList.toggle('has-win', p2Wins > 0);
        p2Side.classList.toggle('active-turn', isP2Turn);
        p2Side.classList.toggle('waiting-turn', showTurnHighlight && !isP2Turn);
        p2Side.classList.toggle('is-passed', Boolean(p2?.passed));
        p2Side.title = `${p2?.name || 'Opponent'}${isP2Turn ? ' — Current Turn' : (p2?.passed ? ' — Passed' : '')}: ${p2Wins}/2 rounds won`;
      }

      const p1Pips = document.getElementById('board-p1-pips');
      if (p1Pips) {
        const pips = p1Pips.querySelectorAll('.board-round-pip');
        pips.forEach((pip, idx) => pip.classList.toggle('won', idx < p1Wins));
      }

      const p2Pips = document.getElementById('board-p2-pips');
      if (p2Pips) {
        const pips = p2Pips.querySelectorAll('.board-round-pip');
        // Light up from the inner pip outward toward the moon crest
        pips.forEach((pip, idx) => pip.classList.toggle('won', idx >= (pips.length - p2Wins)));
      }
    }

    buildIceShardCornersHtml(sizeClass = 'row') {
      const shardSvg = `
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <polygon points="3,36 2,6 11,13 13,28" fill="#0369a1" stroke="#e0f2fe" stroke-width="1"/>
          <polygon points="3,36 2,6 7,15 7,30" fill="#7dd3fc"/>
          <polygon points="6,3 36,2 28,12 13,11" fill="#0284c7" stroke="#e0f2fe" stroke-width="1"/>
          <polygon points="6,3 36,2 24,7 13,7" fill="#bae6fd"/>
          <polygon points="1,1 22,5 15,15 5,22" fill="#38bdf8" stroke="#ffffff" stroke-width="1.15"/>
          <polygon points="1,1 22,5 12,11 4,14" fill="#e0f2fe"/>
          <polyline points="2,2 14,14" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        </svg>`;
      return ['tl', 'tr', 'bl', 'br']
        .map(pos => `<span class="ice-shard-corner ${sizeClass} ${pos}">${shardSvg}</span>`)
        .join('');
    }

    createCardElement(card, onBoard = false, ownerTeam = null, rowKey = null) {
      const el = document.createElement('div');
      let extraClasses = '';
      if (onBoard && this.state && !this.state.mulliganActive && !this.isMatchOver) {
        const activeTeam = this.state.turnTeam;
        const canControl = this.gameMode === '2p' || activeTeam === 1;
        const canAttack = this.canTeamAttackThisTurn(activeTeam);
        const hasValidTargets = this.getValidAttackTargets(activeTeam, card.uid).length > 0;
        const canAttackCard = canAttack && !card.attackedThisTurn && hasValidTargets;
        const canBoostCard = this.getBoostableAlliesFor(card, activeTeam).length > 0;
        const canAct = canAttackCard || canBoostCard;
        if (canControl && ownerTeam === activeTeam) {
          extraClasses += canAct ? ' attack-ready' : ' attack-spent';
        }
        if (this.state.selectedAttackerUid === card.uid) {
          extraClasses += ' attacker-selected';
        }
        const selectedCard = this.state.selectedAttackerUid
          ? this.getAllBoardCards(activeTeam).find(c => c.uid === this.state.selectedAttackerUid)
          : null;
        if (selectedCard && ownerTeam !== activeTeam && !selectedCard.attackedThisTurn && this.canCardAttackTargetRow(activeTeam, selectedCard.uid, rowKey)) {
          extraClasses += ' attack-target';
        }
        if (selectedCard && ownerTeam === activeTeam && card.uid !== selectedCard.uid && this.getBoostableAlliesFor(selectedCard, activeTeam).some(c => c.uid === card.uid)) {
          extraClasses += ' boost-target';
        }
        const pm = this.state.pendingTargetMode;
        if (pm && ((pm.targetType === 'ally' && ownerTeam === pm.team) || (pm.targetType === 'enemy' && ownerTeam !== pm.team))) {
          extraClasses += ' ability-target-glow';
        }
      }
      if (card.shield) {
        extraClasses += ' has-shield';
      }
      const isFrozen = (card.frozenTurns || 0) > 0 || Boolean(card.isFrozenThisTurn);
      if (isFrozen) {
        extraClasses += ' is-frozen';
      }
      if (card.isSmokedThisTurn) {
        extraClasses += ' is-smoked';
      }
      if (onBoard && card.wildfireBurn) {
        extraClasses += ' is-wildfire-burning';
      }
      const isSpecial = card.cardType === 'spell' || card.cardType === 'trap' || card.cardType === 'commander';
      const stClass = card.cardType === 'spell'
        ? ' card-type-spell'
        : (card.cardType === 'trap' ? ' card-type-trap' : (card.cardType === 'commander' ? ' card-type-commander' : ''));
      const factionClass = card.role === 'Wolf Pack' ? ' faction-wolf-pack' : '';
      el.className = `gwent-card rarity-${card.border || card.rarity}${factionClass}${stClass} ${onBoard ? 'board-card' : ''}${extraClasses}`;
      el.dataset.uid = card.uid;

      if (isSpecial) {
        const hasCustomArt = Boolean(card.cardImg && card.cardImg !== 'Cards/Mythos_Card_Back.png');
        if (hasCustomArt) {
          const CG = window.MythosCardGrading;
          const artStyle = CG?.getCardImgStyle ? CG.getCardImgStyle(card.condition) : '';
          const defectOverlay = CG?.renderConditionOverlayHtml ? CG.renderConditionOverlayHtml(card.condition, { compact: true }) : '';
          el.innerHTML = `
            <img class="gwent-card-art" src="${card.cardImg}" alt="${card.name}" style="${artStyle}" draggable="false">
            ${defectOverlay}
            <div class="gwent-card-name-strip">${card.name}</div>
          `;
        } else {
          const typeLabel = card.cardType === 'commander'
            ? '👑 COMMANDER'
            : (card.cardType === 'spell' ? '✨ SPELL' : '⚡ TRAP');
          const subHint = card.cardType === 'commander'
            ? 'Cmd Slot'
            : (card.cardType === 'spell' ? '1T Cast' : 'Hidden');
          el.innerHTML = `
            <div class="st-hand-card-inner">
              <div class="st-hand-pill">${typeLabel}</div>
              <div class="st-hand-icon">${card.icon || '🔮'}</div>
              <div class="st-hand-hint">${subHint}</div>
            </div>
            <div class="gwent-card-name-strip">${card.name}</div>
          `;
        }
      } else {
        const powerClass = card.power > card.basePower ? 'boosted' : (card.power < card.basePower ? 'damaged' : '');
        const twinTideActive = onBoard && ownerTeam != null && this.isDoubleHitActive(card, ownerTeam);
        const isOutnumberedDouble = Boolean(card?.doubleHitIfOutnumbered || GWENT_CARDS[card?.id]?.doubleHitIfOutnumbered);
        const twinTideHtml = twinTideActive
          ? (isOutnumberedDouble
            ? `<div class="gwent-card-double-hit" title="${card.abilityTitle || 'Berzerker Fury'} Active: Attacks twice while outnumbered!">🪓×2</div>`
            : `<div class="gwent-card-double-hit" title="Twin Tide Active: Hits twice when attacking!">🔱×2</div>`)
          : '';
        const armorHtml = card.armor > 0 ? `<div class="gwent-card-armor">🛡️${card.armor}</div>` : '';
        const shieldHtml = card.shield ? `<div class="gwent-card-shield-badge" title="Shield: Ignores next instance of damage">🔰</div>` : '';
        const burnHtml = (onBoard && card.wildfireBurn)
          ? `<div class="gwent-card-burn-badge" title="Wildfire: Takes 1 damage &amp; spreads to adjacent cards at turn start">🔥</div>`
          : '';
        const defensesHtml = (card.armor > 0 || card.shield || twinTideActive || (onBoard && card.wildfireBurn))
          ? `<div class="gwent-card-defenses">${burnHtml}${twinTideHtml}${shieldHtml}${armorHtml}</div>`
          : '';
        const iceBorderHtml = isFrozen
          ? `<div class="gwent-card-ice-overlay" title="Frozen: Cannot attack this turn">${this.buildIceShardCornersHtml('card')}</div>`
          : '';

        const CG = window.MythosCardGrading;
        const artStyle = CG?.getCardImgStyle ? CG.getCardImgStyle(card.condition) : '';
        const defectOverlay = CG?.renderConditionOverlayHtml ? CG.renderConditionOverlayHtml(card.condition, { compact: true }) : '';

        el.innerHTML = `
          <img class="gwent-card-art" src="${card.cardImg}" alt="${card.name}" style="${artStyle}">
          ${defectOverlay}
          <div class="gwent-card-power ${powerClass}" title="Power: ${card.power}">${card.power}</div>
          <div class="gwent-card-row-badge" title="${ROW_LABELS[card.row]}">${ROW_ICONS[card.row]}</div>
          ${defensesHtml}
          ${iceBorderHtml}
          <div class="gwent-card-name-strip">${card.name}</div>
        `;
      }

      const animBoardSrc = onBoard && card._playBoardAnim
        ? (card.animatedCardVideo || GWENT_CARDS[card.id]?.animatedCardVideo || null)
        : null;
      if (animBoardSrc) {
        if (!this._activeBoardVideos) this._activeBoardVideos = new Map();
        let vid = this._activeBoardVideos.get(card.uid);
        if (!vid) {
          vid = document.createElement('video');
          vid.className = 'gwent-card-art gwent-card-video';
          vid.src = animBoardSrc;
          vid.poster = card.cardImg || '';
          vid.preload = 'auto';
          this._activeBoardVideos.set(card.uid, vid);
        }
        const baseImg = el.querySelector('.gwent-card-art');
        if (baseImg) baseImg.insertAdjacentElement('afterend', vid);
        else el.prepend(vid);

        window.MythosGwentCards?.playCardVideoOnce?.(vid, {
          onEnded: () => {
            card._playBoardAnim = false;
            this._activeBoardVideos?.delete(card.uid);
            vid.remove();
          }
        });
      }

      // Hold-down click (long press) to open full card details
      let holdTimer = null;
      const cancelHold = () => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
      };
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        delete el.dataset.longPressTriggered;
        cancelHold();
        holdTimer = setTimeout(() => {
          holdTimer = null;
          el.dataset.longPressTriggered = '1';
          if (this.state) {
            this.state.inspectedCard = card;
            this.renderInspector(card);
          }
          this.openCardModal(card);
        }, 350);
      });
      el.addEventListener('pointerup', cancelHold);
      el.addEventListener('pointerleave', cancelHold);
      el.addEventListener('pointercancel', cancelHold);

      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.openCardModal(card);
      });

      el.addEventListener('mouseenter', () => {
        if (this.state) {
          this.state.inspectedCard = card;
          this.renderInspector(card);
          const pm = this.state.pendingTargetMode;
          const activeT = pm?.kind === 'adjacent_attack' ? pm.team : this.state.turnTeam;
          if (onBoard && ownerTeam !== activeT && (this.state.selectedAttackerUid || pm?.kind === 'adjacent_attack')) {
            this._hoveredEnemyTargetUid = card.uid;
            this.renderAttackTargetPreviewLine();
          }
        }
      });
      if (onBoard) {
        el.addEventListener('mouseleave', () => {
          if (this._hoveredEnemyTargetUid === card.uid) {
            this._hoveredEnemyTargetUid = null;
            this.renderAttackTargetPreviewLine();
          }
        });
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (el.dataset.longPressTriggered === '1') {
            delete el.dataset.longPressTriggered;
            return;
          }
          this.handleBoardCardClick(ownerTeam, card, rowKey, e);
        });
      }
      return el;
    }

    ensureCardModalStackStage() {
      const modal = document.getElementById('gwent-card-modal');
      const dialog = document.getElementById('gwent-card-modal-dialog');
      if (!modal || !dialog) return null;

      let stage = document.getElementById('gwent-inspect-stack-stage');
      if (!stage) {
        stage = document.createElement('div');
        stage.id = 'gwent-inspect-stack-stage';
        stage.className = 'gwent-inspect-stack-stage';
        stage.innerHTML = `
          <button type="button" class="gwent-stack-arrow prev hidden" id="btn-gwent-stack-prev" aria-label="Previous card in stack">◀</button>
          <div class="gwent-stack-cards-host" id="gwent-stack-cards-host">
            <div class="gwent-stack-backdrop" id="gwent-stack-backdrop"></div>
          </div>
          <button type="button" class="gwent-stack-arrow next hidden" id="btn-gwent-stack-next" aria-label="Next card in stack">▶</button>
          <div class="gwent-stack-counter hidden" id="gwent-stack-counter"></div>
        `;
        modal.appendChild(stage);
        const host = stage.querySelector('#gwent-stack-cards-host');
        if (host && dialog.parentElement !== host) {
          host.appendChild(dialog);
        }
        stage.querySelector('#btn-gwent-stack-prev')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.cycleCardModalStack(-1);
        });
        stage.querySelector('#btn-gwent-stack-next')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.cycleCardModalStack(1);
        });
      }
      if (!modal._stackWheelBound) {
        modal._stackWheelBound = true;
        modal.addEventListener('wheel', (e) => {
          if (modal.classList.contains('hidden')) return;
          if (!this._activeCardStackCtx || !Array.isArray(this._activeCardStackCtx.copies) || this._activeCardStackCtx.copies.length <= 1) return;
          e.preventDefault();
          const now = performance.now();
          if (now - (this._lastStackWheelAt || 0) < 220) return;
          this._lastStackWheelAt = now;
          const delta = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) >= 0 ? 1 : -1;
          this.cycleCardModalStack(delta);
        }, { passive: false });
      }
      return stage;
    }

    cycleCardModalStack(delta) {
      const ctx = this._activeCardStackCtx;
      const card = this._activeCardStackCard;
      if (!ctx || !Array.isArray(ctx.copies) || ctx.copies.length <= 1 || !card) return;

      const outgoingCond = ctx.copies[0];
      const len = ctx.copies.length;
      if (delta > 0) {
        const first = ctx.copies.shift();
        ctx.copies.push(first);
        ctx.displayPos = ((ctx.displayPos || 0) + 1) % len;
      } else {
        const last = ctx.copies.pop();
        ctx.copies.unshift(last);
        ctx.displayPos = ((ctx.displayPos || 0) - 1 + len) % len;
      }

      if (typeof ctx.onStackChanged === 'function') {
        ctx.onStackChanged(ctx.copies, delta);
      }
      this.openCardModal({ ...card, condition: ctx.copies[0] }, ctx);

      const host = document.getElementById('gwent-stack-cards-host');
      const dialog = document.getElementById('gwent-card-modal-dialog');
      if (host && dialog) {
        clearTimeout(this._stackShuffleTimer);
        host.querySelectorAll('.gwent-stack-ghost-out').forEach(el => el.remove());

        const CG = window.MythosCardGrading;
        const def = window.MythosGwentCards?.CARDS?.[card.id];
        const tradImg = card.traditionalCardImg || def?.traditionalCardImg || null;
        const ghost = document.createElement('div');
        ghost.className = `gwent-stack-ghost-out ${delta > 0 ? 'to-prev' : 'to-next'}${outgoingCond?.isGraded ? ' is-slabbed' : ''}`;
        const outStyle = CG?.getCardImgStyle ? CG.getCardImgStyle(outgoingCond) : '';
        const outOverlay = CG?.renderConditionOverlayHtml ? CG.renderConditionOverlayHtml(outgoingCond, { compact: true }) : '';
        ghost.innerHTML = `
          <img src="${tradImg || card.cardImg}" alt="${card.name}" style="${outStyle}" draggable="false">
          ${outOverlay}
        `;
        host.appendChild(ghost);

        dialog.classList.remove('shuffle-in-next', 'shuffle-in-prev');
        void dialog.offsetWidth;
        dialog.classList.add(delta > 0 ? 'shuffle-in-next' : 'shuffle-in-prev');

        const cleanup = () => {
          ghost.remove();
          dialog.classList.remove('shuffle-in-next', 'shuffle-in-prev');
        };
        ghost.addEventListener('animationend', cleanup, { once: true });
        this._stackShuffleTimer = setTimeout(cleanup, 380);
      }
    }

    openCardModal(card, stackCtx = null) {
      if (!card) return;
      this.ensureCardModalStackStage();
      const modal = document.getElementById('gwent-card-modal');
      const dialog = document.getElementById('gwent-card-modal-dialog');
      if (!modal || !dialog) return;

      const hasStack = Boolean(stackCtx && Array.isArray(stackCtx.copies) && stackCtx.copies.length > 1);
      if (stackCtx && stackCtx.displayPos === undefined) stackCtx.displayPos = 0;
      this._activeCardStackCtx = hasStack ? stackCtx : null;
      this._activeCardStackCard = card;

      const stars = Math.max(1, Number(card.stars) || 1);
      const tierClass = stars >= 4
        ? 'tier-diamond'
        : (stars === 3 ? 'tier-gold' : (stars === 2 ? 'tier-silver' : 'tier-bronze'));
      dialog.classList.remove('tier-bronze', 'tier-silver', 'tier-gold', 'tier-diamond', 'has-traditional-img', 'faction-wolf-pack');
      dialog.classList.add('traditional-card', tierClass);
      if (card.role === 'Wolf Pack') {
        dialog.classList.add('faction-wolf-pack');
      }

      const pwrVal = card.power ?? card.basePower;
      const armorVal = card.armor || 0;
      const def = window.MythosGwentCards?.getCard?.(card.id)
        || window.MythosGwentCards?.CARDS?.[card.id]
        || window.MythosGwentCards?.COMMANDERS?.[card.id];
      const tradImg = card.traditionalCardImg || def?.traditionalCardImg || null;

      const img = document.getElementById('gwent-modal-img');
      const CG = window.MythosCardGrading;
      if (img) {
        img.src = tradImg || card.cardImg;
        img.style.cssText = CG?.getCardImgStyle ? CG.getCardImgStyle(card.condition) : '';
      }

      document.getElementById('gwent-modal-defect-overlay')?.remove();
      document.getElementById('gwent-modal-grade-strip')?.remove();
      let frontStatus = 'Raw';
      if (card.condition && CG?.renderConditionOverlayHtml) {
        const defectWrap = document.createElement('div');
        defectWrap.id = 'gwent-modal-defect-overlay';
        defectWrap.className = 'gwent-modal-defect-overlay';
        defectWrap.innerHTML = CG.renderConditionOverlayHtml(card.condition, { includeTiltGlare: true });
        dialog.appendChild(defectWrap);
        CG.attachInspectTilt?.(dialog);

        clearTimeout(this._rawCardTipTimer);
        const cond = CG.ensureHydratedCondition(card.condition);
        if (cond.isGraded) {
          const gMeta = CG.getGradeMeta(cond.grade, cond.isPristine);
          const sg = cond.subgrades || {};
          const strip = document.createElement('div');
          strip.id = 'gwent-modal-grade-strip';
          strip.className = 'gwent-modal-grade-strip is-graded';
          strip.style.background = gMeta.bg;
          strip.style.color = gMeta.color;
          strip.innerHTML = `<span>🏆 ${gMeta.label}</span><span>C ${sg.centering} • Co ${sg.corners} • E ${sg.edges} • S ${sg.surface}</span>`;
          dialog.appendChild(strip);
          frontStatus = gMeta.label;
        } else {
          const sleevePrefix = cond.sleeveTier === 'pro_sleeve'
            ? '✨ Pro Matte • '
            : (cond.sleeveTier === 'clear_sleeve' ? '🛡️ Pro Sleeve • ' : '');
          frontStatus = cond.sleeveTier === 'pro_sleeve'
            ? 'Raw • Pro Matte'
            : (cond.sleeveTier === 'clear_sleeve' ? 'Raw • Pro Sleeve' : 'Raw');

          let seenRawTip = Boolean(this._hasSeenRawCardInspectTip);
          if (!seenRawTip) {
            try {
              seenRawTip = localStorage.getItem('mythos_seen_raw_card_inspect_tip_v1') === '1';
            } catch (_) {}
          }
          if (!seenRawTip) {
            this._hasSeenRawCardInspectTip = true;
            try {
              localStorage.setItem('mythos_seen_raw_card_inspect_tip_v1', '1');
            } catch (_) {}
            const strip = document.createElement('div');
            strip.id = 'gwent-modal-grade-strip';
            strip.className = 'gwent-modal-grade-strip is-raw';
            strip.style.cursor = 'pointer';
            strip.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            strip.title = 'Click to dismiss';
            strip.textContent = `🔍 ${sleevePrefix}Raw Card • Tilt cursor to inspect centering, corners, edges & surface`;
            const dismissRawTip = () => {
              strip.style.opacity = '0';
              strip.style.transform = 'translateY(6px)';
              setTimeout(() => strip.remove(), 360);
            };
            strip.addEventListener('click', (e) => {
              e.stopPropagation();
              clearTimeout(this._rawCardTipTimer);
              dismissRawTip();
            }, { once: true });
            dialog.appendChild(strip);
            this._rawCardTipTimer = setTimeout(dismissRawTip, 4500);
          }
        }
      }

      const backdrop = document.getElementById('gwent-stack-backdrop');
      const prevBtn = document.getElementById('btn-gwent-stack-prev');
      const nextBtn = document.getElementById('btn-gwent-stack-next');
      const counterEl = document.getElementById('gwent-stack-counter');
      if (backdrop) {
        backdrop.innerHTML = '';
        if (hasStack) {
          const copies = stackCtx.copies;
          const len = copies.length;
          let slots = [];
          if (len === 2) {
            slots = [{ idx: 1, cls: 'pos-next-1', dir: 1 }];
          } else if (len === 3) {
            slots = [
              { idx: 2, cls: 'pos-prev-1', dir: -1 },
              { idx: 1, cls: 'pos-next-1', dir: 1 }
            ];
          } else {
            slots = [
              { idx: len - 2, cls: 'pos-prev-2', dir: -1 },
              { idx: 2, cls: 'pos-next-2', dir: 1 },
              { idx: len - 1, cls: 'pos-prev-1', dir: -1 },
              { idx: 1, cls: 'pos-next-1', dir: 1 }
            ];
          }
          slots.forEach(({ idx, cls, dir }) => {
            const bgCond = copies[idx];
            if (!bgCond) return;
            const peek = document.createElement('div');
            peek.className = `gwent-stack-peek-card ${cls}${bgCond.isGraded ? ' is-slabbed' : ''}`;
            const bgStyle = CG?.getCardImgStyle ? CG.getCardImgStyle(bgCond) : '';
            const bgOverlay = CG?.renderConditionOverlayHtml ? CG.renderConditionOverlayHtml(bgCond, { compact: true }) : '';
            peek.innerHTML = `
              <img src="${tradImg || card.cardImg}" alt="${card.name}" style="${bgStyle}" draggable="false">
              ${bgOverlay}
            `;
            peek.addEventListener('click', (e) => {
              e.stopPropagation();
              this.cycleCardModalStack(dir);
            });
            backdrop.appendChild(peek);
          });
          prevBtn?.classList.remove('hidden');
          nextBtn?.classList.remove('hidden');
          if (counterEl) {
            counterEl.classList.remove('hidden');
            const labelPrefix = stackCtx.label ? `${stackCtx.label} • ` : '';
            counterEl.innerHTML = `<span>${labelPrefix}<b>Card ${(stackCtx.displayPos || 0) + 1} / ${len}</b> • Top of Stack: <b>${frontStatus}</b></span>`;
          }
        } else {
          prevBtn?.classList.add('hidden');
          nextBtn?.classList.add('hidden');
          counterEl?.classList.add('hidden');
        }
      }

      let modalVideo = document.getElementById('gwent-modal-video');
      if (!modalVideo && img) {
        modalVideo = document.createElement('video');
        modalVideo.id = 'gwent-modal-video';
        modalVideo.className = 'trad-card-bg-img hidden';
        modalVideo.preload = 'auto';
        img.insertAdjacentElement('afterend', modalVideo);
      }
      const animModalSrc = card.animatedTraditionalVideo
        || def?.animatedTraditionalVideo
        || card.animatedCardVideo
        || def?.animatedCardVideo
        || null;
      if (modalVideo) {
        modalVideo.pause();
        if (animModalSrc) {
          modalVideo.src = animModalSrc;
          modalVideo.poster = tradImg || card.cardImg || '';
          modalVideo.currentTime = 0;
          modalVideo.classList.remove('hidden');
          window.MythosGwentCards?.playCardVideoOnce?.(modalVideo, {
            onEnded: () => {
              modalVideo.classList.add('hidden');
            }
          });
        } else {
          modalVideo.removeAttribute('src');
          modalVideo.classList.add('hidden');
        }
      }

      const liveBadge = document.getElementById('gwent-modal-live-badge');
      if (tradImg) {
        dialog.classList.add('has-traditional-img');
        if (liveBadge) {
          const isModified = pwrVal !== card.basePower;
          liveBadge.classList.toggle('hidden', !isModified);
          if (isModified) {
            liveBadge.textContent = `⚔️ ${pwrVal} PWR`;
          }
        }
      } else if (liveBadge) {
        liveBadge.classList.add('hidden');
      }

      const crestEl = document.getElementById('gwent-modal-crest-icon');
      if (crestEl) {
        const elemIcons = { fire: '🔥', water: '💧', earth: '🪨', air: '🌪️', plant: '🌿', metal: '⚙️' };
        crestEl.textContent = elemIcons[card.element] || ROW_ICONS[card.row] || '⚔️';
      }

      const nameEl = document.getElementById('gwent-modal-name');
      if (nameEl) nameEl.textContent = card.name;

      const pwrEl = document.getElementById('gwent-modal-power');
      if (pwrEl) {
        pwrEl.textContent = pwrVal;
        pwrEl.className = 'stat-val ' + (pwrVal > card.basePower ? 'boosted' : (pwrVal < card.basePower ? 'damaged' : ''));
      }

      const armorEl = document.getElementById('gwent-modal-armor');
      if (armorEl) armorEl.textContent = armorVal;

      const abTitle = document.getElementById('gwent-modal-ability-title');
      if (abTitle) abTitle.textContent = `${ROW_ICONS[card.row] || '⚔️'} ${card.abilityTitle}`;
      const abDesc = document.getElementById('gwent-modal-ability-desc');
      if (abDesc) abDesc.textContent = card.abilityDesc;

      const pasTitle = document.getElementById('gwent-modal-passive-title');
      const pasDesc = document.getElementById('gwent-modal-passive-desc');
      const pasCard = pasTitle?.closest('.gwent-modal-ability-card');
      if (pasCard) pasCard.classList.toggle('hidden', !card.passiveDesc);
      if (pasTitle) pasTitle.textContent = card.passiveTitle ? `🌟 ${card.passiveTitle}` : '';
      if (pasDesc) pasDesc.textContent = card.passiveDesc || '';

      const roleRowEl = document.getElementById('gwent-modal-role-row');
      if (roleRowEl) {
        const roleLabel = card.role || def?.role || card.element || 'Beast';
        const rowLabel = ROW_LABELS[card.row] || card.row || 'Agile';
        roleRowEl.textContent = `${roleLabel} • ${rowLabel}`;
      }

      const starsEl = document.getElementById('gwent-modal-stars');
      if (starsEl) {
        starsEl.textContent = '★'.repeat(stars);
      }

      window.soundFX?.playClick?.();
      modal.classList.remove('hidden');
    }

    closeCardModal() {
      const modalVideo = document.getElementById('gwent-modal-video');
      if (modalVideo) {
        modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.classList.add('hidden');
      }
      clearTimeout(this._stackShuffleTimer);
      document.querySelectorAll('.gwent-stack-ghost-out').forEach(el => el.remove());
      document.getElementById('gwent-card-modal-dialog')?.classList.remove('shuffle-in-next', 'shuffle-in-prev');
      this._activeCardStackCtx = null;
      this._activeCardStackCard = null;
      document.getElementById('gwent-card-modal')?.classList.add('hidden');
    }

    renderInspector(card) {
      if (!card) return;
      const img = document.getElementById('card-img');
      if (img) img.src = card.cardImg;
      const nameEl = document.getElementById('status-name');
      if (nameEl) nameEl.textContent = card.name;
      const elemEl = document.getElementById('status-element');
      if (elemEl) {
        elemEl.textContent = card.element.charAt(0).toUpperCase() + card.element.slice(1);
        elemEl.className = `element-tag ${card.element}`;
      }
      const rowTag = document.getElementById('status-moves-tag');
      if (rowTag) rowTag.textContent = `${ROW_ICONS[card.row] || '🔮'} ${ROW_LABELS[card.row] || 'Spell / Trap'}`;
      const pwrEl = document.getElementById('inspect-power');
      if (pwrEl) {
        pwrEl.textContent = card.cardType === 'commander'
          ? `${card.icon || '👑'} Commander`
          : ((card.cardType === 'spell' || card.cardType === 'trap')
              ? `${card.icon || '🔮'} ${card.cardType === 'spell' ? 'Spell' : 'Hidden Trap'}`
              : `Power: ${card.power} (Base ${card.basePower})`);
      }
      const rarEl = document.getElementById('inspect-rarity');
      if (rarEl) rarEl.textContent = `${card.stars}★ ${card.rarity.toUpperCase()}`;

      const abEl = document.getElementById('brief-ability');
      if (abEl) abEl.innerHTML = `<b>⚔️ ${card.abilityTitle}:</b> ${card.abilityDesc}`;
      const pasEl = document.getElementById('brief-passive');
      if (pasEl) pasEl.innerHTML = `<b>🌟 ${card.passiveTitle}:</b> ${card.passiveDesc}`;
    }

    renderGraveyard(team) {
      const gy = this.state.players[team].graveyard;
      const countEl = document.getElementById(`gy-p${team}-count`);
      const thumbsEl = document.getElementById(`gy-p${team}-thumbs`);
      if (countEl) countEl.textContent = gy.length;
      if (thumbsEl) {
        thumbsEl.innerHTML = '';
        gy.forEach(c => {
          const img = document.createElement('img');
          img.src = c.cardImg;
          img.alt = c.name;
          img.title = `${c.name} (${c.basePower})`;
          img.className = 'gy-thumb-img';
          img.addEventListener('click', () => {
            this.renderInspector(c);
            this.openCardModal(c);
          });
          thumbsEl.appendChild(img);
        });
      }
    }

    log(message, type = 'system') {
      if (this.headless || !this.elLog) return;
      const entry = document.createElement('div');
      entry.className = `log-entry ${type}`;
      entry.textContent = message;
      this.elLog.appendChild(entry);
      this.elLog.scrollTop = this.elLog.scrollHeight;
    }

    // -------------------------------------------------------------------------
    // UI & Event Wiring
    // -------------------------------------------------------------------------
    bindEvents() {
      document.getElementById('btn-switch-view')?.addEventListener('click', () => {
        if (this.currentView === 'overworld') {
          this.enterMythosArena();
        } else {
          this.returnToOverworld();
        }
      });

      document.getElementById('btn-return-overworld')?.addEventListener('click', () => this.returnToOverworld());
      document.getElementById('gwent-btn-world')?.addEventListener('click', () => this.returnToOverworld());
      document.getElementById('btn-rematch')?.addEventListener('click', () => this.resetMatch());
      document.getElementById('btn-reset')?.addEventListener('click', () => this.resetMatch());
      document.getElementById('gwent-btn-reset')?.addEventListener('click', () => this.resetMatch());
      document.getElementById('btn-mulligan-confirm')?.addEventListener('click', () => this.confirmMulligan());
      document.getElementById('btn-mulligan-done')?.addEventListener('click', () => this.finishMulligan());
      document.getElementById('btn-gwent-end-turn')?.addEventListener('click', () => this.endTurn());
      document.getElementById('hud-btn-end-turn')?.addEventListener('click', () => this.endTurn());
      document.getElementById('btn-gwent-pass')?.addEventListener('click', () => this.passRound());
      document.getElementById('hud-btn-pass')?.addEventListener('click', () => this.passRound());
      document.getElementById('tut-btn-prev')?.addEventListener('click', () => this.prevTutorialStep());
      document.getElementById('tut-btn-next')?.addEventListener('click', () => this.advanceTutorialStep());
      document.getElementById('tut-btn-skip')?.addEventListener('click', () => this.closeTutorialBanner(true));
      document.getElementById('tut-btn-collapse')?.addEventListener('click', () => {
        const banner = document.getElementById('gwent-tutorial-banner');
        const btn = document.getElementById('tut-btn-collapse');
        if (!banner) return;
        const isCollapsed = banner.classList.toggle('collapsed');
        if (btn) btn.textContent = isCollapsed ? '📖 Show Guide' : '👁️ View Board';
      });
      document.getElementById('btn-clear-log')?.addEventListener('click', () => {
        if (this.elLog) this.elLog.innerHTML = '';
      });

      // Card Detail Zoom Modal events
      document.getElementById('card-frame')?.addEventListener('click', () => {
        if (this.state?.inspectedCard) this.openCardModal(this.state.inspectedCard);
      });
      document.getElementById('btn-close-gwent-card-modal')?.addEventListener('click', () => this.closeCardModal());
      document.getElementById('gwent-card-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'gwent-card-modal' || e.target.id === 'gwent-inspect-stack-stage') this.closeCardModal();
      });
      window.addEventListener('keydown', (e) => {
        const modal = document.getElementById('gwent-card-modal');
        if (modal && !modal.classList.contains('hidden')) {
          if (e.key === 'Escape') {
            this.closeCardModal();
            return;
          }
          if (this._activeCardStackCtx && e.key === 'ArrowLeft') {
            e.preventDefault();
            this.cycleCardModalStack(-1);
            return;
          }
          if (this._activeCardStackCtx && e.key === 'ArrowRight') {
            e.preventDefault();
            this.cycleCardModalStack(1);
            return;
          }
        }
      });
      window.addEventListener('resize', () => this.renderAttackTargetPreviewLine());

      const toggleModeHandler = () => {
        this.gameMode = this.gameMode === 'ai' ? '2p' : 'ai';
        const lbl = document.getElementById('mode-label');
        if (lbl) lbl.textContent = this.gameMode === 'ai' ? 'Solo vs AI' : '2P Hotseat';
        const gLbl = document.getElementById('gwent-mode-label');
        if (gLbl) gLbl.textContent = this.gameMode === 'ai' ? 'Solo AI' : '2P Hotseat';
        this.resetMatch();
      };
      document.getElementById('btn-mode')?.addEventListener('click', toggleModeHandler);
      document.getElementById('gwent-btn-mode')?.addEventListener('click', toggleModeHandler);

      const toggleSoundHandler = () => {
        if (window.soundFX) {
          const enabled = window.soundFX.toggle();
          const icon = enabled ? '🔊' : '🔇';
          const btn1 = document.getElementById('btn-sound');
          const btn2 = document.getElementById('gwent-btn-sound');
          if (btn1) btn1.textContent = icon;
          if (btn2) btn2.textContent = icon;
        }
      };
      document.getElementById('btn-sound')?.addEventListener('click', toggleSoundHandler);
      document.getElementById('gwent-btn-sound')?.addEventListener('click', toggleSoundHandler);

      // Row drop click handlers
      [1, 2].forEach(team => {
        ['melee', 'ranged'].forEach(rk => {
          document.getElementById(`row-${team}-${rk}`)?.addEventListener('click', (e) => {
            if (!this.state || this.state.mulliganActive) return;
            if (team !== this.state.turnTeam || !this.state.selectedHandUid) return;
            const cardsEl = document.getElementById(`cards-${team}-${rk}`);
            const firstCardEl = cardsEl?.querySelector('.gwent-card');
            let insertIdx = null;
            if (firstCardEl && e.clientX < firstCardEl.getBoundingClientRect().left) {
              insertIdx = 0;
            }
            this.playCardToRow(team, this.state.selectedHandUid, rk, insertIdx);
          });
        });
      });

      // Menu Drawer, Chronicle floating window & mobile drawer toggles
      const cardPanel = document.getElementById('card-panel');
      const logPanel = document.getElementById('log-panel');
      const backdrop = document.getElementById('drawer-backdrop');
      const closeDrawers = () => {
        cardPanel?.classList.remove('open');
        logPanel?.classList.add('hidden');
        logPanel?.classList.remove('open');
        backdrop?.classList.add('hidden');
      };
      const toggleLeftMenu = (e) => {
        e?.stopPropagation();
        if (!cardPanel) return;
        const willOpen = !cardPanel.classList.contains('open');
        cardPanel.classList.toggle('open', willOpen);
        backdrop?.classList.toggle('hidden', !willOpen);
      };
      const toggleChronicle = () => {
        if (!logPanel) return;
        const willOpen = logPanel.classList.contains('hidden');
        logPanel.classList.toggle('hidden', !willOpen);
        logPanel.classList.toggle('open', willOpen);
      };
      document.getElementById('btn-gwent-menu')?.addEventListener('click', toggleLeftMenu);
      document.getElementById('btn-close-gwent-menu')?.addEventListener('click', closeDrawers);
      document.getElementById('btn-close-ap')?.addEventListener('click', () => this.hideAbilityPopup());
      document.getElementById('btn-open-chronicle')?.addEventListener('click', toggleChronicle);
      document.getElementById('btn-toggle-card')?.addEventListener('click', toggleLeftMenu);
      document.getElementById('btn-toggle-log')?.addEventListener('click', toggleChronicle);
      document.getElementById('btn-close-log')?.addEventListener('click', closeDrawers);
      backdrop?.addEventListener('click', closeDrawers);

      // Swipe-down top bar & menu-body swipe-down gesture to exit Arena Menu, Chronicle & Card Modal
      const attachArenaSwipeToExit = ({ frameEl, headerEl, onClose }) => {
        if (!frameEl || typeof onClose !== 'function') return;
        let swipeBar = frameEl.querySelector(':scope > .phone-swipe-top-bar');
        if (!swipeBar) {
          swipeBar = document.createElement('div');
          swipeBar.className = 'phone-swipe-top-bar menu-swipe-top-bar';
          swipeBar.title = 'Swipe down or tap to exit';
          swipeBar.innerHTML = '<div class="phone-swipe-handle-pill"></div><span class="phone-swipe-hint">⌄ Swipe down to exit</span>';
          frameEl.insertBefore(swipeBar, frameEl.firstChild);
        }

        const setDragTransform = (dy) => {
          frameEl.style.setProperty('transform', `translate(0px, ${Math.min(240, dy)}px)`, 'important');
        };
        const resetDragTransform = () => {
          frameEl.style.transition = '';
          frameEl.style.removeProperty('transform');
        };

        [swipeBar, headerEl].filter(Boolean).forEach(barEl => {
          let startY = null;
          let currentDeltaY = 0;

          barEl.addEventListener('pointerdown', (e) => {
            if (barEl !== swipeBar && e.target?.closest?.('button, input, select, textarea, a')) return;
            startY = e.clientY;
            currentDeltaY = 0;
            frameEl.style.transition = 'none';
            try { barEl.setPointerCapture(e.pointerId); } catch (_) {}
          });

          barEl.addEventListener('pointermove', (e) => {
            if (startY === null) return;
            currentDeltaY = Math.max(0, e.clientY - startY);
            if (currentDeltaY > 0) {
              setDragTransform(currentDeltaY);
            }
          });

          const endSwipe = () => {
            if (startY === null) return;
            const dragged = currentDeltaY;
            startY = null;
            currentDeltaY = 0;
            resetDragTransform();
            if (dragged > 28 || (barEl === swipeBar && dragged <= 10)) {
              onClose();
            }
          };

          barEl.addEventListener('pointerup', endSwipe);
          barEl.addEventListener('pointercancel', () => {
            startY = null;
            currentDeltaY = 0;
            resetDragTransform();
          });
        });

        const isScrolledDown = (target) => {
          let cur = target instanceof Element ? target : null;
          while (cur && cur !== frameEl.parentElement) {
            if (cur.scrollTop > 4) return true;
            cur = cur.parentElement;
          }
          return frameEl.scrollTop > 4;
        };

        let bodyStartX = 0;
        let bodyStartY = 0;
        let canBodySwipe = false;
        let isDraggingBody = false;
        let bodyDeltaY = 0;

        frameEl.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          if (e.target?.closest?.('.phone-swipe-top-bar, input, select, textarea')) return;
          if (isScrolledDown(e.target)) {
            canBodySwipe = false;
            return;
          }
          canBodySwipe = true;
          isDraggingBody = false;
          bodyDeltaY = 0;
          bodyStartX = e.touches[0].clientX;
          bodyStartY = e.touches[0].clientY;
        }, { passive: true });

        frameEl.addEventListener('touchmove', (e) => {
          if (!canBodySwipe || e.touches.length !== 1) return;
          const dx = e.touches[0].clientX - bodyStartX;
          const dy = e.touches[0].clientY - bodyStartY;
          if (!isDraggingBody) {
            if (dy < -8 || (Math.abs(dx) > 10 && Math.abs(dx) > dy) || isScrolledDown(e.target)) {
              canBodySwipe = false;
              return;
            }
            if (dy > 14 && dy > Math.abs(dx) * 1.25) {
              isDraggingBody = true;
              frameEl.style.transition = 'none';
            }
          }
          if (isDraggingBody) {
            if (e.cancelable) e.preventDefault();
            bodyDeltaY = Math.max(0, dy);
            setDragTransform(bodyDeltaY);
          }
        }, { passive: false });

        const finishBodySwipe = () => {
          if (isDraggingBody) {
            const dragged = bodyDeltaY;
            resetDragTransform();
            if (dragged > 42) {
              onClose();
            }
          }
          canBodySwipe = false;
          isDraggingBody = false;
          bodyDeltaY = 0;
        };

        frameEl.addEventListener('touchend', finishBodySwipe, { passive: true });
        frameEl.addEventListener('touchcancel', finishBodySwipe, { passive: true });
      };

      attachArenaSwipeToExit({
        frameEl: logPanel,
        headerEl: logPanel?.querySelector('.log-header'),
        onClose: closeDrawers
      });

      // Disable native mobile long-press copy/share/save context menu & selection
      window.addEventListener('contextmenu', (e) => {
        if (!e.target?.closest?.('input, textarea')) {
          e.preventDefault();
        }
      }, { passive: false });
      window.addEventListener('selectstart', (e) => {
        if (!e.target?.closest?.('input, textarea')) {
          e.preventDefault();
        }
      }, { passive: false });
      window.addEventListener('dragstart', (e) => {
        if (!e.target?.closest?.('input, textarea')) {
          e.preventDefault();
        }
      }, { passive: false });
    }
  }

  window.BeastsGame = BeastsGame;

  window.addEventListener('DOMContentLoaded', () => {
    if (!window.MYTHOS_HEADLESS_SIM) {
      window.game = new BeastsGame();
    }
  });
})();
