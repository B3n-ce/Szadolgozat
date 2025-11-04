export default [
    {
        "lvl": 0,
        "spells": [
            {
                "name": "Acid Splash",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Instantaneous",
                "description": "Choose one creature you can see within range, or two creatures within range that are within 5 feet of each other. Each target must succeed on a Dexterity saving throw against your spell save DC or takes 1d6 acid damage. The spell’s damage increases to 2d6 at 5th level, 3d6 at 11th level, and 4d6 at 17th level. This spell does not affect unattended objects unless the DM rules otherwise.",
                "classes": ["Wizard", "Sorcerer"]
            },
            {
                "name": "Blade Ward",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 round",
                "description": "Until the end of your next turn, you have resistance to bludgeoning, piercing, and slashing damage from weapon attacks. This provides no benefit against damage types other than those three and ends early only if its duration expires; it does not require concentration.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Booming Blade",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (5-foot radius)",
                "duration": "1 round",
                "description": "As part of casting the spell, make a melee weapon attack against one creature within 5 feet. On a hit, the target suffers the attack’s normal damage and becomes sheathed in booming energy until the start of your next turn. If the target willingly moves before then, it takes 1d8 thunder damage. At 5th level, the melee attack deals an extra 1d8 thunder damage on hit and the move-triggered damage becomes 2d8; at 11th level, on-hit +2d8 and move 3d8; at 17th level, on-hit +3d8 and move 4d8. The spell fails if you don’t make the attack as part of the action.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Chill Touch",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "1 round",
                "description": "Make a ranged spell attack against a creature within range to create a ghostly skeletal hand that clings to it. On a hit, the target takes 1d8 necrotic damage and can’t regain hit points until the start of your next turn. If the target is undead, it also has disadvantage on attack rolls against you until the end of your next turn. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Wizard", "Sorcerer", "Warlock"]
            },
            {
                "name": "Control Flames",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Instantaneous or 1 hour",
                "description": "Choose a nonmagical flame you can see within a 5-foot cube. You can: (1) expand the flame 5 feet in one direction if fuel is present (instantaneous), (2) extinguish the flames in the cube (instantaneous), (3) double or halve the area of bright and dim light and/or change its color (lasting 1 hour), or (4) form simple shapes or images in the flames that animate as you like (lasting 1 hour). You can have only one 1-hour effect active from this spell on a given flame at a time.",
                "classes": ["Druid", "Artificer"]
            },
            {
                "name": "Create Bonfire",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a bonfire in an unoccupied space on the ground that you can see within range; it fills a 5-foot cube. A creature in the bonfire’s space when you cast the spell must succeed on a Dexterity saving throw or take 1d8 fire damage. A creature also takes 1d8 fire damage when it enters the bonfire’s space for the first time on a turn or ends its turn there. The bonfire ignites flammable objects that aren’t worn or carried. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Druid"]
            },
            {
                "name": "Dancing Lights",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration up to 1 minute",
                "description": "Create up to four torch-sized lights within range, which appear as torches, lanterns, or glowing orbs that hover in the air. Each light sheds dim light in a 10-foot radius (or as your table specifies). As a bonus action on your turn, you can move the lights up to 60 feet to new spots within range; two lights can combine into a vaguely humanoid, medium-sized form that sheds dim light in a 10-foot radius. A light must remain within 20 feet of another; if a light goes beyond range, it winks out.",
                "classes": ["Wizard", "Bard"]
            },
            {
                "name": "Druidcraft",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 Feet",
                "duration": "Instantaneous",
                "description": "Whisper to the spirits of nature to create one of the following effects within range: (1) predict the weather at your location for the next 24 hours (a tiny sensory sign appears), (2) instantly make a flower blossom, a seed pod open, or a leaf bud, (3) create a harmless, instantaneous sensory effect such as falling leaves, a puff of wind, or the sound of small animals, or (4) light or snuff out a small flame such as a candle, torch, or campfire. Effects are minor and non-damaging unless the DM rules otherwise.",
                "classes": ["Druid"]
            },
            {
                "name": "Eldritch Blast",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 Feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack against a creature within range. On a hit, the target takes 1d10 force damage. The spell creates more than one beam when you reach higher levels: two beams at 5th level, three at 11th, and four at 17th. You can direct the beams at the same target or different ones; make a separate attack roll for each beam.",
                "classes": ["Warlock"]
            },
            {
                "name": "Fire Bolt",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack against a creature or object within range. On a hit, the target takes 1d10 fire damage. A flammable unattended object hit by this spell ignites. Damage increases to 2d10 at 5th level, 3d10 at 11th, and 4d10 at 17th.",
                "classes": ["Wizard", "Sorcerer"]
            },
            {
                "name": "Friends",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "For the duration, you have advantage on all Charisma checks directed at one creature of your choice that isn’t hostile toward you and that you can see. When the spell ends, the creature realizes you used magic to influence it and typically becomes hostile or at least unfriendly toward you, as appropriate to the situation.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Frostbite",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Choose one creature you can see within range. The target must make a Constitution saving throw. On a failure, it takes 1d6 cold damage and has disadvantage on the next weapon attack roll it makes before the end of its next turn. Damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Green-Flame Blade",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (5-foot radius)",
                "duration": "Instantaneous",
                "description": "As part of casting the spell, make a melee weapon attack against one creature within the spell’s range. On a hit, the target suffers the attack’s normal effects, and green fire leaps to a different creature of your choice within 5 feet of it. The second creature takes fire damage equal to your spellcasting ability modifier. When cast using a spell slot of 1st level or higher, the initial weapon hit and the secondary fire each deal an extra 1d8 fire damage per slot level above 1st. At higher character levels, tables may use the updated cantrip scaling (check your DM’s chosen rules source).",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Guidance",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration up to 1 minute",
                "description": "Touch one willing creature. Once before the spell ends, the target can roll a d4 and add the result to one ability check of its choice. The target can decide to use the die before or after making the check, but before the outcome is determined. The spell then ends.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Gust",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Choose a point within range. You manipulate air in a 5-foot or 30-foot-sized effect as your table uses: push one Medium or smaller creature up to 5 feet if it fails a Strength saving throw; move one unsecured object weighing up to 5 pounds up to 5 feet; or create a harmless sensory effect such as a puff of wind that disperses gas or vapor in a small area. The effect is brief and non-damaging unless the DM rules otherwise.",
                "classes": ["Sorcerer", "Wizard", "Druid"]
            },
            {
                "name": "Infestation",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Target one creature you can see within range. It must succeed on a Constitution saving throw or take 1d6 poison damage and immediately move 5 feet in a direction of your choice if able (this movement doesn’t provoke opportunity attacks and can’t move the target into obviously hazardous terrain). The creature’s movement is random at some tables; use your DM’s ruling. Damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Light",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Touch one object no larger than 10 feet in any dimension. It sheds bright light in a 20-foot radius and dim light for an additional 20 feet for the duration. The light can be colored as you like. Covering the object completely blocks the light. Recasting this spell ends any previous casting you have active. If you target an attended object carried or worn by a hostile creature, that creature can make a Dexterity saving throw to negate the effect.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Lightning Lure",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (15-foot radius)",
                "duration": "Instantaneous",
                "description": "Choose one creature you can see within 15 feet. The target must succeed on a Strength saving throw or be pulled up to 10 feet straight toward you and then take 1d8 lightning damage if it ends this movement within 5 feet of you. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Mage Hand",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 minute",
                "description": "A spectral hand appears at a point you choose within range and lasts for the duration. The hand can manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out. It can move up to 30 feet each turn and can’t attack, activate magic items, or carry more than 10 pounds. It vanishes if ever more than 30 feet from you or if you dismiss it as an action. You can use a bonus action to control the hand.",
                "classes": ["Wizard", "Sorcerer", "Bard", "Warlock"]
            },
            {
                "name": "Magic Stone",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "1 minute",
                "description": "Touch one to three pebbles and imbue them with magic. You or another creature can make a ranged spell attack with a pebble by throwing it or using a sling (range of the sling if used). On a hit, the target takes 1d6 bludgeoning damage. If you are the one who made the stones, add your spellcasting ability modifier to the attack and damage rolls; otherwise, the thrower uses your spell attack modifier but not your ability modifier for damage unless you rule otherwise at the table. The spell ends on a stone after it hits or when the duration expires.",
                "classes": ["Druid"]
            },
            {
                "name": "Mending",
                "school": "Transmutation",
                "castingTime": "1 Minute",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "This spell repairs a single break or tear in an object you touch, such as a broken chain link, two halves of a broken key, a torn cloak, or a leaking wineskin, provided the break or tear is no larger than 1 foot in any dimension. The spell can physically repair a magic item or construct but doesn’t restore lost magic. For complex items with multiple parts, you can only repair a single break or component per casting.",
                "classes": ["Cleric", "Druid", "Bard", "Wizard", "Artificer"]
            },
            {
                "name": "Message",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "1 round",
                "description": "Point your finger toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear. You can cast the spell through solid objects if you know the target is beyond the barrier, but magical silence, 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood blocks the spell. The message doesn’t need line of sight if there’s a path; it follows twists and turns around corners.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Mind Sliver",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 round",
                "description": "Target one creature you can see within range. The target must succeed on an Intelligence saving throw or take 1d6 psychic damage and subtract 1d4 from the next saving throw it makes before the end of your next turn. Damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Wizard"]
            },
            {
                "name": "Minor Illusion",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 minute",
                "description": "Create a sound or an image of an object within range that lasts for the duration. The sound can be your voice, someone else’s voice, music, or another sound at a volume from a whisper to a scream. The image must fit within a 5-foot cube and can’t create sound, light, smell, or other sensory effects and can’t move. Physical interaction reveals it to be an illusion. A creature that uses an action to examine the effect can determine it is an illusion with a successful Intelligence (Investigation) check against your spell save DC.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Mold Earth",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous or 1 hour",
                "description": "Target loose earth or stone you can see within a 5-foot cube. Choose one: (1) excavate it, moving it along the ground and creating a 5-foot-deep hole or similar earthwork (instantaneous); (2) cause shapes, colors, or words to appear on dirt or stone, remaining for 1 hour; (3) cause difficult terrain in a 5-foot area by shaping the earth; or (4) move earth from one 5-foot cube to another on the ground. Magical or worked stone may be unaffected at the DM’s discretion.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Poison Spray",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "10 feet",
                "duration": "Instantaneous",
                "description": "You extend your hand toward a creature you can see within range and project a puff of noxious gas. The target must succeed on a Constitution saving throw or take 1d12 poison damage. Damage increases to 2d12 at 5th level, 3d12 at 11th, and 4d12 at 17th. Creatures immune to poison damage or the poisoned condition may be unaffected as appropriate.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Prestidigitation",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "10 feet",
                "duration": "Up to 1 hour",
                "description": "Perform a minor magical trick for practice or utility. You can: (1) create a harmless sensory effect such as a shower of sparks, a faint musical note, or an odd odor; (2) light or snuff out a candle, torch, or small campfire; (3) clean or soil an object no larger than 1 cubic foot; (4) chill, warm, or flavor up to 1 cubic foot of nonliving material for 1 hour; (5) make a color, small mark, or symbol appear on an object or surface for 1 hour; (6) create a nonmagical trinket or an illusory image that fits in your hand and lasts until the end of your next turn. Up to three non-instantaneous effects can be active at once.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Primal Savagery",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "Your teeth or fingernails sharpen with primal magic. Make a melee spell attack against one creature within your reach. On a hit, the target takes 1d10 acid damage. After the attack, your features return to normal. Damage increases to 2d10 at 5th level, 3d10 at 11th, and 4d10 at 17th.",
                "classes": ["Druid"]
            },
            {
                "name": "Produce Flame",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "10 minutes",
                "description": "A flickering flame appears in your hand. It sheds bright light in a 10-foot radius and dim light for an additional 10 feet and doesn’t harm you or your gear. You can make a ranged spell attack with the flame either when you cast the spell or as an action on a later turn, hurling it at a creature within 30 feet. On a hit, the target takes 1d8 fire damage. The spell ends after you hurl the flame. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Druid"]
            },
            {
                "name": "Ray of Frost",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack against a creature within range. On a hit, the target takes 1d8 cold damage, and its speed is reduced by 10 feet until the start of your next turn. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Resistance",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration up to 1 minute",
                "description": "Touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one saving throw of its choice. The target can decide to use the die before or after rolling, but before the outcome is determined. The spell then ends.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Sacred Flame",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Flame-like radiance descends on a creature you can see within range. The target must succeed on a Dexterity saving throw or take 1d8 radiant damage. The target gains no benefit from cover for this save, except full cover. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Cleric"]
            },
            {
                "name": "Sapping Sting",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack (some tables use a Constitution save; follow your DM). On a hit or failed save (as used), the target takes 1d6 necrotic damage and can’t regain hit points until the start of your next turn. Damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Cleric"]
            },
            {
                "name": "Shape Water",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous or 1 hour",
                "description": "Choose an area of water you can see within a 5-foot cube. You can: (1) move or change the flow of the water as you direct (instantaneous), (2) change its color or opacity for up to 1 hour, (3) form it into simple shapes or animate it for up to 1 hour, or (4) freeze the water if no creatures are in it, for up to 1 hour. Only one 1-hour effect can be active at a time on a given volume of water you’ve affected.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Shillelagh",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "1 minute",
                "description": "The wood of a club or quarterstaff you are holding is imbued with nature’s power. For the duration, you can use your spellcasting ability instead of Strength for attack and damage rolls of attacks using that weapon, and the weapon’s damage die becomes 1d8. The weapon becomes magical if it isn’t already. At some tables, the damage scales with character level (2d8/3d8/4d8 at 5/11/17); confirm with your DM.",
                "classes": ["Druid"]
            },
            {
                "name": "Shocking Grasp",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Make a melee spell attack against a creature you try to touch. You have advantage on the attack roll if the target is wearing metal armor. On a hit, the target takes 1d8 lightning damage, and it can’t take reactions until the start of its next turn. Damage increases to 2d8 at 5th level, 3d8 at 11th, and 4d8 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Spare the Dying",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Touch a living creature that has 0 hit points. The creature becomes stable—its death saving throws stop—but it doesn’t regain hit points. This spell has no effect on undead or constructs.",
                "classes": ["Cleric"]
            },
            {
                "name": "Sword Burst",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self (5-foot radius)",
                "duration": "Instantaneous",
                "description": "You create a momentary circle of spectral blades that sweep around you. Each creature of your choice other than you within 5 feet must make a Dexterity saving throw or take 1d6 force damage. The damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Thaumaturgy",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Up to 1 minute",
                "description": "Manifest a minor wonder within range. You can: (1) make your voice boom three times as loud for 1 minute, (2) cause flames to flicker, brighten, dim, or change color for 1 minute, (3) cause harmless tremors in the ground for 1 minute, (4) create an instantaneous sound from a point of your choice, (5) cause an unlocked door or window to fly open or slam shut, or (6) alter the appearance of your eyes for 1 minute. You can have up to three effects active at once.",
                "classes": ["Cleric"]
            },
            {
                "name": "Thorn Whip",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Create a long, vine-like whip covered in thorns and lash a creature within range. Make a melee spell attack. On a hit, the target takes 1d6 piercing damage, and if the creature is Large or smaller, you pull it up to 10 feet closer to you. Damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Druid"]
            },
            {
                "name": "Thunderclap",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (5-foot radius)",
                "duration": "Instantaneous",
                "description": "You create a burst of thunderous sound that can be heard up to 100 feet away. Each creature other than you within 5 feet must succeed on a Constitution saving throw or take 1d6 thunder damage. The damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Toll the Dead",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Point at one creature you can see within range and let the sound of a dolorous bell fill the air. The target must succeed on a Wisdom saving throw or take necrotic damage. If the target is at full hit points, it takes 1d8 necrotic damage; if it is missing any hit points, it instead takes 1d12 necrotic damage. Damage increases to 2d8/2d12 at 5th level, 3d8/3d12 at 11th, and 4d8/4d12 at 17th.",
                "classes": ["Cleric", "Warlock"]
            },
            {
                "name": "True Strike",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration up to 1 round",
                "description": "Point at a target within range (your familiar points too if you have one). On your next turn, you gain advantage on the first attack roll against the target, provided the spell hasn’t ended. The spell ends after you make that attack or if your concentration ends.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Vicious Mockery",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Unleash a string of subtlely enchanted insults at one creature you can see within range. If the target can hear you (though it need not understand you), it must succeed on a Wisdom saving throw or take 1d4 psychic damage and have disadvantage on the next attack roll it makes before the end of its next turn. Damage increases to 2d4 at 5th level, 3d4 at 11th, and 4d4 at 17th.",
                "classes": ["Bard"]
            },
            {
                "name": "Word of Radiance",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "5 feet",
                "duration": "Instantaneous",
                "description": "You utter a divine word, and searing radiance erupts from you. Each creature of your choice that you can see within 5 feet must make a Constitution saving throw or take 1d6 radiant damage. The damage increases to 2d6 at 5th level, 3d6 at 11th, and 4d6 at 17th.",
                "classes": ["Cleric"]
            }
        ]
    },
    {
        "lvl": 1,
        "spells": [
            {
                "name": "Absorb Elements",
                "school": "Abjuration",
                "castingTime": "1 Reaction",
                "range": "Self",
                "duration": "1 round",
                "description": "When you take acid, cold, fire, lightning, or thunder damage, use your reaction to gain resistance to that instance and until the start of your next turn. The first time you hit with a melee attack before then, it deals +1d6 of the stored type (extra damage +1d6 per slot level above 1st).",
                "classes": ["Druid", "Ranger", "Sorcerer", "Wizard"]
            },
            {
                "name": "Alarm",
                "school": "Abjuration",
                "castingTime": "1 Minute",
                "range": "30 feet",
                "duration": "8 Hours",
                "description": "Ward a door, window, or 20-ft cube. Choose audible (within 60 ft) or mental (you, if within 1 mile). Triggered when a Tiny+ creature enters without being designated as ignored. Creatures under the effect of pass without trace/stealth still trigger unless explicitly exempt.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Animal Friendship",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "24 hours",
                "description": "Convince one beast (INT 3 or less) you mean no harm. It must succeed on a Wisdom save or be charmed by you for the duration. The spell ends if you or your allies harm it. At higher slots, target one additional beast per slot level above 1st.",
                "classes": ["Bard", "Druid", "Ranger"]
            },
            {
                "name": "Armor of Agathys",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 hour",
                "description": "Gain 5 temporary HP. While you have any of these, a creature that hits you with a melee attack takes 5 cold damage. Temp HP and damage both increase by 5 per slot level above 1st.",
                "classes": ["Warlock"]
            },
            {
                "name": "Arms of Hadar",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self (10-foot radius)",
                "duration": "Instantaneous",
                "description": "Tendrils erupt. Each creature in 10 ft must make a Strength save or take 2d6 necrotic damage and can’t take reactions until its next turn; on a success, half damage and no rider. Damage +1d6 per slot level above 1st.",
                "classes": ["Warlock"]
            },
            {
                "name": "Bane",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Up to three creatures make Charisma saves. On a failure, they subtract 1d4 from attack rolls and saving throws for the duration. Target +1 creature per slot level above 1st.",
                "classes": ["Cleric"]
            },
            {
                "name": "Beast Bond",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "Touch a willing beast (not hostile). While you can see each other, you have a telepathic link for simple emotions/directions, and the beast has advantage on attacks against creatures within 5 ft of you.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Bless",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Up to three creatures gain +1d4 to attack rolls and saving throws for the duration. Target +1 creature per slot level above 1st.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Burning Hands",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (15-foot cone)",
                "duration": "Instantaneous",
                "description": "Creatures in a 15-ft cone make Dexterity saves; on a fail take 3d6 fire damage, success half. Unattended flammables ignite. Damage +1d6 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Catapult",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Hurl a loose object (1–5 lb) in a 90-ft line. A creature in the path makes a Dexterity save; on a fail, it takes 3d8 bludgeoning and the object stops at the target. On success, the object keeps flying. Damage +1d8 per slot level above 1st.",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Cause Fear",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One creature you can see makes a Wisdom save or becomes frightened of you until the spell ends. It can repeat the save at the end of each of its turns to end the effect. Target +1 creature per slot level above 1st (each within 30 ft of another).",
                "classes": ["Warlock"]
            },
            {
                "name": "Ceremony",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Perform one rite (Atonement, Bless Water, Coming of Age, Dedication, Funeral Rite, or Wedding), each granting a specific long-term minor boon or effect as defined by your table’s rules; most require costly material components and can affect a creature only once.",
                "classes": ["Cleric"]
            },
            {
                "name": "Chaos Bolt",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack; on hit deal 2d8 + 1d6 damage. Choose the damage type from a table based on a d8 roll. If the two d8s show the same number, the bolt leaps to a new target within 30 ft with a new attack roll. Damage +1d6 per slot level above 1st.",
                "classes": ["Sorcerer"]
            },
            {
                "name": "Charm Person",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "Attempt to charm a humanoid you can see. It makes a Wisdom save with advantage if you or allies are fighting it. On a failure, it is charmed by you until the spell ends or you/your allies harm it. When it ends, it knows it was charmed. Target +1 humanoid per slot level above 1st.",
                "classes": ["Bard", "Druid", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Chromatic Orb",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack; on hit deal 3d8 of a chosen type (acid, cold, fire, lightning, poison, or thunder). Damage +1d8 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Color Spray",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self (15-foot cone)",
                "duration": "1 round",
                "description": "Roll 6d10; the total is the HP pool affected, starting with creatures with the lowest current HP in the cone. Affected creatures are blinded until the end of your next turn. Undead/creatures immune to blindness are unaffected. Pool +2d10 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Command",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 round",
                "description": "Speak a one-word command to a creature that can understand you. It makes a Wisdom save; on a failure, it follows the command on its next turn if not directly harmful. Common options: Approach, Drop, Flee, Grovel, Halt. Target +1 creature per slot level above 1st.",
                "classes": ["Cleric"]
            },
            {
                "name": "Compelled Duel",
                "school": "Enchantment",
                "castingTime": "1 Bonus Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One creature makes a Wisdom save or is drawn to focus on you: disadvantage on attacks against others and must make a Wisdom save each time it tries to move to a space more than 30 ft away from you. The effect ends if you attack another creature, cast a spell on another creature, or an ally targets the creature with a harmful effect.",
                "classes": ["Paladin"]
            },
            {
                "name": "Comprehend Languages",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 hour",
                "description": "For the duration, you understand the literal meaning of any spoken language you hear and any written language you touch (1 minute per page). It doesn’t decode secret messages or glyphs, and you must be touching the text.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Create or Destroy Water",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Create up to 10 gallons of clean water in containers or as rain in a 30-ft cube, or destroy/fog-clear the same amount within range. At higher slots, create/destroy +10 gallons per slot level above 1st or affect a cube +5 ft per slot level.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Cure Wounds",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "A creature you touch regains 1d8 + your spellcasting ability modifier HP. No effect on constructs or undead (unless your table says otherwise). Healing +1d8 per slot level above 1st.",
                "classes": ["Bard", "Cleric", "Druid", "Paladin"]
            },
            {
                "name": "Detect Evil and Good",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Sense aberrations, celestials, elementals, fey, fiends, and undead within 30 ft, as well as consecrated/desecrated places or objects. You know the type and direction (not identity) while within range.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Detect Magic",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Sense the presence of magic within 30 ft. As an action, see a faint aura around visible creatures/objects that bear magic and learn the school, if any. Blocked by 1 ft stone, 1 inch common metal, thin sheet of lead, or 3 ft wood/dirt.",
                "classes": ["Bard", "Cleric", "Druid", "Paladin", "Ranger", "Wizard"]
            },
            {
                "name": "Detect Poison and Disease",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Sense poisons, poisonous creatures, and diseases within 30 ft; learn their locations and types if present. Can penetrate most barriers but not 1 ft stone, 1 inch common metal, thin lead, or 3 ft wood/dirt.",
                "classes": ["Cleric", "Druid", "Paladin", "Ranger"]
            },
            {
                "name": "Disguise Self",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 hour",
                "description": "Change your appearance (including clothing, armor, weapons, gear) within your size (1 ft shorter/taller) and build. Physical inspection reveals the illusion; creatures can use Investigation (action) vs your spell save DC to discern it.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Dissonant Whispers",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "One creature makes a Wisdom save; on a failure, takes 3d6 psychic damage and must immediately use its reaction to move as far as its speed allows away from you (not into obvious hazards). On success, half damage and no forced movement. Damage +1d6 per slot level above 1st.",
                "classes": ["Bard"]
            },
            {
                "name": "Divine Favor",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Your weapon attacks deal an extra 1d4 radiant damage on hit for the duration.",
                "classes": ["Paladin"]
            },
            {
                "name": "Earth Tremor",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (10-foot radius)",
                "duration": "Instantaneous",
                "description": "Shake the ground. Each creature other than you in a 10-ft radius must make a Dexterity save or take 1d6 bludgeoning damage and fall prone. If the ground is loose earth/stone, it becomes difficult terrain. Damage +1d6 per slot level above 1st.",
                "classes": ["Druid"]
            },
            {
                "name": "Ensnaring Strike",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit a creature with a weapon attack before the spell ends, the target must succeed on a Strength save or be restrained by vines. A restrained target takes 1d6 piercing damage at the start of each of its turns and can use an action to make a Strength check vs your DC, ending the effect on a success. Large+ have advantage; Huge+ are unaffected. Damage +1d6 per slot level above 1st.",
                "classes": ["Ranger"]
            },
            {
                "name": "Entangle",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "20-ft square of grasping weeds on ground. Creatures in the area when cast must make a Strength save or be restrained until the spell ends; restrained creatures can use an action to make a Strength check vs your DC to end it. Area is difficult terrain while the plants remain.",
                "classes": ["Druid"]
            },
            {
                "name": "Expeditious Retreat",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "When you cast it, and as a bonus action each of your turns, you can take the Dash action.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Faerie Fire",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Outline creatures in a 20-ft cube (Dexterity save negates). Affected creatures shed dim light; attacks against them have advantage if attackers can see them, and they can’t benefit from being invisible.",
                "classes": ["Bard", "Druid"]
            },
            {
                "name": "False Life",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 hour",
                "description": "Gain 1d4 + 4 temporary HP for the duration. Temp HP +5 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Feather Fall",
                "school": "Transmutation",
                "castingTime": "1 Reaction",
                "range": "60 feet",
                "duration": "1 minute",
                "description": "Choose up to five falling creatures. Their rate of descent slows to 60 ft per round until the spell ends, and they take no falling damage on landing and can land on their feet.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Find Familiar",
                "school": "Conjuration",
                "castingTime": "1 Hour",
                "range": "10 feet",
                "duration": "Instantaneous",
                "description": "Summon a familiar (a spirit that takes an animal form). Acts independently but obeys you; can’t attack but can take other actions. As an action, you can perceive through its senses. You can deliver a touch spell through it when you cast, using its reaction. Can dismiss/recall; resummon changes form.",
                "classes": ["Wizard"]
            },
            {
                "name": "Fog Cloud",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Create a 20-ft-radius sphere of fog centered on a point; area is heavily obscured and spreads around corners. Moderate wind (10+ mph) disperses after 4 rounds; strong wind disperses in 1 round. Radius +20 ft per slot level above 1st.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Frost Fingers",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (15-foot cone)",
                "duration": "Instantaneous",
                "description": "Creatures in a 15-ft cone make Constitution saves; on a failure, take 2d8 cold damage, success half. Unprotected water in the area freezes to a depth decided by the DM. Damage +1d8 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Goodberry",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Create up to ten berries that last 24 hours. A creature can use an action to eat one to regain 1 HP; eating a berry provides enough nourishment for a day.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Grease",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 minute",
                "description": "Slick grease covers a 10-ft square. It is difficult terrain. When the grease appears, each creature in it must succeed on a Dexterity save or fall prone. A creature that enters or ends its turn there must also save or fall prone.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Guiding Bolt",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "1 round",
                "description": "Make a ranged spell attack; on hit, deal 4d6 radiant damage, and the next attack roll against the target before the end of your next turn has advantage. Damage +1d6 per slot level above 1st.",
                "classes": ["Cleric"]
            },
            {
                "name": "Hail of Thorns",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit with a ranged weapon attack before the spell ends, the attack creates a 5-ft-radius burst. The target and creatures within 5 ft must make a Dexterity save; on a failure, they take 1d10 piercing damage (success half). Damage +1d10 per slot level above 1st.",
                "classes": ["Ranger"]
            },
            {
                "name": "Healing Word",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A creature you can see regains 1d4 + your spellcasting ability modifier HP. No effect on constructs or undead unless allowed by your table. Healing +1d4 per slot level above 1st.",
                "classes": ["Bard", "Cleric", "Druid"]
            },
            {
                "name": "Hellish Rebuke",
                "school": "Evocation",
                "castingTime": "1 Reaction",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "When a creature damages you, point at it; it must make a Dexterity save or take 2d10 fire damage (success half). Damage +1d10 per slot level above 1st.",
                "classes": ["Warlock"]
            },
            {
                "name": "Heroism",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "A willing creature becomes immune to being frightened and gains temporary HP equal to your spellcasting modifier at the start of each of its turns. Temp HP don’t stack; they refresh each turn.",
                "classes": ["Bard", "Paladin"]
            },
            {
                "name": "Hex",
                "school": "Enchantment",
                "castingTime": "1 Bonus Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Curse a creature you can see. Until the spell ends, your attacks deal +1d6 necrotic damage to it, and it has disadvantage on ability checks of one ability you choose. When the target drops to 0 HP before the spell ends, you can use a bonus action to curse a new creature. Duration increases with higher slots (8 hours at 3rd, 24 hours at 5th).",
                "classes": ["Warlock"]
            },
            {
                "name": "Hunter's Mark",
                "school": "Divination",
                "castingTime": "1 Bonus Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Mark a creature as your quarry: you deal +1d6 damage to it whenever you hit with a weapon attack, and you have advantage on Perception/Survival checks to find it. If it drops to 0 HP, you can move the mark as a bonus action. Duration increases at higher slots (8 hours at 3rd, 24 hours at 5th).",
                "classes": ["Ranger"]
            },
            {
                "name": "Ice Knife",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack against one creature; on hit, it takes 1d10 piercing damage. The shard then explodes: the target and each creature within 5 ft must make a Dexterity save or take 2d6 cold damage (success half). Cold damage +1d6 per slot level above 1st.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Identify",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Learn a magic item’s properties, how to use them, whether it requires attunement, and how many charges it has (if any). If you touch a creature or object bearing a spell effect, you learn which spell created it.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Illusory Script",
                "school": "Illusion",
                "castingTime": "1 Minute",
                "range": "Touch",
                "duration": "10 days",
                "description": "Write on parchment or similar surface and designate creatures who can read the true message. To others, the writing appears as unintelligible script or a different message of your choice. Physical examination reveals no magic without identify/true sight.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Inflict Wounds",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Make a melee spell attack; on hit, the target takes 3d10 necrotic damage. Damage +1d10 per slot level above 1st.",
                "classes": ["Cleric"]
            },
            {
                "name": "Jump",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 minute",
                "description": "Touch a creature; its jump distance is tripled for the duration.",
                "classes": ["Bard", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Longstrider",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Touch a creature; its speed increases by 10 ft for the duration. You can target one additional creature per slot level above 1st.",
                "classes": ["Bard", "Druid", "Ranger"]
            },
            {
                "name": "Mage Armor",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "8 hours",
                "description": "Touch an unarmored willing creature; its base AC becomes 13 + its Dexterity modifier for the duration. The effect ends if the target dons armor or you dismiss it as an action.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Magic Missile",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Create three darts of force that automatically hit creatures of your choice within range, each dealing 1d4+1 force damage. You can direct multiple darts at one target. Darts +1 per slot level above 1st.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Protection from Evil and Good",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 10 minutes",
                "description": "Touch a willing creature to protect it from aberrations, celestials, elementals, fey, fiends, and undead: creatures of those types have disadvantage on attacks against the target, and the target can’t be charmed, frightened, or possessed by them. If it’s already charmed/frightened/possessed, the target has advantage on any new save against the effect.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Purify Food and Drink",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "10 feet",
                "duration": "Instantaneous",
                "description": "All nonmagical food and drink in a 5-ft-radius sphere are rendered free of poison and disease. Does not affect magical or spoiled-by-age items unless the table rules allow.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Ray of Sickness",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack; on hit, deal 2d8 poison damage, and the target must make a Constitution save or be poisoned until the end of your next turn. Damage +1d8 per slot level above 1st.",
                "classes": ["Cleric", "Sorcerer", "Wizard"]
            },
            {
                "name": "Sanctuary",
                "school": "Abjuration",
                "castingTime": "1 Bonus Action",
                "range": "30 feet",
                "duration": "1 minute",
                "description": "Ward a creature you can see. Any creature that targets it with an attack or harmful spell must first make a Wisdom save; on a failure, it must choose a new target or lose the attack/spell. The ward ends if the warded creature makes an attack, casts a spell that affects an enemy, or deals damage.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Searing Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit with a melee weapon attack before the spell ends, the attack deals +1d6 fire damage. At the start of each of the target’s turns, it makes a Constitution save; on a failure, it takes 1d6 fire damage. The flames end on a success or if the target or a creature uses an action to douse them. Extra damage +1d6 per slot level above 1st.",
                "classes": ["Paladin"]
            },
            {
                "name": "Shield",
                "school": "Abjuration",
                "castingTime": "1 Reaction",
                "range": "Self",
                "duration": "1 round",
                "description": "When you are hit by an attack or targeted by magic missile, gain +5 AC until the start of your next turn, including against the triggering attack, and you take no damage from magic missile.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Shield of Faith",
                "school": "Abjuration",
                "castingTime": "1 Bonus Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A shimmering field surrounds a creature you can see, granting +2 bonus to AC for the duration.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Silent Image",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create a visible image no larger than a 15-ft cube. You can move it (within range) as an action. It makes no sound/smell/light and can’t cause damage. Physical interaction reveals the illusion; a creature can use an action to make an Investigation check vs your DC to discern it.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Silvery Barbs",
                "school": "Enchantment",
                "castingTime": "1 Reaction",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "When a creature you can see succeeds on an attack, ability check, or save, force it to reroll the d20 and use the lower roll. Then choose a different creature (including you) within range to gain advantage on the next attack roll, ability check, or saving throw it makes within 1 minute.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Sleep",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "1 minute",
                "description": "Roll 5d8; the total is the HP pool affected. Starting with the lowest current HP in a 20-ft radius, creatures fall unconscious until the spell ends or they take damage or are shaken awake. Undead and creatures immune to being charmed aren’t affected. Pool +2d8 per slot level above 1st.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Speak with Animals",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "10 minutes",
                "description": "For the duration, you can comprehend and verbally communicate with beasts. Knowledge and awareness of many beasts is limited by their Intelligence, but they can relay information about nearby locations and creatures.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Tasha's Caustic Brew",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (30-foot line)",
                "duration": "Concentration, up to 1 minute",
                "description": "A 30-ft by 5-ft line of acid sprays forth. Each creature in the line makes a Dexterity save or becomes covered in acid. A covered creature takes 2d4 acid damage at the start of each of its turns until it or another uses an action to scrape/wash off the acid. Damage +2d4 per two slot levels above 1st (i.e., +2d4 at 3rd, +4d4 at 5th, etc.).",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Tasha's Hideous Laughter",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One creature makes a Wisdom save; on a failure, it falls prone, becoming incapacitated and unable to stand as it laughs. At the end of each of its turns—and each time it takes damage—it can make another Wisdom save, ending the effect on a success.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Tenser's Floating Disk",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "Create a 3-ft-diameter disk of force that floats 3 ft above the ground, carries up to 500 lb, and follows you at 20 ft. If it’s ever more than 20 ft away, it follows you. It can traverse only solid, relatively level surfaces; it can go down but not up stairs unless pulled with a suitable method at your table.",
                "classes": ["Wizard"]
            },
            {
                "name": "Thunderous Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit with a melee weapon attack before the spell ends, the attack deals +2d6 thunder damage and the target must succeed on a Strength save or be pushed 10 ft away and knocked prone.",
                "classes": ["Paladin"]
            },
            {
                "name": "Thunderwave",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (15-foot cube)",
                "duration": "Instantaneous",
                "description": "A wave of thunderous force sweeps out. Each creature in a 15-ft cube originating from you must make a Constitution save. On a failure, a creature takes 2d8 thunder damage and is pushed 10 ft away; on a success, half damage and no push. Unsecured objects are pushed, and the sound is audible out to 300 ft. Damage +1d8 per slot level above 1st.",
                "classes": ["Bard", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Unseen Servant",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 hour",
                "description": "Create an invisible, mindless, shapeless force that performs simple tasks (move up to 15 ft and interact with objects). It has AC 10, 1 HP, Str 2, and can’t attack. If it goes beyond 60 ft from you, it ceases to exist.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Witch Bolt",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Make a ranged spell attack; on a hit, deal 1d12 lightning damage and create a sustained arc to the target for the duration. On your turns, you can use your action to deal 1d12 lightning damage automatically while the target remains within range and line of sight. Moving out of range/total cover ends the arc. Initial hit damage +1d12 per slot level above 1st.",
                "classes": ["Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Wrathful Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit with a melee weapon attack before the spell ends, the attack deals +1d6 psychic damage and the target must make a Wisdom save or become frightened of you. As an action, the target can make a Wisdom check vs your DC to end the effect.",
                "classes": ["Paladin"]
            },
            {
                "name": "Zephyr Strike",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Until the spell ends, your movement doesn’t provoke opportunity attacks. Once before the spell ends, give yourself advantage on one weapon attack; it deals +1d8 force damage, and your speed increases by 30 ft until the end of that turn.",
                "classes": ["Ranger"]
            }
        ]
    },
    {
        "lvl": 2,
        "spells": [
            {
                "name": "Aganazzar's Scorcher",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "A 30-foot-long, 5-foot-wide line of fire blasts from you. Creatures in the line make a Dexterity save; on a failure they take 3d8 fire damage, or half on success. Damage increases by 1d8 per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Aid",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "8 hours",
                "description": "Up to three creatures in range have their current and maximum hit points increased by 5 for the duration. Increase by 5 for each slot level above 2nd.",
                "classes": ["Cleric"]
            },
            {
                "name": "Alter Self",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 hour",
                "description": "You reshape yourself, choosing one option: Aquatic Adaptation (breathe underwater and gain swim speed equal to your walking speed), Change Appearance (alter height, weight, facial features, voice, etc.; action to change again), or Natural Weapons (grow a melee natural weapon that deals 1d6 bludgeoning/piercing/slashing; you are proficient and use STR or DEX). Effects end when the spell ends.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Animal Messenger",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "24 hours",
                "description": "Enchant a Tiny beast to carry a message of up to 25 words to a recipient fitting your description at a location you name. The beast travels for the duration; if it reaches the location, it delivers the message in your voice. If the recipient isn’t there, the message is not delivered.",
                "classes": ["Bard", "Druid", "Ranger"]
            },
            {
                "name": "Arcane Lock",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Until dispelled",
                "description": "Magically lock a closed door, window, gate, chest, etc. The DC to break/open increases by 10. You can set a password or designate creatures who can open it normally. Knock suppresses this for 10 minutes. (Material: 25 gp gold dust, consumed.)",
                "classes": ["Wizard"]
            },
            {
                "name": "Augury",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "Receive an omen about a course of action you plan to take within the next 30 minutes: Weal (good), Woe (bad), Weal and Woe, or Nothing. Repeated castings before a long rest risk a cumulative 25% chance of a random result.",
                "classes": ["Cleric"]
            },
            {
                "name": "Barkskin",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A willing creature’s skin hardens. For the duration, the target’s AC can’t be less than 16, regardless of armor or Dexterity modifier.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Beast Sense",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "Touch a willing beast. For the duration, you can use your action to see through its eyes and hear what it hears, continuing to do so until you use your action to return to your senses. While doing so, you are deaf and blind to your own senses.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Blindness/Deafness",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 minute",
                "description": "Choose a creature to make a Constitution save. On a failure, it is either blinded or deafened (your choice). The target can make a Constitution save at the end of each of its turns, ending the effect on a success. Affect one additional creature per slot level above 2nd.",
                "classes": ["Cleric", "Sorcerer", "Wizard"]
            },
            {
                "name": "Blur",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Your body becomes blurred. Creatures that rely on sight have disadvantage on attack rolls against you. Creatures that can’t see you or that see through illusions ignore this effect.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Branding Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit with a weapon attack before the spell ends, the attack deals +2d6 radiant damage, and the target sheds dim light (5 ft), becomes visible if invisible, and can’t turn invisible until the spell ends. Extra damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Paladin"]
            },
            {
                "name": "Calm Emotions",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Humanoids in a 20-foot-radius sphere make Charisma saves. On a failure, choose: suppress effects causing charm or fear, or make targets indifferent toward creatures of your choice (hostility resumes if they are attacked or harmed).",
                "classes": ["Bard", "Cleric"]
            },
            {
                "name": "Cloud of Daggers",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Fill a 5-foot cube with spinning blades. A creature takes 4d4 slashing damage when it enters the area for the first time on a turn or starts its turn there. Damage increases by 2d4 per slot level above 2nd.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Continual Flame",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Until dispelled",
                "description": "Create a flame that produces light like a torch, without heat or fuel. It can be covered but not smothered or quenched by nonmagical means. (Material: ruby dust worth 50 gp, consumed.)",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Cordon of Arrows",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "5 feet",
                "duration": "8 hours",
                "description": "Plant four nonmagical arrows/bolts in the ground. Each time a creature (other than those you designate) comes within 30 ft of the ammunition, one piece flies at it and makes a ranged attack using your spell attack modifier; on a hit, it takes 1d6 piercing and the ammunition is destroyed. Ammunition +2 per slot level above 2nd.",
                "classes": ["Ranger"]
            },
            {
                "name": "Crown of Madness",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One humanoid makes a Wisdom save or is charmed. While charmed, it must use its action before moving on each of its turns to make a melee attack against a creature you mentally choose. You must use your action each turn to maintain control; otherwise, the target acts normally for that turn.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Darkness",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create a 15-foot-radius sphere of magical darkness that spreads around corners. Nonmagical light can’t illuminate it, and creatures with darkvision can’t see through it. If cast on an object, the darkness moves with it. A 2nd-level or lower light spell in the area is dispelled.",
                "classes": ["Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Darkvision",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "8 hours",
                "description": "A willing creature you touch gains darkvision out to 60 ft for the duration.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Detect Thoughts",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "For the duration, you can read surface thoughts of creatures you can see within 30 ft (no save). As an action, you can probe deeper; the target makes a Wisdom save to resist. You can also search for thinking creatures in the area.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Dragon's Breath",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "Touch a willing creature. It can use its action to exhale a 15-foot cone of acid, cold, fire, lightning, or poison. Creatures in the cone make a Dexterity save, taking 3d6 of the chosen type on a failure, or half on success. Damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Dust Devil",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a 5-foot-radius, 10-foot-high swirling column of air that lightly obscures its area. As a bonus action, you can move it up to 30 ft. A creature that ends its turn within 5 ft must make a Strength save or takes 1d8 bludgeoning damage and is pushed 10 ft. Damage increases by 1d8 per slot level above 2nd.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Earthbind",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One flying creature you can see makes a Strength save. On a failure, its flying speed becomes 0 and it descends up to 60 ft per round until it lands. Nonflying creatures are unaffected.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Enhance Ability",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "Touch a creature to grant one: Bear’s Endurance (advantage on CON checks, +2d6 temporary HP), Bull’s Strength (advantage STR checks; carrying capacity doubled), Cat’s Grace (advantage DEX checks; no damage from falls 20 ft or less if not incapacitated), Eagle’s Splendor (advantage CHA checks), Fox’s Cunning (advantage INT checks), Owl’s Wisdom (advantage WIS checks). Target +1 creature per slot level above 2nd.",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer"]
            },
            {
                "name": "Enlarge/Reduce",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A creature or object you can see grows or shrinks. Enlarge: size doubles in all dimensions (weight ×8), advantage on STR checks/saves, and weapon attacks deal +1d4 damage. Reduce: size halves (weight ÷8), disadvantage on STR checks/saves, and weapon attacks deal −1d4 damage.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Enthrall",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 minute",
                "description": "Creatures of your choice that can see and hear you make a Wisdom save. On a failure, they have disadvantage on Wisdom (Perception) checks to perceive creatures other than you for the duration. The effect ends for a creature if it can’t hear you or is attacked.",
                "classes": ["Bard"]
            },
            {
                "name": "Find Steed",
                "school": "Conjuration",
                "castingTime": "10 Minutes",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Summon a spirit that assumes the form of a warhorse, pony, camel, elk, or mastiff (DM may allow others). It is intelligent, acts independently but obeys you, and serves as a mount. You can communicate telepathically within 1 mile. Casting a spell with range Self can also target the steed if appropriate. You can dismiss or resummon it.",
                "classes": ["Paladin"]
            },
            {
                "name": "Find Traps",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Sense the presence of any trap within line of sight and range. You learn the general nature of the danger posed, but not the exact location or method of triggering.",
                "classes": ["Bard", "Ranger", "Wizard"]
            },
            {
                "name": "Flame Blade",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "A fiery scimitar appears in your hand. As an action, make a melee spell attack for 3d6 fire damage on a hit. The blade sheds bright light 10 ft and dim light 10 ft. Damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Druid"]
            },
            {
                "name": "Flaming Sphere",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a 5-foot-diameter sphere of fire in an unoccupied space. As a bonus action, you can move it up to 30 ft. A creature that ends its turn within 5 ft of the sphere or that you ram with it must make a Dexterity save, taking 2d6 fire damage on a failure, or half on success. Damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Gentle Repose",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "10 days",
                "description": "Touch a corpse or remains. They can’t decay or become undead for the duration, and the time limit on raising the target from the dead is extended by the time under this spell.",
                "classes": ["Cleric"]
            },
            {
                "name": "Gust of Wind",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (60-foot line)",
                "duration": "Concentration, up to 1 minute",
                "description": "A strong wind (60 ft long, 10 ft wide) blasts from you. Each creature that starts its turn in the line must succeed on a Strength save or be pushed 15 ft away. Movement against the wind is difficult terrain. It disperses gas, extinguishes small flames, and you can change its direction as a bonus action.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Healing Spirit",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Summon a nature spirit in a 5-foot space. The first time on a turn a creature you can see moves into the spirit’s space or starts its turn there, it regains 1d6 HP (often limited uses by table/errata). As a bonus action, you can move the spirit up to 30 ft. Healing increases by 1d6 per slot level above 2nd.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Heat Metal",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose a manufactured metal object. A creature in contact with it takes 2d8 fire damage (no save). If holding/wearing it, the creature must succeed on a CON save or drop it if it can; otherwise it has disadvantage on attack rolls and ability checks until the start of your next turn. As a bonus action on later turns, you can repeat the damage. Damage increases by 1d8 per slot level above 2nd.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Hold Person",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose a humanoid. It must succeed on a Wisdom save or become paralyzed. The target can repeat the save at the end of each of its turns. Target +1 humanoid per slot level above 2nd.",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Invisibility",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A creature you touch becomes invisible until the spell ends. The effect ends early if the target attacks or casts a spell. Target +1 creature per slot level above 2nd.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Knock",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Choose an object (door, chest, lock) you can see. A stuck, barred, or locked target becomes unlocked, unbarred, or unsealed. If it’s locked by Arcane Lock, that spell is suppressed for 10 minutes. A loud knock is audible from up to 300 ft.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Lesser Restoration",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "Touch a creature to end one disease or one condition: blinded, deafened, paralyzed, or poisoned.",
                "classes": ["Bard", "Cleric", "Druid", "Paladin"]
            },
            {
                "name": "Levitate",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "One creature or object (up to 500 lb) rises vertically up to 20 ft and remains suspended. You can change its altitude as an action. An unwilling creature makes a CON save. The target can move by pulling/pushing along surfaces or with outside force.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Locate Animals or Plants",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "Describe or name a specific kind of beast or plant. You learn the direction and distance to the closest one within 5 miles, if any.",
                "classes": ["Bard", "Druid", "Ranger"]
            },
            {
                "name": "Locate Object",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Name an object familiar to you. You sense the direction to its location within 1,000 ft if the object is not behind lead. You can locate the nearest of a kind if you have seen such an object up close (within 30 days).",
                "classes": ["Bard", "Cleric", "Druid", "Wizard"]
            },
            {
                "name": "Magic Mouth",
                "school": "Illusion",
                "castingTime": "1 Minute",
                "range": "30 feet",
                "duration": "Until dispelled",
                "description": "Imprint a verbal message on an object that plays when a trigger you describe occurs (audible to 10 ft). The trigger can be as detailed as you like and can include visual, audible, or other conditions. The message can be up to 25 words and repeats for up to 10 minutes. (Material: jade dust 10 gp, consumed.)",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Magic Weapon",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A nonmagical weapon becomes a magic weapon with +1 to attack and damage rolls. At 4th-level slot, +2; at 6th-level slot, +3.",
                "classes": ["Artificer", "Paladin", "Ranger"]
            },
            {
                "name": "Maximillian's Earthen Grasp",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A Medium hand of earth rises in a 5-foot space and reaches for one creature you can see. The target makes a Strength save or takes 2d6 bludgeoning damage and is restrained. As an action on later turns, you can crush, dealing 2d6 bludgeoning to the restrained target. It can use its action to make a Strength check vs your DC to escape. Damage increases by 2d6 per slot level above 2nd.",
                "classes": ["Wizard"]
            },
            {
                "name": "Melf's Acid Arrow",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Instantaneous",
                "description": "Make a ranged spell attack. On a hit, the target takes 4d4 acid damage immediately and 2d4 at the end of its next turn. On a miss, it takes 2d4 acid damage immediately. Both damage instances increase by 1d4 per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Mirror Image",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 minute",
                "description": "Create three illusory duplicates that move with you. Each time you are targeted by an attack, roll to see if it hits a duplicate instead. Duplicates have AC based on your DEX modifier and are destroyed when hit. No concentration required.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Misty Step",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "You teleport up to 30 feet to an unoccupied space you can see, wreathed in silvery mist.",
                "classes": ["Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Moonbeam",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A 5-foot-radius, 40-foot-high cylinder of pale light appears. When a creature enters the area for the first time on a turn or starts its turn there, it makes a CON save, taking 2d10 radiant damage on a failure, or half on success. Shapechangers make the save with disadvantage and revert on a failed save. You can move the beam 60 ft as an action. Damage increases by 1d10 per slot level above 2nd.",
                "classes": ["Druid"]
            },
            {
                "name": "Nystul's Magic Aura",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "24 hours",
                "description": "Mask a creature/object’s aura or type. You can make a magic item appear nonmagical (or vice versa), or a creature appear as another type (celestial, fiend, etc.) to divinations like detect magic or detect evil and good. You decide specifics each casting.",
                "classes": ["Wizard"]
            },
            {
                "name": "Pass Without Trace",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 hour",
                "description": "A veil of shadows masks you and your companions within 30 ft. Each chosen creature gets +10 to Dexterity (Stealth) checks and leaves no tracks, and can’t be tracked except by magic.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Phantasmal Force",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A creature makes an Intelligence save. On a failure, you create a phantasm in a 10-foot cube only it perceives. The phantasm can deal 1d6 psychic damage each round if it could logically harm the creature. The target can use an action to examine the phantasm with an Investigation check vs your DC to end it.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Prayer of Healing",
                "school": "Evocation",
                "castingTime": "10 Minutes",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Up to six creatures of your choice regain 2d8 + your spellcasting ability modifier hit points. No effect on constructs or undead. Healing increases by 1d8 per slot level above 2nd.",
                "classes": ["Cleric"]
            },
            {
                "name": "Protection from Poison",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Touch a creature. You neutralize one poison affecting it, and for the duration it has advantage on saves against being poisoned and resistance to poison damage.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Pyrotechnics",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Choose a nonmagical flame in a 5-foot cube. Fireworks: creatures within 10 ft that can see must make a CON save or be blinded until the end of your next turn. Smoke: create a 20-foot-radius sphere of smoke that heavily obscures the area for 1 minute (wind may disperse).",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Ray of Enfeeblement",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Make a ranged spell attack; on a hit, a creature deals only half damage with weapon attacks that use Strength. At the end of each of its turns, it can make a CON save to end the effect.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Rope Trick",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Touch a rope (up to 60 ft); it rises and hangs. An invisible entrance at the top leads to an extradimensional space large enough for up to eight Medium creatures. The rope can be pulled into the space. Attacks and spells can’t cross the entrance.",
                "classes": ["Wizard"]
            },
            {
                "name": "Scorching Ray",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Create three rays of fire and make a ranged spell attack for each. On a hit, a ray deals 2d6 fire damage. You can direct the rays at one or multiple targets. Rays +1 per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "See Invisibility",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 hour",
                "description": "For the duration, you see invisible creatures and objects as if visible, and you can see into the Ethereal Plane within your sight range.",
                "classes": ["Bard", "Cleric", "Sorcerer", "Wizard"]
            },
            {
                "name": "Shadow Blade",
                "school": "Illusion",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a blade of shadow in your hand (finesse, light, thrown 20/60). On a hit, it deals 2d8 psychic damage; you have advantage on attacks in dim light or darkness. The blade counts as a simple melee weapon with which you’re proficient. Damage becomes 3d8 at 3rd–4th slot, 4d8 at 5th–6th, and 5d8 at 7th+.",
                "classes": ["Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Shatter",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A 10-foot-radius sphere erupts with thunder. Creatures make a CON save; on a failure, take 3d8 thunder damage, or half on success. Creatures made of inorganic material have disadvantage on the save. Unsecured objects in the area take damage. Damage increases by 1d8 per slot level above 2nd.",
                "classes": ["Bard", "Cleric", "Sorcerer", "Wizard"]
            },
            {
                "name": "Silence",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create a 20-foot-radius sphere of magical silence. No sound can be created within or pass through the area. Creatures inside are deafened, and casting spells with verbal components is impossible there.",
                "classes": ["Bard", "Cleric"]
            },
            {
                "name": "Spider Climb",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A willing creature gains a climb speed equal to its walking speed and can move up, down, and across vertical surfaces and ceilings, leaving its hands free.",
                "classes": ["Bard", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Spike Growth",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A 20-foot-radius area becomes camouflaged difficult terrain of spikes. A creature moving within the area takes 2d4 piercing damage for every 5 feet traveled.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Spiritual Weapon",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "60 feet",
                "duration": "1 minute",
                "description": "Create a floating spectral weapon. When you cast, make a melee spell attack; on a hit, deal 1d8 + your spellcasting ability modifier force damage. As a bonus action on later turns, you can move the weapon up to 20 ft and repeat the attack. Damage increases by 1d8 when cast using a slot of 3rd level or higher (add 1d8 to the hit).",
                "classes": ["Cleric"]
            },
            {
                "name": "Suggestion",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 8 hours",
                "description": "Influence a creature that can hear and understand you to follow a reasonable-sounding course of action. It makes a Wisdom save; on a failure, it pursues the suggestion for the duration or until completed. The effect ends if you or your allies harm it.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Summon Beast",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Call forth a bestial spirit (air/land/water form) in an unoccupied space. Acts on your initiative, obeys your commands, and uses the spell’s level to scale its AC, HP, attack bonus, and damage. You control its actions (verbal command required).",
                "classes": ["Druid"]
            },
            {
                "name": "Tasha's Mind Whip",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "1 round",
                "description": "One creature makes an INT save. On a failure, it takes 3d6 psychic damage, can’t take reactions, and on its next turn it can choose only one of: move, action, or bonus action. Damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Vortex Warp",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Instantaneous",
                "description": "Choose a creature you can see. It must succeed on a CON save or is teleported to an unoccupied space you can see within range. A willing creature can choose to fail. Target +1 creature per slot level above 2nd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Warding Bond",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Create a link with a willing creature while you remain within 60 ft. It gains +1 AC, +1 to saves, and resistance to all damage, but each time it takes damage, you take the same amount. Ends if you or the target drop to 0 HP, if you end it, or if you move farther than 60 ft. (Material: two platinum rings worth 50 gp each, which you and the target must wear.)",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Warding Wind",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "A strong wind (10-ft radius) surrounds you: it deafens creatures in the area, extinguishes unprotected flames, hedges out gas/vapor, makes the area difficult terrain for creatures other than you, and imposes disadvantage on ranged weapon attacks in/through it. Perception checks relying on hearing are made with disadvantage.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Warp Sense",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Heighten your senses to magical distortions. For the duration, you have advantage on Arcana checks to identify teleportation/planar effects and can sense the presence and approximate direction of active teleportation magic or planar rifts within 60 ft (not behind lead or total cover at your table’s ruling).",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Web",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Fill a 20-foot cube with sticky webs anchored to solid ground or walls. Each creature that starts its turn in the webs or enters them for the first time on a turn must make a DEX save or become restrained. A restrained creature can use its action to make a STR check vs your DC to escape. The webs are difficult terrain and are flammable (a 5-foot cube burns in 1 round, dealing 2d4 fire to restrained creatures).",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Wither and Bloom",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Choose a 10-foot-radius sphere. Each creature of your choice in the area makes a CON save, taking 2d6 necrotic damage on a failure, or half on success. One creature of your choice in the area can immediately spend and roll one of its Hit Dice, regaining HP equal to the roll + your spellcasting ability modifier. Damage increases by 1d6 per slot level above 2nd.",
                "classes": ["Druid"]
            },
            {
                "name": "Zone of Truth",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "10 minutes",
                "description": "Create a 15-foot-radius sphere. Creatures that enter the area for the first time on a turn or start their turn there must make a CHA save or be unable to speak a deliberate lie while in the zone. You know whether each creature succeeds or fails. They can avoid answering but can’t knowingly lie.",
                "classes": ["Cleric", "Paladin"]
            }
        ]
    },
    {
        "lvl": 3,
        "spells": [
            {
                "name": "Animate Dead",
                "school": "Necromancy",
                "castingTime": "1 Minute",
                "range": "10 feet",
                "duration": "Instantaneous",
                "description": "Choose a pile of bones or a corpse in range. You create a skeleton (from bones) or zombie (from a corpse) under your control. On each of your turns, you can use a bonus action to mentally command any creature you animated with this spell if it is within 60 ft of you (issuing one command that they follow until complete). Without commands, it defends itself and acts to preserve itself. The creature remains under your control for 24 hours; to maintain control for another 24 hours, you must cast this spell again on the creature before the current 24 hours end. Casting at higher levels: create or reassert control over two additional undead per slot level above 3rd.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Aura of Vitality",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "Concentration, up to 1 minute",
                "description": "Healing energy radiates from you in a 30-ft radius. Until the spell ends, you can use a bonus action on each of your turns to cause one creature in the aura (including you) to regain 2d6 hit points.",
                "classes": ["Paladin"]
            },
            {
                "name": "Beacon of Hope",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose up to three creatures within range. For the duration, each chosen creature has advantage on Wisdom saving throws and death saving throws, and it regains the maximum number of hit points possible from any healing.",
                "classes": ["Cleric"]
            },
            {
                "name": "Bestow Curse",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "Make a melee spell attack against a creature you touch. On a hit, the target makes a Wisdom save or is cursed for the duration. Choose an effect: (1) Disadvantage on checks and saves made with one ability you choose; (2) While you are within 60 ft, the target has disadvantage on attack rolls against you; (3) The target must make a Wisdom save at the start of each of its turns; if it fails, it wastes its action that turn doing nothing; (4) Your attacks and spells deal an extra 1d8 necrotic damage to the target. A remove curse ends this effect. Casting at higher levels: At 4th level, duration becomes Concentration, up to 10 minutes; at 5th level, Concentration, up to 8 hours; at 7th level or higher, duration is 24 hours and no concentration required.",
                "classes": ["Cleric", "Warlock", "Wizard"]
            },
            {
                "name": "Blinding Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit a creature with a melee weapon attack before the spell ends, the attack deals an extra 3d8 radiant damage. The target must succeed on a Constitution saving throw or be blinded until the spell ends. A blinded target can repeat the Constitution save at the end of each of its turns, ending the blindness on a success.",
                "classes": ["Paladin"]
            },
            {
                "name": "Blink",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "1 minute",
                "description": "At the end of each of your turns, roll a d20. On an 11 or higher, you vanish from your current plane and appear on the Ethereal Plane. While there, you can see and hear the plane you originated from but everything there is in shades of gray; you can’t affect or be affected by anything on that plane. At the start of your next turn, you return to an unoccupied space of your choice within 10 ft of the space you vanished from. If no space is available, you return to the nearest unoccupied space.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Call Lightning",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A storm cloud appears in the shape of a cylinder 10 ft tall with a 60-ft radius centered on a point you can see 100 ft directly above you. Each time you cast the spell and as an action on later turns, you call down a bolt of lightning that strikes a point you can see within range; each creature within 5 ft of that point must make a Dexterity save, taking 3d10 lightning damage on a failure, or half as much on a success. If you are outdoors in stormy conditions, the spell’s damage increases by 1d10. Casting at higher levels: damage increases by 1d10 for each slot level above 3rd.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Catnap",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "10 minutes",
                "description": "Up to three willing creatures of your choice that you can see within range fall unconscious for the spell’s duration. The spell ends for a creature early if it takes damage or if someone uses an action to shake or slap it awake. If the target remains unconscious for the full duration, it gains the benefits of a short rest, and it can’t be affected by this spell again until it finishes a long rest.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Clairvoyance",
                "school": "Divination",
                "castingTime": "10 Minutes",
                "range": "1 mile",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create an invisible sensor within range in a location you are familiar with or an obvious location unfamiliar to you (such as behind a door or around a corner). The sensor remains for the duration and can’t be attacked. You choose seeing or hearing when you cast; you can switch (action) during the spell. Creatures that can see invisible objects see the sensor as a luminous orb the size of your fist.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Conjure Animals",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Summon fey spirits that take beast forms and appear in unoccupied spaces you can see within range. Choose one of the following options: one beast of challenge rating 2 or lower; two beasts of CR 1 or lower; four beasts of CR 1/2 or lower; or eight beasts of CR 1/4 or lower. The DM chooses the specific beasts. The summoned creatures are friendly to you and your companions and obey your verbal commands (no action required). Roll initiative for the summoned creatures as a group; they act on their own turns. They vanish when reduced to 0 HP or when the spell ends. Casting at higher levels: summon more or higher-CR beasts as per the spell’s upcasting rules.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Conjure Barrage",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self (60-foot cone)",
                "duration": "Instantaneous",
                "description": "You throw a nonmagical weapon or fire a piece of nonmagical ammunition into the air to create a 60-ft cone of identical weapons that then disappear. Each creature in the area makes a Dexterity save, taking 3d8 damage on a failed save, or half as much on a success. The damage type is the same as the weapon or ammunition used.",
                "classes": ["Ranger"]
            },
            {
                "name": "Counterspell",
                "school": "Abjuration",
                "castingTime": "1 Reaction",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "You attempt to interrupt a creature in the process of casting a spell within 60 ft that you can see. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability (DC 10 + the spell’s level). On a success, the spell fails. Casting at higher levels: If you cast this with a slot of 4th level or higher, you automatically interrupt a spell if its level is less than or equal to the level of the slot you used.",
                "classes": ["Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Create Food and Water",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Create 45 pounds of food and 30 gallons of water on the ground or in containers within range, enough to sustain up to fifteen humanoids or five steeds for 24 hours. The food is bland but nourishing and spoils if uneaten after 24 hours; the water is clean and doesn’t go bad.",
                "classes": ["Cleric"]
            },
            {
                "name": "Crusader's Mantle",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "A holy aura radiates from you in a 30-ft radius. Until the spell ends, nonhostile creatures in the aura (including you) deal an extra 1d4 radiant damage when they hit with a weapon attack.",
                "classes": ["Paladin"]
            },
            {
                "name": "Daylight",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "1 hour",
                "description": "A 60-ft-radius sphere of bright light appears centered on a point you choose within range; it sheds bright light and dim light for an additional 60 ft. If the point is on an object you hold or aren’t wearing/carrying, the light moves with it. Covering the source completely blocks the light. This is not sunlight unless your table rules say otherwise. Casting with a 3rd-level slot on the same object as continual flame dispels that spell.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Dispel Magic",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Choose one creature, object, or magical effect within range. Any spell of 3rd level or lower on the target ends. For a spell of 4th level or higher on the target, make an ability check using your spellcasting ability (DC 10 + the spell’s level). On a success, the spell ends. Casting at higher levels: end all spells on the target of a level less than or equal to the slot level used without a check.",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Elemental Weapon",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A nonmagical weapon you touch becomes a magic weapon. Choose acid, cold, fire, lightning, or thunder. The weapon gains a +1 bonus to attack rolls and deals an extra 1d4 damage of the chosen type on a hit. Casting at higher levels: 5th-level slot—+2 bonus and +1d4 damage; 7th-level slot—+3 bonus and +1d4 damage.",
                "classes": ["Paladin"]
            },
            {
                "name": "Enemies Abound",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose one creature you can see within range. It must succeed on an Intelligence saving throw or perceive all creatures it can see as enemies until the spell ends. Each time the target chooses a creature as a target, it must choose the target at random from among the creatures it can see within range of the attack, spell, or other ability it’s using. The target can make a Wisdom (Insight) check against your spell save DC as an action, ending the effect on itself on a success.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Erupting Earth",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Choose a point you can see. A fountain of churned earth and stone erupts in a 20-ft cube centered on that point. Each creature in the area must make a Dexterity save, taking 3d12 bludgeoning damage on a failed save, or half as much on a success. The ground in the area becomes difficult terrain until cleared. Casting at higher levels: damage increases by 1d12 per slot level above 3rd.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Fear",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self (30-foot cone)",
                "duration": "Concentration, up to 1 minute",
                "description": "Project a phantasmal image of a creature’s worst fears. Each creature in a 30-ft cone must succeed on a Wisdom saving throw or drop whatever it is holding and become frightened for the duration. While frightened by this spell, a target must take the Dash action and move away from you by the safest available route on each of its turns, unless there is nowhere to move. The target can repeat the Wisdom save at the end of each of its turns, ending the effect on itself on a success.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Feign Death",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "Touch a willing creature. The target appears dead to all outward inspection and to spells used to determine the target’s status. The target is blinded and incapacitated, and its speed is 0. It has resistance to all damage except psychic, and it is immune to poison, being poisoned, and disease for the duration. The spell can be ended early with an action.",
                "classes": ["Bard", "Cleric"]
            },
            {
                "name": "Fireball",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "A bright streak flashes to a point you choose and blossoms with a low roar into a 20-ft-radius sphere. Each creature in the area makes a Dexterity save, taking 8d6 fire damage on a failure, or half as much on a success. The fire ignites flammable objects that aren’t being worn or carried. Casting at higher levels: damage increases by 1d6 per slot level above 3rd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Fly",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 10 minutes",
                "description": "A willing creature you touch gains a flying speed of 60 ft for the duration. When the spell ends, the target falls if it is still aloft, unless it can stop the fall. Casting at higher levels: you can target one additional creature for each slot level above 3rd.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Gaseous Form",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A willing creature you touch, along with its equipment, becomes a misty cloud. The target has a flying speed of 10 ft, can pass through small holes or narrow openings, and has advantage on Strength, Dexterity, and Constitution saving throws. It has resistance to nonmagical damage, and it can’t fall and remains hovering in the air even when stunned or otherwise incapacitated. It can’t attack or cast spells, and it can’t manipulate objects or carry items other than what it wears or carries.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Glyph of Warding",
                "school": "Abjuration",
                "castingTime": "1 Hour",
                "range": "Touch",
                "duration": "Until dispelled or triggered",
                "description": "Inscribe a glyph on a surface or within an object you can close to conceal the glyph. The glyph is triggered by conditions you set. Choose Explosive Runes or Spell Glyph. Explosive Runes: when triggered, each creature in a 20-ft radius makes a Dexterity save, taking 5d8 acid, cold, fire, lightning, or thunder damage (your choice) on a failed save, or half on a success. Spell Glyph: you store a prepared spell of 3rd level or lower in the glyph; when triggered, the stored spell is cast as if you had cast it (no components). Casting at higher levels: the stored spell can be of a level equal to the slot you expended; explosive runes damage increases by 1d8 per slot level above 3rd. (Material: incense and powdered diamond worth at least 200 gp, consumed.)",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Haste",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose a willing creature you can see within range. Until the spell ends, the target’s speed is doubled, it gains a +2 bonus to AC, has advantage on Dexterity saving throws, and gains an additional action on each of its turns. That action can be used only to take the Attack (one weapon attack only), Dash, Disengage, Hide, or Use an Object action. When the spell ends, the target can’t move or take actions until after its next turn (as a wave of lethargy sweeps over it).",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Hypnotic Pattern",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a twisting pattern of colors in a 30-ft cube within range. Each creature in the area who sees the pattern must make a Wisdom save. On a failure, the creature becomes charmed for the duration. While charmed by this spell, the creature is incapacitated and has a speed of 0. The effect ends for a creature if it takes damage or if someone else uses an action to shake it out of its stupor.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Leomund's Tiny Hut",
                "school": "Evocation",
                "castingTime": "1 Minute",
                "range": "Self (10-foot radius hemisphere)",
                "duration": "8 hours",
                "description": "A 10-ft-radius immobile dome of force springs into existence around and above you and remains stationary for the duration. Nine Medium or smaller creatures of your choice can fit inside; the spell ends if you leave. The atmosphere inside is comfortable and dry, regardless of outside weather. Creatures and objects within the dome when you cast the spell can move through it freely; all others and all spells and other magical effects are blocked. The dome is opaque or transparent from the outside as you choose, but it is always transparent from the inside.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Life Transference",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "You take 4d8 necrotic damage, and one creature you can see within range regains a number of hit points equal to twice the necrotic damage you take. Casting at higher levels: both the necrotic damage to you and the healing to the target increase by 1d8 and 2d8 respectively for each slot level above 3rd.",
                "classes": ["Cleric"]
            },
            {
                "name": "Lightning Bolt",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (100-foot line)",
                "duration": "Instantaneous",
                "description": "A line of lightning 100 ft long and 5 ft wide blasts from you in a direction you choose. Each creature in the line makes a Dexterity save, taking 8d6 lightning damage on a failure, or half as much on a success. The lightning ignites flammable objects in the area that aren’t being worn or carried. Casting at higher levels: damage increases by 1d6 per slot level above 3rd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Magic Circle",
                "school": "Abjuration",
                "castingTime": "1 Minute",
                "range": "10 feet",
                "duration": "1 hour",
                "description": "Create a 10-ft-radius, 20-ft-tall cylinder of magical energy centered on a point on the ground you can see within range. Choose one or more of the following types: celestials, elementals, fey, fiends, or undead. The circle affects the chosen types as follows: creatures of the chosen type can’t willingly enter the cylinder; creatures of the chosen type have disadvantage on attack rolls against targets within the cylinder; and targets within the cylinder can’t be charmed, frightened, or possessed by creatures of the chosen type. You may choose to invert the circle to trap a creature of the chosen type within. Casting at higher levels: duration increases by 1 hour per slot level above 3rd.",
                "classes": ["Cleric", "Paladin", "Wizard"]
            },
            {
                "name": "Major Image",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create an image no larger than a 20-ft cube that appears at a spot you can see. It includes sound, smell, and temperature appropriate to the thing depicted. Physical interaction reveals it to be an illusion because things can pass through it. With your action, you can move the image and change its appearance. Casting at higher levels: with a 6th-level slot the spell lasts until dispelled without concentration.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Mass Healing Word",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A number of creatures of your choice (up to six) that you can see within range each regain hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs. Casting at higher levels: healing increases by 1d4 per slot level above 3rd.",
                "classes": ["Cleric"]
            },
            {
                "name": "Meld into Stone",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "8 hours",
                "description": "You step into a stone object or surface large enough to fully contain your body, merging with it for the duration. While merged, you can’t see outside and any Wisdom (Perception) checks to hear are made with disadvantage. You are aware of time’s passage and can use your movement to leave the stone where you entered (expelling you into the nearest unoccupied space if the stone is moved). You take 50 force damage if the stone you’re in is destroyed, and the spell ends.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Melf's Minute Meteors",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (120 feet)",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create six tiny meteors that float in your space. Until the spell ends, you can use a bonus action on each of your turns to expend up to two meteors, sending each to a point you can see within 120 ft. Once a meteor reaches its destination or impacts a solid surface, it explodes. Each creature within 5 ft of the point must make a Dexterity save, taking 2d6 fire damage on a failed save, or half on a success. Casting at higher levels: you create two additional meteors for each slot level above 3rd.",
                "classes": ["Wizard"]
            },
            {
                "name": "Nondetection",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "8 hours",
                "description": "For the duration, the target (a willing creature, a place, or an object no larger than 10 ft in any dimension) is hidden from divination magic. The target can’t be targeted by any divination magic or perceived through magical scrying sensors. (Material: a pinch of diamond dust worth 25 gp, consumed.)",
                "classes": ["Bard", "Cleric", "Druid", "Ranger", "Wizard"]
            },
            {
                "name": "Phantom Steed",
                "school": "Illusion",
                "castingTime": "1 Minute",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "Create a Large, quasi-real, horselike creature that appears in an unoccupied space. It has AC 10 + your Dex mod, 1 HP, and a speed of 100 ft; it can travel over land and over water (but not through the air). It can carry you and your gear without slowing. If it takes any damage, the steed disappears.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Plant Growth",
                "school": "Transmutation",
                "castingTime": "1 Action or 8 Hours",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "Action: choose a point; all normal plants in a 100-ft radius centered on that point become thick and overgrown. A creature moving through the area must spend 4 feet of movement for every 1 foot it moves. The plants turn back to normal after the spell ends only if the DM rules so. 8 hours: enrich the land; all plants in a half-mile radius centered on a point within range yield twice the normal amount of food when harvested for 1 year.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Protection from Energy",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A willing creature you touch has resistance to one damage type you choose: acid, cold, fire, lightning, or thunder, for the duration.",
                "classes": ["Cleric", "Druid", "Paladin"]
            },
            {
                "name": "Remove Curse",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "At your touch, all curses affecting one creature or object end. If the object is a cursed magic item, its curse remains, but the spell breaks the owner’s attunement to the object so it can be removed or discarded.",
                "classes": ["Bard", "Cleric", "Paladin", "Warlock", "Wizard"]
            },
            {
                "name": "Revivify",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You touch a creature that has died within the last minute. That creature returns to life with 1 hit point. This spell can’t return a creature to life that died of old age, nor can it restore missing body parts. (Material: diamonds worth 300 gp, consumed.)",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Sending",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Unlimited",
                "duration": "1 round",
                "description": "You send a short message of 25 words or less to a creature with which you are familiar. The creature hears the message in its mind, recognizes you if it knows you, and can reply (25 words) immediately. The spell can reach any plane; if the target is on a different plane than you, there is a 5% chance that the message doesn’t arrive.",
                "classes": ["Cleric", "Sorcerer", "Wizard"]
            },
            {
                "name": "Sleet Storm",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A 20-ft-tall cylinder with a 40-ft radius centered on a point you can see within range is filled with sleet that heavily obscures the area and makes it difficult terrain. Exposed flames are doused. When the area appears and at the start of each of their turns, creatures in it must make a Dexterity save or fall prone. If a creature is concentrating in the area, it must make a Constitution save or lose concentration.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Slow",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose up to six creatures within a 40-ft cube in range. Each target must make a Wisdom save. On a failure, the target’s speed is halved, it takes a −2 penalty to AC and Dexterity saving throws, and it can’t use reactions. On its turn, it can use either an action or a bonus action, not both, and it can’t make more than one melee or ranged attack during its turn, regardless of abilities, spells, or items. If it attempts to cast a spell with a casting time of 1 action, roll a d20; on an 11 or higher, the spell doesn’t take effect until the target’s next turn, and the target must use its action on that turn to complete the spell. A target can make a Wisdom save at the end of each of its turns, ending the effect on itself on a success.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Speak with Dead",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "10 feet",
                "duration": "10 minutes",
                "description": "You grant a semblance of life and intelligence to a corpse you choose within range, allowing it to answer up to five questions you pose. The corpse must still have a mouth and can’t be undead. The spell doesn’t return the creature’s soul—only its knowledge at the time of death. Answers are usually brief, cryptic, or repetitive, and the corpse is under no compulsion to be truthful if it recognized you as an enemy in life.",
                "classes": ["Cleric"]
            },
            {
                "name": "Speak with Plants",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "10 minutes",
                "description": "You imbue plants within 30 ft of you with limited sentience and animation. They can understand your verbal commands and can communicate with you about creatures that have passed, weather, and other recent events (limited by their perception). You can turn difficult terrain caused by plants into ordinary terrain for the duration, or vice versa, and you can cause plants to impede pursuers at your direction.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Spirit Guardians",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self (15-foot radius)",
                "duration": "Concentration, up to 10 minutes",
                "description": "You call forth spirits to protect you. They flit around you to a distance of 15 ft for the duration. When you cast the spell, you can designate any number of creatures to be unaffected. Affected creatures have their speed halved in the area, and when a creature enters the area for the first time on a turn or starts its turn there, it makes a Wisdom save, taking 3d8 radiant damage (if you are good or neutral) or necrotic damage (if you are evil) on a failed save, or half as much on a success. Casting at higher levels: damage increases by 1d8 per slot level above 3rd.",
                "classes": ["Cleric"]
            },
            {
                "name": "Spirit Shroud",
                "school": "Necromancy",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Spirits of the dead or fey/fiends (your choice) flit around you. Until the spell ends, any attack you make deals an extra 1d8 radiant, necrotic, or cold damage (your choice) to a creature you hit within 10 ft of you, and that creature can’t regain hit points until the start of your next turn. In addition, any creature of your choice that you can see within 10 ft of you has its speed reduced by 10 ft while it is in the area. Casting at higher levels: the extra damage increases by 1d8 for each slot level above 3rd.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Stinking Cloud",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Create a 20-ft-radius sphere of yellow, nauseating gas centered on a point you choose. The cloud spreads around corners and its area is heavily obscured. The cloud lingers for the duration, and a moderate wind (10+ mph) disperses it after 4 rounds; a strong wind disperses it after 1 round. When a creature starts its turn in the cloud, it must make a Constitution save. On a failure, the creature spends its action that turn retching and reeling; creatures that don’t need to breathe or are immune to poison automatically succeed.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Summon Fey",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth a fey spirit that manifests in an unoccupied space you can see within range. The creature uses the Fey Spirit stat block (Fuming, Mirthful, or Tricksy), which scales with the spell slot level. The spirit acts immediately after your turn, obeys your verbal commands (no action), and disappears when it drops to 0 HP or when the spell ends. Casting at higher levels: the spirit’s HP, attack bonus, and damage increase as described in the stat block.",
                "classes": ["Druid", "Warlock"]
            },
            {
                "name": "Summon Lesser Demons",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon demons that appear in unoccupied spaces you can see within range. Roll on or choose from options to determine the combined challenge rating of the summoned demons based on the spell slot used. The demons are hostile to all creatures; roll initiative for the demons as a group, and they attack the nearest non-demons to the best of their ability. You can draw a circle of blood to confine them; if they start their turn outside the circle, they try to return. The demons disappear when they drop to 0 HP or when the spell ends. (Material: a vial of blood from a humanoid killed within the past 24 hours.)",
                "classes": ["Warlock", "Wizard"]
            },
            {
                "name": "Summon Shadowspawn",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a shadow spirit that manifests in an unoccupied space within range. The creature uses the Shadow Spirit stat block (Fury, Despair, or Fear form), which scales with the spell slot level. It acts immediately after your turn, obeys your verbal commands, and disappears when reduced to 0 HP or when the spell ends.",
                "classes": ["Warlock"]
            },
            {
                "name": "Summon Undead",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth an undead spirit in an unoccupied space you can see. It takes the form of a Putrid, Skeletal, or Ghostly undead using the Undead Spirit stat block, which scales with the spell slot level. The spirit acts immediately after your turn, obeys your verbal commands, and vanishes when reduced to 0 HP or when the spell ends.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Thunder Step",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Instantaneous",
                "description": "You teleport yourself to an unoccupied space you can see within range. Immediately after you disappear, a thunderous boom sounds, and each creature within 10 ft of the space you left must make a Constitution save, taking 3d10 thunder damage on a failed save, or half as much on a success. You can bring along one willing creature of your size or smaller who is within 5 ft of you, carrying gear up to its capacity; it appears in an unoccupied space of your choice within 5 ft of your destination. The thunder can be heard from up to 300 ft away. Casting at higher levels: damage increases by 1d10 per slot level above 3rd.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Tidal Wave",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "You conjure a wave of water that crashes down in a 30-ft-long, up to 10-ft-wide, and up to 10-ft-tall line. Each creature in the area must make a Dexterity save, taking 4d8 bludgeoning damage on a failed save, or half as much on a success, and is knocked prone on a failed save. The water then spreads out across the ground in all directions, extinguishing unprotected flames in its area and within 30 ft of it, and then vanishes.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Tiny Servant",
                "school": "Transmutation",
                "castingTime": "1 Minute",
                "range": "Touch",
                "duration": "8 hours",
                "description": "Touch one Tiny nonmagical object. It animates, gains AC 15, HP 10, speed 30 ft, Str 4, Dex 18, and can see and hear with passive Perception 13. It obeys your verbal commands and acts on your initiative. As a bonus action, you can mentally command it if it is within 120 ft (issuing one command). If you command it to attack, it makes a melee attack (+5 to hit) for 1d4 + 3 bludgeoning damage. Casting at higher levels: animate one additional object per slot level above 3rd.",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Tongues",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "The touched creature understands any spoken language it hears. Moreover, when the target speaks, any creature that knows at least one language and can hear the target understands what it says.",
                "classes": ["Bard", "Cleric", "Druid"]
            },
            {
                "name": "Vampiric Touch",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The touch of your shadow-wreathed hand can siphon life force. Make a melee spell attack; on a hit, the target takes 3d6 necrotic damage and you regain hit points equal to half the amount of necrotic damage dealt. Until the spell ends, you can make the attack again on each of your turns as an action. Casting at higher levels: damage increases by 1d6 per slot level above 3rd.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Wall of Sand",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A wall of swirling sand rises at a point you choose. The wall is up to 30 ft long, 10 ft high, and 10 ft thick and remains for the duration. The wall blocks line of sight but not movement. A creature that moves through the wall must spend 3 ft of movement for every 1 ft it moves, and it takes disadvantage on Strength and Dexterity checks and suffers disadvantage on ranged weapon attacks until the start of its next turn.",
                "classes": ["Wizard"]
            },
            {
                "name": "Wall of Water",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Create a wall of water on the ground at a point you can see. The wall is up to 30 ft long, 10 ft high, and 1 ft thick, or a ringed wall up to 20 ft in diameter, 20 ft high, and 1 ft thick. The wall’s space is difficult terrain. Ranged weapon attacks that pass through the wall have disadvantage. Fire damage is halved if the spell’s area includes the wall, and spells that deal cold damage that pass through the wall cause the area of the wall they pass through to freeze solid (5-ft section) until the end of your next turn.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Water Breathing",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "24 hours",
                "description": "This spell grants up to ten willing creatures you can see within range the ability to breathe underwater until the spell ends. Affected creatures also retain their normal breathing.",
                "classes": ["Bard", "Cleric", "Druid", "Ranger"]
            },
            {
                "name": "Water Walk",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "Up to ten willing creatures you can see within range gain the ability to move across any liquid surface as if it were harmless solid ground. If a target is submerged in a liquid, the spell carries the target to the surface at a rate of 60 ft per round.",
                "classes": ["Bard", "Cleric", "Druid", "Ranger"]
            },
            {
                "name": "Wind Wall",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A wall of strong wind rises at a point you choose. The wall is up to 50 ft long, 15 ft high, and 1 ft thick. It remains for the duration. Small or smaller flying creatures or objects can’t pass through the wall; loose, lightweight materials in the wall’s area fly upward. Ranged weapon attacks that pass through the wall are made with disadvantage, and flames, gases, and vapors are snuffed out and pushed aside. When the wall appears, each creature in its area must make a Strength save, taking 3d8 bludgeoning damage on a failed save, or half on a success.",
                "classes": ["Druid", "Ranger"]
            }
        ]
    },
    {
        "lvl": 4,
        "spells": [
            {
                "name": "Arcane Eye",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You create an invisible, magical eye within range that hovers for the duration. You can see through the eye (normal vision and darkvision out to 30 ft) and it looks in every direction. As an action, you can move the eye up to 30 ft in any direction. There is no maximum distance from you while on the same plane. The eye can pass through an opening as small as 1 inch in diameter but cannot pass through solid barriers. The eye is a sensor, not a creature; it has AC 10 and 1 HP only if your DM allows it to be interacted with.",
                "classes": ["Wizard"]
            },
            {
                "name": "Aura of Life",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "Concentration, up to 10 minutes",
                "description": "Life-preserving energy radiates from you in a 30-ft radius and moves with you. You and friendly creatures in the aura have resistance to necrotic damage, and their hit point maximum can’t be reduced. In addition, a living creature in the aura with 0 hit points regains 1 hit point at the start of its turn.",
                "classes": ["Cleric"]
            },
            {
                "name": "Aura of Purity",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "Concentration, up to 10 minutes",
                "description": "A purifying aura radiates from you in a 30-ft radius and moves with you. You and friendly creatures in the aura are immune to disease, have resistance to poison damage, and have advantage on saving throws against blinded, charmed, deafened, frightened, paralyzed, poisoned, and stunned.",
                "classes": ["Cleric"]
            },
            {
                "name": "Banishment",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose one creature you can see within range. The target must make a Charisma saving throw. On a failed save, the target is banished. If the target is native to the plane of existence you’re on, you banish it to a harmless demiplane; while there, it is incapacitated. It remains there until the spell ends, then reappears in the space it left or the nearest unoccupied space if that space is occupied. If the target is native to a different plane of existence than the one you’re on, it is banished to its home plane. If the spell ends before 1 minute has passed, the target reappears; otherwise, the banishment is permanent. At Higher Levels: When you cast this spell using a slot of 5th level or higher, you can target one additional creature for each slot level above 4th.",
                "classes": ["Cleric", "Paladin", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Blight",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Necromantic energy washes over a creature you can see within range, draining moisture and vitality. The target must make a Constitution saving throw. It takes 8d8 necrotic damage on a failed save, or half as much damage on a successful one. This spell has no effect on undead or constructs. If you target a plant creature, it makes the saving throw with disadvantage, and the spell deals maximum damage to it. If you target a nonmagical plant that isn’t a creature, such as a tree or shrub, it withers and dies instantly. At Higher Levels: The damage increases by 1d8 for each slot level above 4th.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Charm Monster",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "You attempt to charm a creature you can see within range. It must make a Wisdom saving throw, and it has advantage on the save if you or your companions are fighting it. If it fails, it is charmed by you until the spell ends or until you or your companions do anything harmful to it. The charmed creature regards you as a friendly acquaintance. When the spell ends, the creature knows it was charmed by you. At Higher Levels: You can target one additional creature for each slot level above 4th.",
                "classes": ["Bard", "Druid", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Compulsion",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Creatures of your choice that you can see within range that can hear you must make a Wisdom saving throw. A target automatically succeeds if it can’t be charmed. On a failed save, a target is affected: On each of its turns, the affected target must use as much of its movement as possible to move in a direction you choose (which you can change as a bonus action). The target isn’t compelled into an obviously deadly hazard (such as a fire or pit), but moving due to this spell provokes opportunity attacks. A target can make a Wisdom saving throw at the end of each of its turns, ending the effect on itself on a success.",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Confusion",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "This spell assaults and twists creatures’ minds, spawning delusions and provoking uncontrolled action. Each creature in a 10-ft-radius sphere centered on a point you choose within range must make a Wisdom saving throw. A target automatically succeeds if it can’t be charmed. On a failed save, the target can’t take reactions and must roll a d10 at the start of each of its turns to determine its behavior for that turn (e.g., no movement or actions; moves in a random direction; makes a random melee attack; acts normally). At the end of each of its turns, an affected target can make a Wisdom saving throw, ending the effect on itself on a success.",
                "classes": ["Bard", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Conjure Minor Elementals",
                "school": "Conjuration",
                "castingTime": "1 Minute",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon elemental spirits that take physical forms you choose in unoccupied spaces you can see within range. Choose one option: one elemental of CR 2 or lower, two elementals of CR 1 or lower, four elementals of CR 1/2 or lower, or eight elementals of CR 1/4 or lower. The DM chooses the exact creatures (such as mephits). The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group; they act on their own turns and obey your verbal commands (no action required). They vanish when reduced to 0 HP or when the spell ends. At Higher Levels: You summon more creatures or creatures of higher CR as per the spell’s upcasting rules.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Conjure Woodland Beings",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon fey spirits that take the form of beasts or fey creatures (such as sprites or dryads) in unoccupied spaces you can see within range. Choose one option: one creature of CR 2 or lower, two of CR 1 or lower, four of CR 1/2 or lower, or eight of CR 1/4 or lower. The DM chooses the specific creatures. The summoned creatures are friendly to you and your companions, act on their own initiative, and obey your verbal commands. They disappear when they drop to 0 HP or when the spell ends. At Higher Levels: You summon more creatures or creatures of higher CR as per the spell’s upcasting rules.",
                "classes": ["Druid", "Bard", "Wizard"]
            },
            {
                "name": "Control Water",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You control water in a 100-ft cube you can see within range. Choose one effect (changing it as an action): Flood (raise water by up to 20 ft in the area; if the area includes structures or creatures, they may be carried away), Part Water (create a trench up to 20 ft deep that remains open for the duration), Redirect Flow (change the direction of flowing water within the area), or Whirlpool (in a body of water at least 50 ft square and 25 ft deep, create a 5-ft-radius, 25-ft-deep vortex; each creature that starts its turn in the vortex must make a Strength save or take 2d8 bludgeoning damage and be restrained, with a Strength check on its action to escape).",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Death Ward",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "8 hours",
                "description": "You touch a creature and grant it a magical ward. The first time the target would drop to 0 hit points from damage, it instead drops to 1 hit point and the spell ends. If the effect would kill the target instantly without dealing damage (such as disintegrate), that effect is negated for the target and the spell ends.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Dimension Door",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "500 feet",
                "duration": "Instantaneous",
                "description": "You teleport yourself from your current location to any other spot within range that you can visualize, describe by stating distance and direction, or see. You can bring along one willing creature of your size or smaller who is carrying gear up to its carrying capacity; the creature must be within 5 ft of you. If you would arrive in an occupied space, you and any creature traveling with you each take 4d6 force damage, and the teleportation fails.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Divination",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "Your magic and an offering put you in contact with your deity or its servants. You ask a single question concerning a specific goal, event, or activity to occur within 7 days. The DM offers a truthful reply, which might be a short phrase, a cryptic rhyme, or an omen. Casting this spell multiple times before finishing a long rest imposes a cumulative 25% chance for each casting after the first that you receive a random reading (the DM rolls this chance in secret). (Material: incense and an appropriate offering worth at least 25 gp, consumed.)",
                "classes": ["Cleric"]
            },
            {
                "name": "Dominate Beast",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You attempt to beguile a beast that you can see within range. It must succeed on a Wisdom saving throw or be charmed by you for the duration. If you or creatures that are friendly to you are fighting it, it has advantage on the save. While the creature is charmed, you have a telepathic link if you and it are on the same plane. You can issue simple commands (no action) which it tries to follow. As an action, you can take total and precise control of the target until the end of your next turn. Each time the target takes damage, it makes a new Wisdom saving throw against the spell; on a success, the spell ends. At Higher Levels: The duration becomes 10 minutes (5th-level slot), 1 hour (6th-level slot), or 8 hours (7th-level slot).",
                "classes": ["Druid", "Ranger", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Elemental Bane",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose one creature you can see and one of the following damage types: acid, cold, fire, lightning, or thunder. The target must succeed on a Constitution saving throw or be affected. The target loses any resistance to the chosen damage type for the duration. In addition, the first time on each turn the target takes damage of the chosen type, it takes an extra 2d6 damage of that type. At Higher Levels: You can target one additional creature for each slot level above 4th; targeted creatures must be within 30 ft of each other when you cast the spell.",
                "classes": ["Cleric", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Evard's Black Tentacles",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Squirming ebony tentacles fill a 20-ft square on the ground that you can see within range. The area becomes difficult terrain. When a creature enters the area for the first time on a turn or starts its turn there, it must make a Dexterity saving throw. On a failed save, the creature takes 3d6 bludgeoning damage and is restrained by the tentacles. A creature that starts its turn restrained takes 3d6 bludgeoning damage and can use its action to make a Strength or Dexterity check (its choice) against your spell save DC, ending the effect on a success.",
                "classes": ["Wizard"]
            },
            {
                "name": "Fabricate",
                "school": "Transmutation",
                "castingTime": "10 Minutes",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "You convert raw materials into a product of the same material. For example, you can fabricate a wooden bridge from a clump of trees, a rope from hemp, or cloth from flax. You can fabricate a Large or smaller object (10-ft cube), or multiple smaller objects. You must have the raw materials on hand. If working with stone, crystal, or metal, you can fabricate only objects of Medium size or smaller. You can’t fabricate magic items, complex mechanisms, or objects that ordinarily require a high degree of craftsmanship unless you have the appropriate tool proficiency (DM’s discretion).",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Find Greater Steed",
                "school": "Conjuration",
                "castingTime": "10 Minutes",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "You summon a spirit that takes the form of a powerful, intelligent mount (such as a griffon, pegasus, dire wolf, rhinoceros, or saber-toothed tiger), with the spirit’s creature type being celestial, fey, or fiend (your choice). The steed is friendly to you, has its normal statistics, and forms a telepathic bond with you while within 1 mile. While mounted on it, you can make any spell you cast that targets only you also target the steed. You can dismiss it into a pocket dimension (no action) and resummon it. If the steed drops to 0 HP, it disappears, leaving no corpse; resummoning restores it to full HP. Only one such steed can be bound to you at a time.",
                "classes": ["Paladin"]
            },
            {
                "name": "Fire Shield",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "10 minutes",
                "description": "Thin, shimmering flames wreathe your body. Choose warm shield (chill resistance) or chill shield (fire resistance) when you cast the spell. The chosen shield grants resistance to the opposite damage type (warm → cold resistance; chill → fire resistance). Also, when a creature within 5 ft of you hits you with a melee attack, the shield erupts and the attacker takes 2d8 damage of the shield’s type. The flames shed bright light in a 10-ft radius and dim light for an additional 10 ft. The spell requires no concentration.",
                "classes": ["Wizard"]
            },
            {
                "name": "Freedom of Movement",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "You touch a willing creature. For the duration, the target’s movement and attacks are unaffected by difficult terrain, and spells and other magical effects can neither reduce the target’s speed nor cause the target to be paralyzed or restrained. The target can also spend 5 ft of movement to automatically escape from nonmagical restraints (such as manacles or a creature that has it grappled). Finally, being underwater imposes no penalties on the target’s movement or attacks.",
                "classes": ["Bard", "Cleric", "Druid", "Paladin"]
            },
            {
                "name": "Gate Seal",
                "school": "Abjuration",
                "castingTime": "1 Minute",
                "range": "60 feet",
                "duration": "24 hours",
                "description": "You inscribe a sigil of interdiction on a portal, teleportation circle, or planar aperture you can see within range. Until the spell ends, attempts to use or open the sealed conduit via teleportation, planar travel, or similar effects must succeed on a Charisma saving throw against your spell save DC; on a failure, the effect fizzles and is wasted. The seal can be suppressed for a creature that speaks a password you set when you cast the spell. Dispel magic (4th level or higher) ends the seal. At Higher Levels: The duration increases by 24 hours for each slot level above 4th.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Giant Insect",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You transform up to ten centipedes, three spiders, five wasps, or one scorpion that you can see within range into their giant counterparts for the duration. Each creature’s statistics become those of its giant version. The transformed creatures are friendly to you and your companions and obey your verbal commands (no action required). If your concentration ends, they revert to normal size.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Grasping Vine",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You conjure a vine that sprouts from a point you choose within range and is anchored there. As a bonus action on each of your turns, you can cause the vine to lash out at a creature you can see within 30 ft of it that must succeed on a Dexterity saving throw or be pulled up to 20 ft directly toward the vine.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Greater Invisibility",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "You or a creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target’s person. The target remains invisible even while attacking or casting spells.",
                "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"]
            },
            {
                "name": "Guardian of Faith",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "8 hours",
                "description": "A Large spectral guardian appears and hovers for the duration in an unoccupied space of your choice that you can see within range. It occupies that space and is indistinct except for a gleaming sword and shield emblazoned with your deity’s symbol. The guardian can’t be attacked or moved. When a hostile creature moves to a space within 10 ft of the guardian for the first time on a turn, the guardian forces it to make a Dexterity saving throw. The creature takes 20 radiant damage on a failed save, or half as much on a success. The guardian disappears after it has dealt a total of 60 damage.",
                "classes": ["Cleric"]
            },
            {
                "name": "Guardian of Nature",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "You undergo a primal transformation. Choose one: Great Tree—your skin takes on a barklike appearance, you gain 10 temporary hit points, you have advantage on Constitution saving throws, and you make Dexterity- and Wisdom-based attack rolls with advantage. Primal Beast—fur covers your body, your walking speed increases by 10 ft, you gain darkvision out to 60 ft, you have advantage on Strength-based attack rolls, and your melee weapon attacks deal an extra 1d6 force damage.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Hallucinatory Terrain",
                "school": "Illusion",
                "castingTime": "10 Minutes",
                "range": "300 feet",
                "duration": "24 hours",
                "description": "You make natural terrain in a 150-ft cube in range look, sound, and smell like some other sort of natural terrain (such as turning a meadow into a swamp, a cliff into a gentle slope, or a rock-strewn gully into a wide, smooth road). Manufactured structures, equipment, and creatures are not changed. With a physical interaction (such as a creature walking on the illusion) or a successful Intelligence (Investigation) check against your spell save DC, a creature can discern the illusion as false. The illusion persists until dispelled.",
                "classes": ["Bard", "Druid", "Wizard"]
            },
            {
                "name": "Ice Storm",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Instantaneous",
                "description": "A hail of rock-hard ice pounds to the ground in a 20-ft-radius, 40-ft-high cylinder centered on a point within range. Each creature in the cylinder must make a Dexterity saving throw. A creature takes 2d8 bludgeoning damage and 4d6 cold damage on a failed save, or half as much damage on a successful one. The area becomes difficult terrain until the end of your next turn. At Higher Levels: The bludgeoning damage increases by 1d8 for each slot level above 4th.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Leomund's Secret Chest",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You hide a chest and its contents on the Ethereal Plane. The chest can be up to 3 ft by 2 ft by 2 ft and must be constructed of fine materials worth at least 5,000 gp. You also need a Tiny replica of the chest worth at least 50 gp. The replica is the focus; while you possess it, you can use an action to recall the chest to your space or send it back to the Ethereal Plane. After 60 days without recalling the chest, there is a cumulative chance each day that the chest is irretrievably lost (DM adjudicates). If the replica is destroyed, the chest is lost forever.",
                "classes": ["Wizard"]
            },
            {
                "name": "Locate Creature",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 hour",
                "description": "Describe or name a creature that is familiar to you. You sense the direction to the creature’s location, as long as it is within 1,000 ft of you. If the creature is moving, you know the direction of its movement. Alternatively, the spell can locate the nearest creature of a specific kind (such as a human or unicorn) so long as you have seen such a creature up close—within 30 ft—at least once. The spell can’t locate a creature if running water at least 10 feet wide blocks a direct path between you and the target.",
                "classes": ["Bard", "Cleric", "Druid", "Ranger", "Wizard"]
            },
            {
                "name": "Mordenkainen's Faithful Hound",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "8 hours",
                "description": "You conjure a phantom watchdog in an unoccupied space that remains there for the duration, invisible to all but you. The hound can see invisible creatures. A Small or larger creature that comes within 30 ft of it without first speaking the password you set causes the hound to begin barking loudly, which can be heard from 30 ft away. At the start of each of your turns, the hound can make a bite attack against one creature within 5 ft of it that you can see; the attack automatically hits and deals 4d8 piercing damage, or 4d8 + your spellcasting ability modifier if you can see the target, and the attack has advantage if the target can’t see the hound. The hound can’t move or be harmed.",
                "classes": ["Wizard"]
            },
            {
                "name": "Mordenkainen's Private Sanctum",
                "school": "Abjuration",
                "castingTime": "10 minutes",
                "range": "120 feet",
                "duration": "24 hours",
                "description": "You make an area no larger than a 100-ft cube impenetrable to certain types of magic. You can choose any or all of the following: sound can’t pass through the barrier; the barrier is dark and foggy, preventing vision (including darkvision) through it; sensors created by divination spells can’t appear inside the protected area or pass through it; creatures in the area can’t be targeted by divination spells; and teleportation and planar travel are blocked into, out of, or within the area. You can make the area glow dimly or be in darkness at your option. At Higher Levels: If you cast this spell on the same spot every day for a year, the effect lasts until dispelled.",
                "classes": ["Wizard"]
            },
            {
                "name": "Otiluke's Resilient Sphere",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A sphere of shimmering force encloses a creature or object of Large size or smaller within range. An unwilling creature must make a Dexterity saving throw or be enclosed for the duration. The sphere is immune to all damage, and a creature or object inside can’t be damaged by attacks or effects originating outside, nor can anything pass through the sphere. A weightless sphere can be pushed around by creatures outside it. A creature inside can move to roll the sphere. The sphere can be dispelled by disintegrate; otherwise, only dispel magic (cast at sufficiently high level) or the spell’s end ends it.",
                "classes": ["Wizard"]
            },
            {
                "name": "Phantasmal Killer",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You tap into the nightmares of a creature you can see within range and create an illusory manifestation of its deepest fears, visible only to that creature. The target must make a Wisdom saving throw. On a failed save, it is frightened for the duration. At the end of each of the frightened target’s turns, it must make another Wisdom saving throw; on a failed save, it takes 4d10 psychic damage, and on a success the spell ends. At Higher Levels: The damage increases by 1d10 for each slot level above 4th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Polymorph",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "This spell transforms a creature that you can see within range into a new form. An unwilling creature makes a Wisdom saving throw. The transformation lasts for the duration or until the target drops to 0 hit points or dies. The new form can be any beast whose challenge rating is equal to or less than the target’s (or the target’s level, if it doesn’t have a CR). The target’s game statistics, including mental ability scores, are replaced by those of the chosen beast. It retains its alignment and personality. When it reverts to its normal form, it returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. The creature is limited in the actions it can perform by the nature of its new form and can’t speak, cast spells, or take any action that requires hands or speech.",
                "classes": ["Bard", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Shadow of Moil",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Flames of shadow wreathe you, turning dim light within 10 ft of you into darkness, and bright light in the same area becomes dim light. You are heavily obscured to others. You have resistance to radiant damage. When a creature within 10 ft of you hits you with an attack, the shadows lash out, dealing 2d8 necrotic damage to the attacker.",
                "classes": ["Warlock"]
            },
            {
                "name": "Sickening Radiance",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 Feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "Dim, greenish light spreads from a point you choose to fill a 30-ft-radius sphere. The light spreads around corners. When a creature moves into the area for the first time on a turn or starts its turn there, that creature must make a Constitution saving throw, taking 4d10 radiant damage on a failed save (or half as much on a success), suffers one level of exhaustion on a failed save, and emits a dim, greenish light in a 5-ft radius that prevents it from benefiting from invisibility for the duration. The light and the inability to become invisible end when the creature leaves the area.",
                "classes": ["Cleric"]
            },
            {
                "name": "Spirit of Death",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth a reaping specter that manifests in an unoccupied space you can see within range. The spirit is Medium, incorporeal, and obeys your verbal commands (no action). It flies 30 ft, can move through creatures and objects as if difficult terrain, and can’t be targeted by nonmagical attacks (DM’s discretion). When the spirit moves through a creature of your choice, that creature must make a Wisdom saving throw, taking 3d8 necrotic damage on a failed save (half on a success) and becoming frightened of the spirit until the start of your next turn on a failure. At Higher Levels: The damage increases by 1d8 for each slot level above 4th.",
                "classes": ["Cleric"]
            },
            {
                "name": "Staggering Smite",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit a creature with a melee weapon attack before the spell ends, the attack deals an extra 4d6 psychic damage. The target must make a Wisdom saving throw. On a failed save, it has disadvantage on attack rolls and ability checks and can’t take reactions until the end of its next turn.",
                "classes": ["Paladin"]
            },
            {
                "name": "Stone Shape",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You touch a stone object of Medium size or smaller or a section of stone no more than a 5-ft cube, and form it into any shape that suits your purpose. So, for example, you could shape a large rock into a weapon, idol, or coffer, or make a small passage through a wall, as long as the wall is less than 5 ft thick. You could also shape a stone door or its frame to seal the door shut. The object you create can have no moving parts, and it must be crude and basic in shape. Fine detail isn’t possible without appropriate tool proficiency (DM’s discretion).",
                "classes": ["Cleric", "Druid", "Wizard"]
            },
            {
                "name": "Stoneskin",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "The target’s flesh becomes as hard as stone. For the duration, the target has resistance to nonmagical bludgeoning, piercing, and slashing damage. (Material: diamond dust worth 100 gp, consumed.)",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Storm Sphere",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A raging 20-ft-radius sphere of whirling air springs into existence, centered on a point you choose within range, and remains for the duration. The sphere’s area is difficult terrain. When the sphere appears, each creature in it must make a Strength saving throw or take 2d6 bludgeoning damage (half on a success). The sphere’s strong winds make ranged weapon attacks that pass through it have disadvantage. Once on each of your turns as a bonus action, you can cause a bolt of lightning to leap from the center of the sphere toward one creature you choose within 60 ft of the center; make a ranged spell attack. On a hit, the target takes 4d6 lightning damage. Creatures in the sphere grant you advantage on that attack roll.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Summon Aberration",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth an aberrant spirit that manifests in an unoccupied space you can see. The creature uses the Aberrant Spirit stat block (Beholderkin, Slaad, or Star Spawn form), which scales with the spell slot level. The spirit acts immediately after your turn, obeys your verbal commands (no action), and vanishes when reduced to 0 HP or when the spell ends. Its attacks deal damage based on the form selected and the spell slot used.",
                "classes": ["Warlock", "Wizard"]
            },
            {
                "name": "Summon Construct",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a construct spirit in an unoccupied space you can see. It uses the Construct Spirit stat block (Clay, Metal, or Stone form) and scales with the spell slot level. The construct acts immediately after your turn, obeys your verbal commands (no action), and disappears when it drops to 0 HP or when the spell ends.",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Summon Elemental",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth an elemental spirit that manifests in an unoccupied space as Air, Earth, Fire, or Water form using the Elemental Spirit stat block, which scales with the spell slot. The elemental acts immediately after your turn, obeys your verbal commands (no action), and disappears when it drops to 0 HP or when the spell ends.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Summon Greater Demon",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a single demon of a challenge rating determined by the spell slot (see spell) into an unoccupied space you can see. The demon is hostile to all creatures. You can form a blood circle to confine it. While you concentrate, you can issue verbal commands (no action) and the demon tries to obey; at the end of each of its turns, it makes a Charisma saving throw. On a success, your control ends, and the demon focuses on hostile action (DM decides). If your concentration ends, the demon doesn’t disappear for 1d6 rounds and may turn on you. (Material: a vial of blood from a humanoid killed within the last 24 hours.)",
                "classes": ["Warlock"]
            },
            {
                "name": "Vitriolic Sphere",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "You hurl a 1-ft diameter orb of acid to a point you can see, where it explodes in a 20-ft-radius sphere. Each creature in that area must make a Dexterity saving throw. A creature takes 10d4 acid damage on a failed save, or half as much on a success. A creature that failed the save also takes 5d4 acid damage at the end of its next turn. At Higher Levels: The initial damage increases by 2d4 and the delayed damage by 1d4 for each slot level above 4th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Wall of Fire",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You create a wall of fire on a solid surface within range. You can make a wall up to 60 ft long, 20 ft high, and 1 ft thick, or a ringed wall up to 20 ft in diameter, 20 ft high, and 1 ft thick. The wall is opaque and lasts for the duration. When the wall appears, each creature within its area must make a Dexterity saving throw; a creature takes 5d8 fire damage on a failed save, or half as much on a success. One side of the wall (your choice when casting) deals 5d8 fire damage to each creature that ends its turn within 10 ft of that side or that passes through the wall. The other side deals no damage. At Higher Levels: The damage increases by 1d8 for each slot level above 4th.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Watery Sphere",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You conjure a 10-ft-radius sphere of water on a point you can see within range. The sphere can restrain creatures; when it appears, each creature in its space must make a Strength saving throw. On a failed save, a creature is restrained and engulfed by the sphere. The sphere can restrain up to 4 Medium or smaller creatures (or the equivalent by size). As an action, you can move the sphere up to 30 ft in a straight line. If the sphere enters a creature’s space, that creature must make the save. A restrained creature can use an action to make a Strength check against your spell save DC, freeing itself on a success. The sphere can lift creatures but can’t rise more than 10 ft off the ground. If the sphere moves more than 30 ft away from you, it collapses.",
                "classes": ["Druid", "Wizard"]
            }
        ]
    },
    {
        "lvl": 5,
        "spells": [
            {
                "name": "Animate Objects",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You animate up to ten nonmagical objects (Tiny to Huge). Each becomes a creature that acts on your turn and obeys your bonus-action commands; if you give no command, it defends itself. Objects move (30 ft., or fly 30 ft. if they lack legs) and make melee attacks; their AC, HP, attack bonus, and damage scale by size (Tiny to Huge as listed in the spell). You can animate fewer/larger objects per the spell’s size table. Casting at higher levels animates two additional Tiny objects (or the equivalent) per slot level above 5th.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Antilife Shell",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self (10-foot radius)",
                "duration": "Concentration, up to 1 hour",
                "description": "A 10-foot radius barrier moves with you and prevents creatures other than undead and constructs from entering the area or reaching through it. Creatures can’t pass the barrier by nonmagical means; you can’t push the barrier into a creature to trap it (doing so ends the spell). The shell doesn’t block spells or ranged attacks crossing the boundary.",
                "classes": ["Cleric"]
            },
            {
                "name": "Awaken",
                "school": "Transmutation",
                "castingTime": "8 Hours",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You awaken a beast or plant by expending a 1,000 gp agate. The target gains Intelligence 10, understands one language you know, and if it’s a beast it is charmed by you for 30 days; an awakened plant gains the ability to move its limbs, roots, vines, etc., and both retain their sentience permanently.",
                "classes": ["Druid"]
            },
            {
                "name": "Banishing Smite",
                "school": "Abjuration",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "The next time you hit a creature with a melee weapon attack during the spell, it takes an extra 5d10 force damage. If this reduces the target to 50 hit points or fewer, you banish it: a native goes to a harmless demiplane (reappearing when the spell ends), while an extraplanar creature returns to its home plane (and stays banished if your concentration lasts the full duration).",
                "classes": ["Paladin"]
            },
            {
                "name": "Bigby's Hand",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A Large hand of force appears and acts on your initiative; as a bonus action you command one option: Clenched Fist (melee spell attack, 4d8 force on hit), Forceful Hand (push a creature, contested by Strength (Athletics)), Grasping Hand (grapple one Huge or smaller creature; squeeze for 2d6 + your spellcasting modifier bludgeoning as a bonus action), or Interposing Hand (imposes three-quarters cover vs. a target). The hand has AC 20, HP equal to your hit point maximum, and a Strength score per the spell; damage/strength scale by slot level.",
                "classes": ["Wizard"]
            },
            {
                "name": "Circle of Power",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "Concentration, up to 10 minutes",
                "description": "Friendly creatures in a 30-foot radius aura centered on you have advantage on saving throws against spells and other magical effects. Additionally, a creature in the aura that would take half damage on a successful save against such an effect instead takes no damage on a success.",
                "classes": ["Cleric"]
            },
            {
                "name": "Cloudkill",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create a 20-foot-radius sphere of poisonous fog that heavily obscures and moves 10 feet away from you at the start of each of your turns. A creature that starts its turn in the cloud takes 5d8 poison damage (Constitution save for half). The cloud spreads around corners; damage increases by 1d8 for each slot level above 5th.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Commune",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "1 minute",
                "description": "You contact your deity (or a divine proxy) and ask up to three yes-or-no questions that are answered truthfully; answers may be unclear or uncertain if the information is hidden from the deity or pertained to by powerful wards. The spell can be cast again after a long rest or at the DM’s discretion with a chance for a random answer if overused.",
                "classes": ["Cleric"]
            },
            {
                "name": "Commune with Nature",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "In wilderness, you gain knowledge of the surrounding territory within 3 miles (300 feet in caves/underdark): terrain and bodies of water; prevalent plants, minerals, animals, or peoples; powerful celestials, fey, fiends, elementals, or undead; and influence from other planes. The spell yields factual, current info of natural features.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Cone of Cold",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (60-foot cone)",
                "duration": "Instantaneous",
                "description": "A blast of freezing air erupts in a 60-foot cone. Creatures in the area take 8d8 cold damage (Constitution save for half). Creatures killed by this effect become frozen statues until they thaw. Casting with a higher-level slot increases damage by 1d8 per slot level above 5th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Conjure Elemental",
                "school": "Conjuration",
                "castingTime": "1 Minute",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon an elemental (CR based on the spell’s slot and matching a visible element—air, earth, fire, or water) in an unoccupied space that obeys your commands. If your concentration ends, the elemental doesn’t disappear and may become hostile. Casting with a higher-level slot increases the maximum CR and permits stronger elementals.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Conjure Volley",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "You launch a piece of ammunition or a thrown weapon high to create a rain of duplicates that strike a 40-foot-radius, 20-foot-high cylinder centered on a point within range. Each creature makes a Dexterity save, taking 8d8 damage of the original weapon’s type on a fail, or half on a success.",
                "classes": ["Ranger"]
            },
            {
                "name": "Contact Other Plane",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "1 minute",
                "description": "Your mind contacts a demigod, elemental lord, or similar extraplanar entity. Ask up to five yes/no/unclear questions. On casting, make a DC 15 Intelligence saving throw: on a failure, you take 6d6 psychic damage and are insane until you finish a long rest; on a success, you suffer no adverse effect.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Contagion",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "7 days",
                "description": "Make a melee spell attack to infect a creature with a disease (DM chooses or select from options in the spell). On a hit, the target is poisoned. At the end of each long rest, it makes a Constitution save; on three failed saves, the disease’s effects take full hold for the remaining duration. A successful save three times ends both poison and disease.",
                "classes": ["Cleric"]
            },
            {
                "name": "Control Winds",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You reshape wind in a 100-foot cube you can see, choosing one effect: Downdraft (nonmagical flyers in the area land unless they save; creatures have disadvantage on ranged attacks), Updraft (creatures have advantage on Acrobatics checks and can slow falls), or Gusts (difficult terrain vs. movement against the wind, advantage on ranged attacks with the wind; disadvantage against it). You can change the effect as an action.",
                "classes": ["Druid"]
            },
            {
                "name": "Create Spelljamming Helm",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You transform a suitable chair or similar object into a Spelljamming helm. While attuned and seated in the helm, a creature can propel and navigate a spelljamming ship through wildspace and the Astral Sea as described in the setting’s travel rules.",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Creation",
                "school": "Illusion",
                "castingTime": "1 Minute",
                "range": "30 feet",
                "duration": "Special",
                "description": "You create a nonliving, nonmagical object of vegetable matter or softer (silk, wood, rope, etc.) in a 5-foot cube that appears in an unoccupied space and lasts 24 hours; harder substances are allowed at higher levels but last shorter (e.g., stone 12 hours, precious metals 1 hour, gems 10 minutes, adamantine or mithral not allowed). The object can’t be used as a component for other spells.",
                "classes": ["Wizard"]
            },
            {
                "name": "Danse Macabre",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Concentration, up to 1 hour",
                "description": "Choose up to five Small or Medium corpses within range; skeletons or zombies rise and are under your control until the spell ends, taking their turns immediately after yours and obeying your verbal commands. Casting at higher levels animates up to two additional corpses per slot level above 5th.",
                "classes": ["Wizard"]
            },
            {
                "name": "Dawn",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 Feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A 30-foot-radius, 40-foot-high cylinder of bright light appears. When a creature starts its turn in the light or moves into it for the first time on a turn, it takes 4d10 radiant damage (Constitution save for half). As an action, you can move the cylinder up to 60 feet. Creatures blinded by sunlight have disadvantage on the save.",
                "classes": ["Cleric"]
            },
            {
                "name": "Destructive Wave",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (30-foot radius)",
                "duration": "Instantaneous",
                "description": "Each creature of your choice within 30 feet makes a Constitution save or takes 5d6 thunder damage plus 5d6 radiant or necrotic (your choice) and is knocked prone; on a success, it takes half damage and isn’t knocked prone.",
                "classes": ["Paladin"]
            },
            {
                "name": "Dispel Evil and Good",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "You’re surrounded by protective energy against aberrations, celestials, elementals, fey, fiends, and undead; their attacks against you have disadvantage. As an action, you can touch a creature to end charm, fear, or possession by such a creature, or attempt to send an extraplanar creature back to its home plane (Charisma save on its part).",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Dominate Person",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One humanoid you can see must succeed on a Wisdom saving throw or be charmed and under your control. You can issue commands (no action) and, as an action, take total control of its actions on its turn. Each time it takes damage it repeats the save, ending the effect on a success. Casting at higher levels increases duration.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Enervation",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Make a ranged spell attack; on a hit, the target takes 4d8 necrotic damage, and on each of your turns until the spell ends you can use your action to automatically deal 4d8 necrotic damage to the target if it remains within range. On a miss, the spell ends.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Far Step",
                "school": "Conjuration",
                "castingTime": "1 Bonus Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "You teleport up to 60 feet to a space you can see, and you can repeat this teleport as a bonus action on each of your subsequent turns while the spell lasts.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Flame Strike",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A 10-foot-radius, 40-foot-high column of divine fire descends. Creatures in the area take 4d6 fire + 4d6 radiant damage (Dexterity save for half). Casting with a higher-level slot adds 1d6 damage of each type per slot level above 5th.",
                "classes": ["Cleric"]
            },
            {
                "name": "Geas",
                "school": "Enchantment",
                "castingTime": "1 Minute",
                "range": "60 feet",
                "duration": "30 days",
                "description": "You command one creature that can understand you to follow a course of activity; on a failed Wisdom save it is affected. If it disobeys your instructions, it takes 5d10 psychic damage once per day. A geas can’t compel an obviously suicidal act. Casting at higher levels increases duration (1 year at 7th, until ended at 9th).",
                "classes": ["Bard", "Cleric"]
            },
            {
                "name": "Greater Restoration",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You imbue a creature with positive energy, ending one of the following effects: one level of exhaustion; one charm or petrified effect; a curse (including attunement to a cursed magic item); any reduction to one ability score; or one effect reducing the target’s hit point maximum.",
                "classes": ["Bard", "Cleric", "Druid"]
            },
            {
                "name": "Hallow",
                "school": "Evocation",
                "castingTime": "24 Hours",
                "range": "Touch",
                "duration": "Until dispelled",
                "description": "You magically sanctify a 60-foot-radius area. Choose one type of creature to be affected (or excluded) and one additional effect (e.g., courage vs. fear, daylight, tongues, extra damage vs. specific types, etc.) as listed in the spell. The area becomes consecrated (or desecrated) and resists possession, fear, and similar effects as you choose.",
                "classes": ["Cleric"]
            },
            {
                "name": "Hold Monster",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose one creature you can see; it must succeed on a Wisdom saving throw or be paralyzed for the duration. The target repeats the save at the end of each of its turns, ending the effect on a success. Casting at higher levels targets additional creatures.",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Holy Weapon",
                "school": "Evocation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "A weapon you touch emits bright light (30 ft./dim 30 ft.) and deals an extra 2d8 radiant damage on a hit. As an action, you can dismiss the spell in a blinding flare: creatures you choose within 30 feet make a Constitution save or take 4d8 radiant damage (half on success) and be blinded until your next turn on a fail.",
                "classes": ["Paladin"]
            },
            {
                "name": "Immolation",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One creature makes a Dexterity save; on a failure it takes 7d6 fire damage and ignites, taking 3d6 fire at the end of each of its turns (it can use an action to extinguish, making a Dex save to end the effect). On a success, it takes half of the initial damage and doesn’t ignite.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Insect Plague",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A 20-foot-radius sphere of biting locusts appears, heavily obscuring the area and making it difficult terrain. A creature that enters the area for the first time on a turn or starts its turn there takes 4d10 piercing damage (Constitution save for half). Casting with a higher-level slot increases damage by 1d10 per slot level above 5th.",
                "classes": ["Druid"]
            },
            {
                "name": "Legend Lore",
                "school": "Divination",
                "castingTime": "10 Minutes",
                "range": "Self",
                "duration": "Instantaneous",
                "description": "You learn significant lore about a person, place, or object you name. The information can include legends, stories, and current tales, with more famous subjects yielding more precise details; obscure subjects may return only cryptic or fragmentary lore.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Maelstrom",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "A 30-foot-radius, 10-foot-deep swirling pool forms on the ground, difficult terrain that drags creatures 10 feet toward the center when they start their turn there (Strength save negates). Creatures that start their turn in the area take 6d6 bludgeoning damage (Strength save for half).",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Mass Cure Wounds",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A wave of healing restores up to six creatures you choose in a 30-foot-radius sphere centered on a point within range for 3d8 + your spellcasting ability modifier hit points. Casting with a higher-level slot heals an extra 1d8 per slot level above 5th.",
                "classes": ["Bard", "Cleric", "Druid"]
            },
            {
                "name": "Mislead",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 hour",
                "description": "You become invisible while an illusory double of you appears. You can move the double up to your speed (no action) and can, as an action, switch your senses to see and hear through it. The illusion persists while you concentrate; you remain invisible until the spell ends or you attack/cast a spell.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Modify Memory",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "One creature you can see that you charm with this spell on a failed Wisdom save becomes incapacitated and unaware of its surroundings; while you concentrate, you can alter its memory of an event it experienced within the last 24 hours (up to 10 minutes). Casting at higher levels extends how far back you can alter memories.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Negative Energy Flood",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Target one creature you can see; it takes 5d12 necrotic damage (Constitution save for half). If this damage kills a Humanoid, it rises at the start of your next turn as a zombie under your control (acting immediately after your turn) unless it has been reduced to 0 HP for more than 1 minute.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Passwall",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "You create a passage 5 feet wide, 8 feet tall, and up to 20 feet deep through wood, plaster, or stone at a point you can see. When the spell ends, any creatures inside the passage are safely shunted out the nearest exit.",
                "classes": ["Wizard"]
            },
            {
                "name": "Planar Binding",
                "school": "Abjuration",
                "castingTime": "1 Hour",
                "range": "60 feet",
                "duration": "24 hours",
                "description": "You attempt to bind a celestial, elemental, fey, or fiend within range to serve you, provided it is within a magic circle for the entire casting. The target makes a Charisma save; on a failure, it is bound and must follow your reasonable instructions. Casting with higher-level slots increases the duration (10 days/30 days/180 days/1 year + 1 day).",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Raise Dead",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You return a creature that has been dead no longer than 10 days to life with 1 hit point, provided its soul is willing and free. The spell cures nonmagical diseases but doesn’t restore missing body parts and imposes a −4 penalty to all rolls, which lessens by 1 after each long rest.",
                "classes": ["Cleric"]
            },
            {
                "name": "Rary's Telepathic Bond",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "1 hour",
                "description": "You forge a telepathic link among up to eight willing creatures of your choice within range, allowing instantaneous communication regardless of language or distance on the same plane. The link is suppressed by anti-magic and ends for a creature if it drops to 0 hit points.",
                "classes": ["Wizard"]
            },
            {
                "name": "Reincarnate",
                "school": "Transmutation",
                "castingTime": "1 hour",
                "range": "Touch",
                "duration": "Instantaneous",
                "description": "You touch a Humanoid dead no longer than 10 days; provided the soul is free and willing, a new adult body forms for it and the creature returns to life with 1 hit point. The new body’s race is determined randomly from a list in the spell (DM may adjust for setting).",
                "classes": ["Druid"]
            },
            {
                "name": "Scrying",
                "school": "Divination",
                "castingTime": "10 Minutes",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create an invisible sensor within 10 feet of a particular creature or location you name on the same plane. The target creature makes a Wisdom save, modified by your knowledge and any connection to it. You can see and hear through the sensor as if you were there; creatures can detect the sensor with a successful Perception (or see invisibility/true seeing).",
                "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Seeming",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "8 hours",
                "description": "A number of creatures you can see within range assume new illusory appearances, including clothing, armor, weapons, and gear. The illusion withstands physical inspection but not tactile contact; a creature can use an action to inspect and, with a successful Intelligence (Investigation) check against your spell save DC, see through a target’s disguise.",
                "classes": ["Bard", "Sorcerer", "Wizard"]
            },
            {
                "name": "Skill Empowerment",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 hour",
                "description": "You bestow expertise in one skill the target is proficient with: it doubles its proficiency bonus for checks it makes with that skill for the duration. A creature can benefit from only one Skill Empowerment at a time.",
                "classes": ["Bard"]
            },
            {
                "name": "Steel Wind Strike",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "You vanish in a blur to strike up to five creatures you can see within 30 feet. Make a melee spell attack against each target; on a hit, a target takes 6d10 force damage. You can then teleport to an unoccupied space you can see within 5 feet of one of the targets you hit or missed.",
                "classes": ["Fighter", "Ranger"]
            },
            {
                "name": "Summon Celestial",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a celestial spirit (avenger or defender) in an unoccupied space. It acts on your initiative, obeys your commands, and uses the stat block in the spell (radiant attacks, healing, fly speed). Casting with higher-level slots increases its HP and damage.",
                "classes": ["Cleric", "Paladin"]
            },
            {
                "name": "Summon Draconic Spirit",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You call forth a draconic spirit (chromatic, gem, or metallic) that appears in an unoccupied space, uses the stat block in the spell (breath weapon, multiattack, fly speed), and obeys your commands. The spell’s level and choice of ancestry affect damage type and power.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Swift Quiver",
                "school": "Transmutation",
                "castingTime": "1 Bonus Action",
                "range": "Touch",
                "duration": "Concentration, up to 1 minute",
                "description": "A quiver you touch produces two pieces of nonmagical ammunition each turn. On each of your turns, you can make two additional attacks with a weapon that uses that ammunition as a bonus action. Ammunition created vanishes after the attack or at the end of the turn.",
                "classes": ["Ranger"]
            },
            {
                "name": "Synaptic Static",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "A 20-foot-radius sphere erupts with psychic energy. Creatures in the area take 8d6 psychic damage (Intelligence save for half). On a failed save, a creature also has muddled thoughts for 1 minute: subtract 1d6 from attack rolls and ability checks, and concentration checks; it can make an Intelligence save at the end of each of its turns to end the effect.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Telekinesis",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You move or manipulate a creature or object with your mind. Each round, you can use your action to contest a creature’s Strength (Athletics) with your spellcasting ability check to move, restrain, or hurl it (up to 30 feet), or to move an unattended object up to 1,000 pounds (or more with successive checks) up to 30 feet.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Teleportation Circle",
                "school": "Conjuration",
                "castingTime": "1 Minute",
                "range": "10 feet",
                "duration": "1 round",
                "description": "You inscribe a 10-foot-diameter circle linking to a permanent teleportation circle whose sigil sequence you know. For the duration, any creature that enters the circle teleports to the destination circle on the same plane. Casting daily at the same location for 1 year makes the circle permanent.",
                "classes": ["Bard", "Cleric", "Wizard"]
            },
            {
                "name": "Transmute Rock",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Choose a 40-foot cube of stone or mud you can see. Rock to Mud: the area becomes difficult terrain, and creatures there must save or be restrained as they sink (escape with Strength checks). Mud to Rock: the area becomes solid stone; creatures partially in the area must save or become restrained until freed.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Tree Stride",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Once on each of your turns, you can step into a living tree and emerge from another of the same kind within 500 feet, expending 5 feet of movement. You must exit the second tree by the end of your turn or be shunted to the nearest space and take 1d6 force damage.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Wall of Force",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "An invisible wall of force (ten 10-ft panels or a hemispherical/spherical dome up to 10-ft radius) appears at a point you choose and is immune to all damage; it can’t be dispelled by dispel magic and passes through nonmagical objects. Disintegrate destroys it instantly.",
                "classes": ["Wizard"]
            },
            {
                "name": "Wall of Light",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create a radiant wall up to 60 feet long, 10 feet high, 5 feet thick. Creatures that end their turn in the wall’s space take 4d8 radiant damage, and when the wall appears each creature there makes a Constitution save or takes 4d8 radiant (half on success) and is blinded for 1 minute on a failed save (save ends at end of turns). As an action, you can fire a radiant bolt (4d8) from the wall, reducing its length by 10 feet.",
                "classes": ["Cleric"]
            },
            {
                "name": "Wall of Stone",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create a nonmagical stone wall (ten 10-ft by 10-ft panels, 6 inches thick) that appears and can be shaped. If the wall is created to fuse to existing stone and you maintain concentration for the full duration, it becomes permanent. Each panel has AC 15 and 30 HP per inch of thickness.",
                "classes": ["Wizard"]
            },
            {
                "name": "Wrath of Nature",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Nature in a 60-foot cube animates: Grasses and undergrowth restrain as difficult terrain; roots and vines can restrain one target of your choice each turn (Strength save or restrained); rocks hurl at a target you choose each turn (ranged spell attack, 3d8 bludgeoning); and trees lash creatures you choose that start their turn within 10 feet (Dex save or 2d6 slashing).",
                "classes": ["Druid"]
            }
        ]
    },
    {
        "lvl": 6,
        "spells": [
            {
                "name": "Arcane Gate",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "500 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create two linked, 10-foot-diameter portals on solid surfaces within range. A creature entering one exits the other as if the spaces were adjacent. As an action, you can move either portal up to 10 feet or rotate it to a new orientation; the link ends if a portal overlaps a creature or object.",
                "classes": ["Wizard", "Sorcerer"]
            },
            {
                "name": "Blade Barrier",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You shape a wall of whirling, razor-sharp blades up to 100 feet long, 20 feet high, and 5 feet thick (or a ring). The wall provides three-quarters cover and is difficult terrain. A creature that enters the wall for the first time on a turn or starts its turn there makes a Dexterity save, taking 6d10 slashing damage on a fail or half on a success.",
                "classes": ["Cleric"]
            },
            {
                "name": "Bones of the Earth",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Up to six stone pillars (5-foot radius, 30 feet tall) erupt from the ground at points you can see. A creature on a pillar must succeed on a Dexterity save or take 6d6 bludgeoning damage and be restrained atop it. You can also attempt to pin a creature against a ceiling or topple a pillar to knock creatures prone.",
                "classes": ["Druid"]
            },
            {
                "name": "Chain Lightning",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "A bolt of lightning arcs to a target you can see, then leaps to up to three other targets within 30 feet of the first. Each target makes a Dexterity save, taking 10d8 lightning damage on a failure, or half as much on a success. Casting with higher-level slots increases damage by 1d8 per slot level above 6th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Circle of Death",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "150 feet",
                "duration": "Instantaneous",
                "description": "A ball of negative energy explodes in a 60-foot-radius sphere. Creatures in the area make a Constitution save, taking 8d6 necrotic damage on a failed save, or half as much on a success. Casting with higher-level slots increases damage by 2d6 per slot level above 6th.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Conjure Fey",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a fey spirit that takes the form of a fey creature with a challenge rating appropriate to the slot used. It appears in an unoccupied space, acts on its own initiative, and obeys your verbal commands. If your concentration ends early, it doesn’t vanish and may become hostile.",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Contingency",
                "school": "Evocation",
                "castingTime": "10 Minutes",
                "range": "Self",
                "duration": "10 days",
                "description": "You cast a 5th-level or lower spell that targets only you and store it to trigger automatically when a specific, clear condition occurs. The stored spell takes effect instantly with you as the target, consuming both spells. Only one contingency can affect you at a time.",
                "classes": ["Wizard"]
            },
            {
                "name": "Create Homunculus",
                "school": "Transmutation",
                "castingTime": "1 Hour",
                "range": "120 feet",
                "duration": "Instantaneous",
                "description": "Using a gem-inlaid flask and reagents, you fashion a Tiny construct servant bonded to you. It is friendly to you and your companions, acts on its own turn, understands your languages, and can deliver touch spells or perform simple tasks. If destroyed, it can be rebuilt with the spell.",
                "classes": ["Artificer", "Wizard"]
            },
            {
                "name": "Create Undead",
                "school": "Necromancy",
                "castingTime": "1 Minute",
                "range": "10 feet",
                "duration": "Instantaneous",
                "description": "You animate corpses as undead (such as ghouls, ghasts, mummies, or wights depending on slot level). They remain under your control for 24 hours; you must cast this spell again to maintain control or they become hostile. The number and type scale with the slot level used.",
                "classes": ["Cleric", "Wizard"]
            },
            {
                "name": "Disintegrate",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A thin green ray strikes a creature, object, or magical force. The target makes a Dexterity save, taking 10d6 + 40 force damage on a failure, or no damage on a success. A creature reduced to 0 HP is disintegrated to dust; a disintegrated creature can be restored only by true resurrection or wish. A Large or smaller nonmagical object is destroyed.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Drawmij's Instant Summons",
                "school": "Conjuration",
                "castingTime": "1 Minute",
                "range": "Touch",
                "duration": "Until dispelled",
                "description": "Touch a Small or smaller object and invest a 1,000 gp sapphire with a unique sigil linked to it. Speaking the command word at any distance (even across planes) summons the object to your hand unless it’s held by a creature that succeeds on a Wisdom save; on a success you learn who holds it and where.",
                "classes": ["Wizard"]
            },
            {
                "name": "Druid Grove",
                "school": "Abjuration",
                "castingTime": "10 Minutes",
                "range": "Touch",
                "duration": "24 hours",
                "description": "You ward a site up to a 100-foot cube with layered natural defenses you choose—grasping undergrowth, hidden snares, soft earth, obscuring fog, and a camouflaged sanctum—hindering intruders and aiding allies for the duration.",
                "classes": ["Druid"]
            },
            {
                "name": "Eyebite",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "Your eyes become pools of power. Each round as an action, choose one creature within 60 feet that can see you. It makes a Wisdom save or suffers one of the following effects (your choice): Asleep (falls unconscious, wakes on damage or if another uses an action to shake it), Panicked (frightened and must flee), or Sickened (disadvantage on attacks and ability checks, and its speed is halved).",
                "classes": ["Wizard"]
            },
            {
                "name": "Find the Path",
                "school": "Divination",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "Concentration, up to 1 day",
                "description": "You learn the shortest, most direct physical route to a specific location known to you on the same plane. The magic guides your path and reveals how to overcome mundane obstacles; it doesn’t predict new hazards or bar magical protections.",
                "classes": ["Cleric", "Druid", "Ranger"]
            },
            {
                "name": "Flesh to Stone",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You attempt to petrify a creature. It must succeed on a Constitution save or be restrained as its body begins to turn to stone. At the end of each of its turns it repeats the save; three failures petrify it until freed by magic. A success ends the effect.",
                "classes": ["Druid", "Sorcerer", "Wizard"]
            },
            {
                "name": "Forbiddance",
                "school": "Abjuration",
                "castingTime": "10 Minutes",
                "range": "Touch",
                "duration": "1 day",
                "description": "You ward up to 40,000 square feet of floor space to a height of 30 feet, blocking planar travel into and within the area. Choose creature types to be affected; such creatures take 5d10 radiant or necrotic damage (your choice) when entering the area. You can set passwords and exclude creatures you designate. Casting daily for 30 days makes the ward permanent.",
                "classes": ["Cleric"]
            },
            {
                "name": "Globe of Invulnerability",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self (10-foot radius)",
                "duration": "Concentration, up to 1 minute",
                "description": "An immobile, shimmering barrier surrounds you. Spells of 5th level or lower cast from outside the globe can’t affect creatures or objects inside it, even if cast with a higher-level slot. Casting this with a higher-level slot increases the spell levels blocked.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Guards and Wards",
                "school": "Abjuration",
                "castingTime": "10 Minutes",
                "range": "Touch",
                "duration": "24 hours",
                "description": "You ward a structure (up to 2,500 square feet per level) with layered defenses: fog-filled corridors, web-choked passages, confusing maze-like routes, trick stairs, locked doors, and more. You can assign passwords and exemptions for creatures you choose.",
                "classes": ["Wizard"]
            },
            {
                "name": "Harm",
                "school": "Necromancy",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "A wave of negative energy assaults a creature you can see. It makes a Constitution save, taking 14d6 necrotic damage on a failure, or half as much on a success. On a failed save, its hit point maximum is reduced by the damage taken until it finishes a long rest.",
                "classes": ["Cleric"]
            },
            {
                "name": "Heal",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "Choose a creature you can see. It regains 70 hit points. This also ends blindness, deafness, and any diseases affecting the target. Casting with higher-level slots increases the healing by 10 HP per slot level above 6th.",
                "classes": ["Cleric", "Druid"]
            },
            {
                "name": "Heroes' Feast",
                "school": "Conjuration",
                "castingTime": "10 Minutes",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "You conjure a sumptuous feast for up to twelve creatures. For 24 hours after partaking (1 hour to consume), each creature is cured of all diseases and poison, becomes immune to poison and being frightened, makes Wisdom saves with advantage, and its hit point maximum increases by 2d10 (regaining the same amount).",
                "classes": ["Cleric", "Bard"]
            },
            {
                "name": "Investiture of Flame",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Flames wreathe you: you gain resistance to fire, your melee attackers take 1d10 fire damage when they hit you, and as an action you can exhale a 15-foot line (5 feet wide) that deals 4d8 fire damage (Dex save for half).",
                "classes": ["Druid"]
            },
            {
                "name": "Investiture of Ice",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Frost shrouds you: you gain resistance to cold, the ground in a 10-foot radius around you is difficult terrain for your enemies, and as an action you emit a 15-foot cone that deals 4d6 cold damage (Con save for half).",
                "classes": ["Druid"]
            },
            {
                "name": "Investiture of Stone",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Your body becomes stone-like: you gain resistance to nonmagical bludgeoning, piercing, and slashing damage; you can burrow through nonmagical earth and stone (leaving no tunnel); and as a bonus action you can create difficult terrain (rocky spikes) in a 15-foot radius that lasts while you remain.",
                "classes": ["Druid"]
            },
            {
                "name": "Investiture of Wind",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Winds whip around you: you gain a flying speed of 60 feet, ranged weapon attacks against you have disadvantage, and as an action you unleash a 15-foot line (5 feet wide) of slicing air that deals 2d10 slashing damage and can push creatures 10 feet (Strength save halves and prevents push).",
                "classes": ["Druid"]
            },
            {
                "name": "Magic Jar",
                "school": "Necromancy",
                "castingTime": "1 Minute",
                "range": "Self",
                "duration": "Until dispelled",
                "description": "Your soul enters a gem or container (the magic jar), leaving your body inert. From the jar you can attempt to possess humanoids within 100 feet; the target makes a Charisma save or you take control of its body, leaving its soul trapped in the jar. If the host dies, you return to the jar; if the jar is destroyed while empty, you return to your body (if within 100 feet) or die.",
                "classes": ["Wizard"]
            },
            {
                "name": "Mass Suggestion",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "24 hours",
                "description": "You magically influence up to twelve creatures you can see that can hear and understand you. Each makes a Wisdom save; on a failure, it pursues a reasonable course of action you describe for the duration. The effect ends early if you or your allies damage a creature affected.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Mental Prison",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "You spring a mind-forged trap on a creature you can see. It makes an Intelligence save. On a failure, it takes 5d10 psychic damage and is restrained by an illusory cage; attempting to move out of the area, attack, or cast a spell triggers an additional 10d10 psychic damage and ends the restraint. On a success, it takes half of the initial damage and the spell ends.",
                "classes": ["Sorcerer", "Wizard"]
            },
            {
                "name": "Move Earth",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 2 hours",
                "description": "You reshape earth, sand, or clay in a 40-foot square you can see—raising or lowering terrain by up to 10 feet, creating ditches, berms, or ramps. Changes occur gradually over the duration and remain after the spell ends.",
                "classes": ["Druid"]
            },
            {
                "name": "Otiluke's Freezing Sphere",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "300 feet",
                "duration": "Instantaneous",
                "description": "You hurl a frigid globe that explodes in a 60-foot-radius sphere. Creatures in the area make a Constitution save, taking 10d6 cold damage on a failure, or half on a success. The globe can be formed into a bead and thrown later; it detonates on impact or after a set time.",
                "classes": ["Wizard"]
            },
            {
                "name": "Otto's Irresistible Dance",
                "school": "Enchantment",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Concentration, up to 1 minute",
                "description": "Choose one creature you can see. It begins a comical dance and cannot voluntarily move; it has disadvantage on Dexterity saves and attack rolls, and attacks against it have advantage. The target can use its action to make a Wisdom save, ending the effect on a success.",
                "classes": ["Bard", "Wizard"]
            },
            {
                "name": "Planar Ally",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "60 feet",
                "duration": "Instantaneous",
                "description": "You beseech your deity for aid, calling a celestial, elemental, or fiend. The being appears in an unoccupied space and may require payment. It performs tasks you negotiate; terms, risks, and cost are at the DM’s discretion.",
                "classes": ["Cleric"]
            },
            {
                "name": "Primordial Ward",
                "school": "Abjuration",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 1 minute",
                "description": "You gain resistance to acid, cold, fire, lightning, and thunder. As a reaction when you take one of those damage types, you can gain immunity to that type until the start of your next turn, ending the spell.",
                "classes": ["Druid"]
            },
            {
                "name": "Programmed Illusion",
                "school": "Illusion",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Until dispelled",
                "description": "You create a major image (visual, auditory, smell, and temperature) that triggers when a specific condition occurs. Once triggered, it performs according to your script for up to 5 minutes, then resets until triggered again.",
                "classes": ["Wizard"]
            },
            {
                "name": "Scatter",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "30 feet",
                "duration": "Instantaneous",
                "description": "Choose up to five creatures you can see within range. Teleport each to a different unoccupied space you can see within 120 feet. Unwilling targets make a Wisdom save to resist. A creature must appear on a surface or in a liquid that can support it.",
                "classes": ["Cleric"]
            },
            {
                "name": "Soul Cage",
                "school": "Necromancy",
                "castingTime": "Special",
                "range": "60 feet",
                "duration": "8 hours",
                "description": "When a humanoid dies within 60 feet, you can use your reaction to trap its soul in a Tiny cage. While trapped, you can question it, peer through its senses, heal yourself, gain advantage on an attack, ability check, or save, or steal knowledge. The soul is freed when the duration ends or the cage is destroyed.",
                "classes": ["Warlock"]
            },
            {
                "name": "Summon Fiend",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "90 feet",
                "duration": "Concentration, up to 1 hour",
                "description": "You summon a fiendish spirit (demon, devil, or yugoloth form) that appears in an unoccupied space and obeys your commands, acting on your initiative. Its attacks deal damage matching its form. Casting with higher-level slots increases its potency.",
                "classes": ["Warlock"]
            },
            {
                "name": "Sunbeam",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "Self (60-foot line)",
                "duration": "Concentration, up to 1 minute",
                "description": "A brilliant 5-foot-wide, 60-foot line of radiant light flashes from your hand each round. Creatures in the line make a Constitution save, taking 6d8 radiant damage and becoming blinded on a failure (half damage, no blindness on success). Undead and oozes have disadvantage on the save.",
                "classes": ["Druid", "Sorcerer"]
            },
            {
                "name": "Tenser's Transformation",
                "school": "Transmutation",
                "castingTime": "1 Action",
                "range": "Self",
                "duration": "Concentration, up to 10 minutes",
                "description": "Arcane vigor floods you: you gain 50 temporary hit points, advantage on weapon attacks, proficiency with all armor, shields, and weapons, two extra attacks (total up to three), +2 bonus to AC, and advantage on Strength checks and saves. You can’t cast spells while transformed; when the temp HP are gone, you must make a DC 15 Con save or suffer one level of exhaustion.",
                "classes": ["Wizard"]
            },
            {
                "name": "Transport via Plants",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "10 feet",
                "duration": "1 round",
                "description": "Choose a Large or larger living plant within range; it forms a magical link to another plant of the same kind anywhere on the same plane that you know. You and willing creatures can step into the first plant and emerge from the second using 5 feet of movement during the duration.",
                "classes": ["Druid"]
            },
            {
                "name": "True Seeing",
                "school": "Divination",
                "castingTime": "1 Action",
                "range": "Touch",
                "duration": "1 hour",
                "description": "A willing creature gains truesight to 120 feet, notices secret doors hidden by magic, sees into the Ethereal Plane, and automatically sees through normal and magical darkness, illusions, and invisibility.",
                "classes": ["Cleric", "Druid", "Wizard"]
            },
            {
                "name": "Wall of Ice",
                "school": "Evocation",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "You create a wall of ice up to ten 10-foot panels that are 1 foot thick (or a hemispherical dome). Each panel has AC 12 and 30 HP. A creature that moves through the wall for the first time on a turn or when the wall shatters takes 10d6 cold damage (Dex save for half).",
                "classes": ["Druid", "Wizard"]
            },
            {
                "name": "Wall of Thorns",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "120 feet",
                "duration": "Concentration, up to 10 minutes",
                "description": "A thick wall of spiny brush up to 60 feet long, 10 feet high, and 5 feet thick (or a ring) springs into being. The wall is difficult terrain and lightly obscures. A creature that enters the wall for the first time on a turn or starts its turn there makes a Dexterity save, taking 7d8 piercing damage on a failure, or half as much on a success.",
                "classes": ["Druid", "Ranger"]
            },
            {
                "name": "Wind Walk",
                "school": "Transmutation",
                "castingTime": "1 Minute",
                "range": "30 feet",
                "duration": "8 hours",
                "description": "You and up to ten willing creatures assume a gaseous, cloudlike form. While in this form, a creature has a flying speed of 300 feet, resistance to nonmagical damage, and can’t cast spells or attack. It can use its action to resume its normal form (which ends these benefits) or to revert to cloud form.",
                "classes": ["Druid"]
            },
            {
                "name": "Word of Recall",
                "school": "Conjuration",
                "castingTime": "1 Action",
                "range": "5 feet",
                "duration": "Instantaneous",
                "description": "You teleport yourself and up to five willing creatures within 5 feet to a previously designated sanctuary (a temple or similar consecrated site). The sanctuary must be on the same plane and be a location you established earlier with this spell.",
                "classes": ["Cleric"]
            }
        ]
    },
    {
        lvl: 7,
        spells: [
            { name: "Conjure Celestial", school: "Conjuration", castingTime: "1 Minute", range: "90 feet", duration: "Concentration, up to 1 hour", description: "You summon a celestial creature of CR 4 or lower (higher with upcasting). It appears in an unoccupied space, acts as your ally, and obeys your commands until reduced to 0 HP or when the spell ends.", classes: ["Cleric", "Paladin"] },
            { name: "Create Magen", school: "Transmutation", castingTime: "1 Hour", range: "Touch", duration: "Instantaneous", description: "You create a loyal magen construct using rare materials and part of your life force. The magen follows your verbal commands and serves indefinitely.", classes: ["Artificer", "Wizard"] },
            { name: "Crown of Stars", school: "Evocation", castingTime: "1 Action", range: "Self", duration: "1 hour", description: "Seven motes of starlight orbit your head. As a bonus action, you can fire one mote at a target within 120 feet, dealing radiant damage on a hit. The motes last until used or the spell ends.", classes: ["Wizard"] },
            { name: "Delayed Blast Fireball", school: "Evocation", castingTime: "1 Action", range: "150 feet", duration: "Concentration, up to 1 minute", description: "A glowing bead of fire grows stronger each round. When released or disrupted, it explodes in a 20-foot radius, dealing increasing fire damage based on how long you maintained concentration.", classes: ["Sorcerer", "Wizard"] },
            { name: "Divine Word", school: "Evocation", castingTime: "1 Bonus Action", range: "30 feet", duration: "Instantaneous", description: "You utter a holy word that affects creatures within range based on their current HP, potentially deafening, blinding, banishing, or destroying them outright.", classes: ["Cleric"] },
            { name: "Etherealness", school: "Transmutation", castingTime: "1 Action", range: "Self", duration: "Up to 8 hours", description: "You step into the Border Ethereal, moving through solid objects and seeing the Material Plane in shades of gray. You return when the spell ends or you end it early.", classes: ["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"] },
            { name: "Finger of Death", school: "Necromancy", castingTime: "1 Action", range: "60 feet", duration: "Instantaneous", description: "A beam of necrotic energy strikes a creature, dealing heavy damage on a failed Constitution save. A humanoid killed by this spell rises as a zombie under your control.", classes: ["Sorcerer", "Wizard"] },
            { name: "Fire Storm", school: "Evocation", castingTime: "1 Action", range: "150 feet", duration: "Instantaneous", description: "You create a storm of fire in up to ten connected 10-foot cubes. Creatures in the area must make a Dexterity save or take fire damage. The flames ignite flammable objects.", classes: ["Cleric", "Druid"] },
            { name: "Forcecage", school: "Evocation", castingTime: "1 Action", range: "100 feet", duration: "1 hour", description: "You create an invisible, cube-shaped prison of magical force. Nothing can enter or leave by physical or magical means except teleportation or planar travel.", classes: ["Wizard"] },
            { name: "Mirage Arcane", school: "Illusion", castingTime: "10 Minutes", range: "Sight", duration: "10 days", description: "You reshape terrain within sight, making it look, sound, and feel like a different landscape. The illusion is extremely convincing but not physically real.", classes: ["Wizard"] },
            { name: "Mordenkainen's Magnificent Mansion", school: "Conjuration", castingTime: "1 Minute", range: "300 feet", duration: "24 hours", description: "You conjure an extradimensional mansion with a grand entryway. It includes rooms, food, and servants that cater to your guests for the duration.", classes: ["Wizard"] },
            { name: "Mordenkainen's Sword", school: "Evocation", castingTime: "1 Action", range: "60 feet", duration: "Concentration, up to 1 minute", description: "You create a floating sword of force that strikes a target each round as a bonus action, dealing force damage on a hit.", classes: ["Wizard"] },
            { name: "Plane Shift", school: "Conjuration", castingTime: "1 Action", range: "Touch", duration: "Instantaneous", description: "You and up to eight willing creatures travel to another plane of existence. You can also attempt to banish an unwilling creature (Charisma save negates).", classes: ["Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"] },
            { name: "Power Word: Pain", school: "Enchantment", castingTime: "1 Action", range: "60 feet", duration: "Instantaneous", description: "You utter a word of torment. One creature with 100 HP or fewer is wracked with pain, incapacitated, and has disadvantage on attack rolls and ability checks until the spell ends.", classes: ["Sorcerer", "Wizard"] },
            { name: "Prismatic Spray", school: "Evocation", castingTime: "1 Action", range: "Self (60-foot cone)", duration: "Instantaneous", description: "Eight rays of colored light shoot from your hand. Each creature in the area is hit by one or more rays, each with different damage or effects such as petrification or banishment.", classes: ["Sorcerer", "Wizard"] },
            { name: "Project Image", school: "Illusion", castingTime: "1 Action", range: "500 miles", duration: "Concentration, up to 1 day", description: "You create an illusory duplicate of yourself that can appear anywhere within range. You can see, hear, and speak through the image as if you were there.", classes: ["Wizard"] },
            { name: "Regenerate", school: "Transmutation", castingTime: "1 Minute", range: "Touch", duration: "1 hour", description: "The target regains 4d8 + 15 hit points instantly and regrows lost body parts. For the next hour, it regains 1 HP at the start of each turn.", classes: ["Cleric", "Druid"] },
            { name: "Resurrection", school: "Necromancy", castingTime: "1 Hour", range: "Touch", duration: "Instantaneous", description: "You restore life to a creature that has been dead for no longer than a century. It regains missing body parts and cures curses, though revival takes a physical toll.", classes: ["Cleric"] },
            { name: "Reverse Gravity", school: "Transmutation", castingTime: "1 Action", range: "100 feet", duration: "Concentration, up to 1 minute", description: "You reverse gravity in a 50-foot-radius, 100-foot-high cylinder. Creatures and objects fall upward and remain suspended until the spell ends, then fall back down.", classes: ["Wizard"] },
            { name: "Sequester", school: "Transmutation", castingTime: "1 Action", range: "Touch", duration: "Until dispelled", description: "You hide a creature or object from detection. It becomes invisible, immune to divination, and a creature target is put into magical slumber until dispelled.", classes: ["Wizard"] },
            { name: "Simulacrum", school: "Illusion", castingTime: "12 hours", range: "Touch", duration: "Until dispelled", description: "You create a duplicate of a creature made of snow and ice. It obeys your commands, has half the original’s HP, and cannot regain HP. It lasts indefinitely unless destroyed.", classes: ["Wizard"] },
            { name: "Symbol", school: "Abjuration", castingTime: "1 Minute", range: "Touch", duration: "Until dispelled or triggered", description: "You inscribe a glyph that triggers when conditions you set are met, releasing effects such as fear, pain, sleep, or death. The symbol can remain dormant indefinitely.", classes: ["Cleric", "Wizard"] },
            { name: "Teleport", school: "Conjuration", castingTime: "1 Action", range: "10 feet", duration: "Instantaneous", description: "You and up to eight willing creatures teleport instantly to a known destination. Accuracy depends on your familiarity; unknown locations risk mishaps.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Temple of the Gods", school: "Conjuration", castingTime: "1 Hour", range: "120 feet", duration: "24 hours", description: "You conjure a holy or unholy temple that offers shelter and wards against chosen creature types. If cast daily for a year, it becomes permanent.", classes: ["Cleric"] },
            { name: "Wall of Fire", school: "Evocation", castingTime: "1 Action", range: "120 feet", duration: "Concentration, up to 1 minute", description: "You create a wall of fire up to 60 feet long. One side deals fire damage to creatures within 10 feet or passing through it (Dex save half).", classes: ["Druid", "Sorcerer", "Wizard"] },
            { name: "Whirlwind", school: "Evocation", castingTime: "1 Action", range: "300 feet", duration: "Concentration, up to 1 minute", description: "A 10-foot-radius, 30-foot-high vortex of air appears. Creatures in it must make a Strength save or take bludgeoning damage and may be restrained or flung into the air.", classes: ["Druid"] }
        ]
    },
    {
        lvl: 8,
        spells: [
            { name: "Abi-Dalzim's Horrid Wilting", school: "Necromancy", castingTime: "1 Action", range: "150 feet", duration: "Instantaneous", description: "You drain moisture from every creature in a 30-foot cube. Each must make a Con save, taking massive necrotic damage on a fail or half on success. Plants and water elementals take extra damage.", classes: ["Sorcerer", "Wizard"] },
            { name: "Animal Shapes", school: "Transmutation", castingTime: "1 Action", range: "30 feet", duration: "Concentration, up to 24 hours", description: "You transform willing creatures into beasts with CR equal to or less than the targets’ levels. You can change forms again as an action during the spell’s duration.", classes: ["Druid"] },
            { name: "Antimagic Field", school: "Abjuration", castingTime: "1 Action", range: "Self (10-foot radius sphere)", duration: "Concentration, up to 1 hour", description: "An invisible sphere surrounds you, suppressing all magic within it. Spells, magical items, and effects are nullified while inside the area.", classes: ["Cleric", "Wizard"] },
            { name: "Antipathy/Sympathy", school: "Enchantment", castingTime: "1 Hour", range: "60 feet", duration: "10 Days", description: "You enchant an area or object to either repel or attract creatures of a chosen type. Those affected must make a Wisdom save or be compelled to flee or approach.", classes: ["Cleric", "Wizard"] },
            { name: "Clone", school: "Necromancy", castingTime: "1 Hour", range: "Touch", duration: "Instantaneous", description: "You grow a duplicate of a creature as a safeguard against death. When the original dies, its soul transfers to the clone if both are on the same plane.", classes: ["Wizard"] },
            { name: "Control Weather", school: "Transmutation", castingTime: "10 Minutes", range: "Self (5 mile radius)", duration: "Concentration, up to 8 hours", description: "You change the weather conditions in a 5-mile radius area around you, gradually shifting wind, temperature, and precipitation to your chosen settings.", classes: ["Druid"] },
            { name: "Dominate Monster", school: "Enchantment", castingTime: "1 Action", range: "60 feet", duration: "Concentration, up to 1 hour", description: "You attempt to charm any creature you can see. On a failed Wisdom save, it is charmed and obeys your verbal commands until the spell ends or it is harmed.", classes: ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"] },
            { name: "Earthquake", school: "Evocation", castingTime: "1 Action", range: "500 feet", duration: "Concentration, up to 1 minute", description: "You create a massive tremor in a 100-foot radius area. Structures collapse, fissures open, and creatures must make Dex saves or fall prone or into cracks.", classes: ["Cleric", "Druid"] },
            { name: "Feeblemind", school: "Enchantment", castingTime: "1 Action", range: "150 feet", duration: "Instantaneous", description: "You blast a creature’s mind, reducing its Intelligence and Charisma to 1 on a failed Int save. It cannot cast spells, understand language, or communicate coherently.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Glibness", school: "Transmutation", castingTime: "1 Action", range: "Self", duration: "1 hour", description: "Every Charisma check you make is treated as a 15 or higher. Your speech cannot be magically detected as false for the duration.", classes: ["Bard"] },
            { name: "Holy Aura", school: "Abjuration", castingTime: "1 Action", range: "Self", duration: "Concentration, up to 1 minute", description: "You and allies in a 30-foot radius glow with divine light. They gain advantage on saves, attackers have disadvantage, and fiends or undead take radiant damage on hit.", classes: ["Cleric"] },
            { name: "Illusory Dragon", school: "Illusion", castingTime: "1 Action", range: "120 feet", duration: "Concentration, up to 1 minute", description: "You conjure a huge illusory dragon that breathes psychic energy and frightens nearby creatures. It moves and acts under your command each round.", classes: ["Wizard"] },
            { name: "Incendiary Cloud", school: "Conjuration", castingTime: "1 Action", range: "150 feet", duration: "Concentration, up to 1 minute", description: "A swirling cloud of smoke and fire fills a 20-foot radius. Creatures inside make Dex saves each round, taking fire damage on a fail or half on success.", classes: ["Sorcerer", "Wizard"] },
            { name: "Maze", school: "Conjuration", castingTime: "1 Action", range: "60 feet", duration: "Concentration, up to 10 minutes", description: "You banish a creature to a demiplane labyrinth. It must make an Intelligence check to escape. The spell ends if concentration is broken or it finds its way out.", classes: ["Wizard"] },
            { name: "Mighty Fortress", school: "Conjuration", castingTime: "1 Minute", range: "1 mile", duration: "Instantaneous", description: "You conjure a massive stone fortress with defensive walls, rooms, and servants. The structure is permanent until dispelled or destroyed.", classes: ["Wizard"] },
            { name: "Mind Blank", school: "Abjuration", castingTime: "1 Action", range: "Touch", duration: "24 hours", description: "You shield a creature’s mind from magical influence. It becomes immune to psychic damage, divination, and any effect that reads emotions or thoughts.", classes: ["Bard", "Wizard"] },
            { name: "Power Word: Stun", school: "Enchantment", castingTime: "1 Action", range: "60 feet", duration: "Instantaneous", description: "You speak a word of power to stun one creature with 150 HP or fewer. The target is stunned until it succeeds a Constitution save at the end of its turns.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Sunburst", school: "Evocation", castingTime: "1 Action", range: "150 feet", duration: "Instantaneous", description: "Brilliant sunlight flashes in a 60-foot radius sphere. Each creature must make a Con save or take radiant damage and be blinded. Undead and oozes have disadvantage.", classes: ["Cleric", "Druid"] },
            { name: "Telepathy", school: "Evocation", castingTime: "1 Action", range: "Unlimited", duration: "24 hours", description: "You create a telepathic link between yourself and one creature anywhere on the same plane. You and the target can communicate freely for the duration.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Tsunami", school: "Conjuration", castingTime: "1 Action", range: "Sight", duration: "Concentration, up to 6 rounds", description: "A massive wave rises and moves forward 50 feet per round. Creatures in its path make Strength saves or take bludgeoning damage and are swept along.", classes: ["Cleric", "Druid"] }
        ]
    },
    {
        lvl: 9,
        spells: [
            { name: "Astral Projection", school: "Evocation", castingTime: "1 Hour", range: "10 feet", duration: "Special", description: "You and up to eight willing creatures project your astral forms into the Astral Plane, leaving your bodies behind. If your silver cord is cut or the spell ends, you return to your body.", classes: ["Cleric", "Wizard"] },
            { name: "Blade of Disaster", school: "Conjuration", castingTime: "1 Bonus Action", range: "60 feet", duration: "Concentration, up to 1 minute", description: "You create a spinning blade of magical darkness. It makes melee spell attacks each turn, dealing force damage and critical hits on a 18–20 that deal quadruple damage.", classes: ["Sorcerer", "Wizard"] },
            { name: "Foresight", school: "Divination", castingTime: "1 Minute", range: "Touch", duration: "8 hours", description: "You grant a creature supernatural foresight. It cannot be surprised, has advantage on attack rolls, ability checks, and saving throws, and attackers have disadvantage against it.", classes: ["Bard", "Cleric", "Druid"] },
            { name: "Gate", school: "Conjuration", castingTime: "1 Action", range: "60 feet", duration: "Concentration, up to 1 minute", description: "You open a portal linking your location to another plane. You can call a specific creature through the gate, forcing it to appear if it is not unwilling.", classes: ["Cleric", "Wizard"] },
            { name: "Imprisonment", school: "Abjuration", castingTime: "1 Minute", range: "30 feet", duration: "Until dispelled", description: "You magically trap a creature using one of several forms (burial, slumber, binding, etc.). The creature is sealed until released by a specific condition or wish.", classes: ["Cleric", "Wizard"] },
            { name: "Invulnerability", school: "Abjuration", castingTime: "1 Action", range: "Self", duration: "Concentration, up to 10 minutes", description: "For the duration, you are immune to all damage. The spell ends early if you stop concentrating or it is dispelled.", classes: ["Cleric"] },
            { name: "Mass Heal", school: "Evocation", castingTime: "1 Action", range: "60 feet", duration: "Instantaneous", description: "A wave of healing energy restores up to 700 hit points divided as you choose among creatures within range, curing blindness, deafness, and disease.", classes: ["Cleric"] },
            { name: "Mass Polymorph", school: "Transmutation", castingTime: "1 Action", range: "120 feet", duration: "Concentration, up to 1 hour", description: "You transform any number of creatures into new forms, following the rules of Polymorph. Each target assumes the beast’s HP and abilities until the spell ends.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Meteor Swarm", school: "Evocation", castingTime: "1 Action", range: "1 mile", duration: "Instantaneous", description: "You hurl four blazing meteors that explode in massive fire and bludgeoning damage zones, dealing one of the most destructive effects in existence.", classes: ["Sorcerer", "Wizard"] },
            { name: "Power Word: Heal", school: "Evocation", castingTime: "1 Action", range: "Touch", duration: "Instantaneous", description: "You speak a word that restores a creature to full hit points and ends blindness, deafness, and paralysis. The spell also removes stun effects.", classes: ["Bard", "Cleric"] },
            { name: "Power Word: Kill", school: "Enchantment", castingTime: "1 Action", range: "60 feet", duration: "Instantaneous", description: "You utter a fatal word targeting one creature with 100 HP or fewer, instantly killing it without saving throw.", classes: ["Bard", "Sorcerer", "Wizard"] },
            { name: "Prismatic Wall", school: "Abjuration", castingTime: "1 Action", range: "60 feet", duration: "10 minutes", description: "A shimmering, multicolored wall appears. Each layer has a unique magical effect and must be destroyed or bypassed separately. Passing through all layers is nearly impossible.", classes: ["Sorcerer", "Wizard"] },
            { name: "Psychic Scream", school: "Enchantment", castingTime: "1 Action", range: "90 feet", duration: "Instantaneous", description: "You unleash a mental blast at up to ten creatures. Each must make an Int save or take psychic damage, be stunned, and their heads may explode upon death.", classes: ["Sorcerer", "Wizard"] },
            { name: "Ravenous Void", school: "Evocation", castingTime: "1 Action", range: "1,000 feet", duration: "Concentration, up to 1 minute", description: "You create a sphere of crushing gravity. Creatures and objects are pulled toward its center, taking force damage and being restrained if caught inside.", classes: ["Sorcerer", "Wizard"] },
            { name: "Shapechange", school: "Transmutation", castingTime: "1 Action", range: "Self", duration: "Concentration, up to 1 hour", description: "You transform into any creature you’ve seen, gaining its statistics except alignment and personality. You can change forms again as an action.", classes: ["Druid", "Wizard"] },
            { name: "Storm of Vengeance", school: "Conjuration", castingTime: "1 Action", range: "Sight", duration: "Concentration, up to 1 minute", description: "A storm forms in a 360-foot radius. Each round brings new effects—acid rain, lightning, thunder, hail—causing widespread elemental devastation.", classes: ["Druid"] },
            { name: "Time Ravage", school: "Necromancy", castingTime: "1 Action", range: "90 feet", duration: "Instantaneous", description: "You drain time from a creature, aging it to near death. On a failed Con save, it takes necrotic damage and suffers aging penalties until healed by Greater Restoration or Wish.", classes: ["Wizard"] },
            { name: "Time Stop", school: "Transmutation", castingTime: "1 Action", range: "Self", duration: "Instantaneous", description: "You briefly stop time, taking 1d4 + 1 turns in a row. The effect ends early if you affect any other creature or object not carried by you.", classes: ["Sorcerer", "Wizard"] },
            { name: "True Polymorph", school: "Transmutation", castingTime: "1 Action", range: "30 feet", duration: "Concentration, up to 1 hour", description: "You transform a creature or object into another form. If you concentrate for the full hour, the transformation becomes permanent.", classes: ["Bard", "Wizard"] },
            { name: "True Resurrection", school: "Necromancy", castingTime: "1 Hour", range: "Touch", duration: "Instantaneous", description: "You restore a creature to life regardless of how long it has been dead (up to 200 years) and even without a body, recreating one if necessary.", classes: ["Cleric"] },
            { name: "Weird", school: "Illusion", castingTime: "1 Action", range: "120 feet", duration: "Concentration, up to 1 minute", description: "You create terrifying phantasms that prey on the minds of creatures in a 30-foot radius. They make Wis saves or take psychic damage and become frightened.", classes: ["Wizard"] },
            { name: "Wish", school: "Conjuration", castingTime: "1 Action", range: "Self", duration: "Instantaneous", description: "The mightiest spell: you can duplicate any spell of 8th level or lower or make a reality-bending wish. Using it for anything beyond replication risks permanent loss of the ability.", classes: ["Sorcerer", "Wizard"] }
        ]
    }
]
