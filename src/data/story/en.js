export default {
  chapters: [
    'The Night of Lanterns',
    'Temple of the Stone Root',
    'White Crane Lake',
    'Cloud Hand Hermitage',
    'Tiger Gate',
    'The Drunken Immortal',
    'Circle of Eight Directions',
    'Temple of Empty Sky'
  ],

  flags: {
    sparedYan: 'having spared Yan Shuang earlier'
  },

  nodes: {
    start: {
      title: 'The Night of Lanterns',
      text: [
        `The town of Baishui glowed like an upturned sky. A thousand paper lanterns swayed above the canals — red, peach, yellow as ripe quinces — and each one carried someone's wish up to the stars. Only Li Yun wished for nothing. At nineteen he had everything he thought he needed: a brush, ink and a teacher.`,
        `Master Wei, the finest calligrapher of the southern provinces, stood at the window watching the quay, where the boats of the Black Lotus were unloading salt that bore no imperial seal. Then he took from his chest a stick of ink, black as a moonless night, and slipped it into his apprentice's sleeve.`,
        `“Keep it safe. It is heavier than it looks.” His voice was calm, but his hand trembled. “Now take these scrolls to Sun's teahouse. And do not hurry back.”`
      ],
      choices: [
        'Ask the master why the ink stick is so heavy',
        'Bow in silence and go'
      ]
    },

    ask: {
      title: 'The Weight of Words',
      text: [
        `Master Wei smiled — for the first time in weeks. “Some words weigh more than stone, Yun. One day you will know which. Until then, simply do not drop it.”`,
        `He touched Yun's forehead with two fingers, as he always did when Yun wrote a character without a flaw. Yun did not know it was the last time.`
      ],
      choices: ['Set off for the teahouse']
    },

    murder: {
      title: 'Ink and Blood',
      text: [
        `When he returned, the workshop door hung open. Ink from the broken grinding stone had spread across the floor and looked black in the moonlight — until Yun stepped in it and understood it was not ink.`,
        `Master Wei lay among his scattered scrolls. From his chest rose the paper knife — Yun's knife, with Yun's own character carved into the handle.`,
        `Shouts burst outside: “Murderer! The apprentice has killed his master!” Through the window Yun saw torches, guards, and among them the smooth, smiling face of Lord Zhao, whom Baishui called the Jade Tongue, because every lie he told rang like the truth. Behind him stood the men of the Black Lotus.`
      ],
      choices: [
        'Grab the scroll-drying pole and fight',
        'Leap out of the back window onto the roofs',
        'Stay and tell the guards the truth'
      ]
    },

    fight: {
      title: 'A Lantern in the Wind',
      text: [
        `Yun swung once, twice — and the pole snapped in the first bandit's hand like a dry reed. Blows rained from everywhere. He did not know how to stand, how to breathe, how to fall. He knew only anger, and anger without skill is a lantern in the wind: it burns bright and goes out fast.`,
        `They threw him into the canal like a sack of refuse. The cold water closed his mouth and the current dragged him under the bridges, past the reflections of a thousand lanterns, far from the town.`
      ],
      choices: ['Let the current carry you']
    },

    roofs: {
      title: 'The Roofs of Baishui',
      text: [
        `The tiles sang under his feet. Yun ran along the ridges of the roofs, leaping the lantern ropes, while behind him the guards' arrows tore the paper moons one after another and sent them burning into the canals. One arrow grazed his shoulder.`,
        `The roofs ended above the river. Below flowed the Yellow Water — black, wide and indifferent. Yun drew a breath and jumped.`
      ],
      choices: ['Swim into the darkness']
    },

    cell: {
      title: 'The Lock and the Fishbone',
      text: [
        `The magistrate did not even look up from his abacus. Beneath his sleeve gleamed a new jade ring — the same green as Zhao's. “Tomorrow at dawn,” he said, and that was the whole sentence.`,
        `The cell smelled of mould and fear. In a corner an old man in a straw cape hummed a fisherman's song. Around midnight he rose, drew a fishbone from his beard and slid it into the lock.`,
        `“Locks are like people,” he whispered. “They open for the one who is not in a hurry.” Click. The door sighed. “Coming, little scribe? My boat won't wait.”`
      ],
      choices: ['Follow the old man']
    },

    river: {
      title: 'The Boatman',
      text: [
        `At dawn the boat slid upriver between limestone walls where monkeys shrieked at the mist. The old man in the straw cape — his name was Bai — rowed without hurry and without tiring, as if it were not he who moved the boat but the river itself that let him pass.`,
        `“You breathe like a hunted hare,” he said. “Sit. Put your palm below your navel. That is the dantian, the field of cinnabar. Breathe in as if drinking from a spring. Breathe out as if returning the water to the river.” Yun tried. For the first time since the night of lanterns his heart slowed.`,
        `“To the west, where the earth ends and the sky begins, lies Kunlun. The old ones say it is the highest mountain under heaven — the pillar that holds up the sky. There are temples on its slopes. They take in those who have nothing. And you, little scribe, have nothing — except a stick of ink.”`
      ],
      choices: [
        'Ask Bai why he is helping you',
        'Fall asleep to the rhythm of the oars'
      ]
    },

    foothills: {
      title: 'The Foothills',
      text: [
        `“Why are you helping me?” Yun had asked — or only dreamed that he asked. “Because water does not ask the stone why it stands in its way,” Bai had answered. He left him where the river was born from the glaciers and turned his boat without a farewell.`,
        `In the last village below the mountain, the wind tugged at a sheet of paper nailed to the gate. From it Yun's own face looked back at him: “Li Yun, murderer of his master. One hundred taels of silver.” The handwriting was beautiful. Yun knew it — it was the hand of Zhao's scribe.`,
        `Two roads parted before him: the broad pilgrim road, crowded with worshippers carrying incense and prayer flags, and a goat track that vanished into the black cedar forest.`
      ],
      choices: [
        'Blend in with the pilgrims',
        'Take the goat track through the forest'
      ]
    },

    pilgrims: {
      title: 'The Old Woman’s Basket',
      text: [
        `The pilgrims smelled of incense, sweat and hope. Ahead of Yun an old woman stumbled under her basket of millet, and without thinking he swung it onto his own back. She patted his arm and began telling him about her grandson, a soldier far away in the north.`,
        `At the checkpoint the guard studied his face, then the poster on the gate, then his face again. The old woman took his arm. “My son is a little slow, sir,” she said, “but he carries like an ox.” The guard laughed and waved them through.`,
        `Further up the road Yun understood something no teacher had ever told him: kindness is the best disguise, because it is not a disguise.`
      ],
      choices: ['Climb on to the first temple']
    },

    forest: {
      title: 'The Cedar Forest',
      text: [
        `Under the cedars it was dark even at noon. Night came quickly, and with it — the eyes. Yellow, unmoving, ten paces away. The leopard was in no hurry. Yun understood that if he ran, he would become prey.`,
        `He placed his palm below his navel, as Bai had taught him. In, as from a spring. Out, as into a river. His heart was a drum, then a drop, then silence. They looked at each other for a long time — the beast and the man who had stopped smelling of fear. Then the yellow eyes went out in the thicket.`,
        `When the moon rose, Yun saw the roof of the first temple above the treetops.`
      ],
      choices: ['Climb up to the temple']
    },

    t1: {
      title: 'Temple of the Stone Root',
      text: [
        `The temple had grown into the rock like an old tooth into a jaw. Before the gate a monk in a threadbare grey robe was sweeping leaves that the wind scattered again at once. He swept and swept again — without anger and without hope.`,
        `“I want to learn,” said Yun.`,
        `“The temple is full,” answered the monk — Huiming, as Yun would later learn — and went on sweeping.`
      ],
      choices: [
        'Sit down before the gate and wait',
        'Insist: you have nowhere else to go'
      ]
    },

    t1_proud: {
      title: 'The Full Cup',
      text: [
        `Huiming set aside his broom, invited him under the eaves and began to pour him tea. The cup filled. The monk kept pouring. Tea spilled over, ran across the table, dripped onto Yun's knees.`,
        `“Stop! The cup is full!”`,
        `“Like you,” said the monk. “You are full of anger, of fear, of what you think you know. How can I pour you anything before you empty your cup?”`,
        `Yun went out into the rain and sat before the gate. He sat there for three days.`
      ],
      choices: ['Wait for the third morning']
    },

    t1_trial: {
      title: 'The Horse Stance',
      text: [
        `The gate opened. Huiming led him into a courtyard where twenty novices stood as still as stone lions — knees bent, thighs level with the ground, backs straight as bamboo. On each thigh rested a bowl of water.`,
        `“Ma bu — the horse stance. Every style begins at the root. You stand until the evening bell. Spill the water and you begin again tomorrow.”`,
        `By noon Yun's legs were burning. By afternoon they trembled like strings. The monk walked off toward the kitchen, and only the wind remained in the courtyard.`
      ],
      choices: [
        'Stand. Just stand.',
        'Straighten up for a moment while no one is looking, and top up the spilled water'
      ]
    },

    t1_cheat: {
      title: 'Whom Did You Fool?',
      text: [
        `When Huiming returned, the bowl was full to the brim. The monk looked at the water, then at Yun's legs, which no longer trembled.`,
        `“You fooled the bowl,” he said quietly. “But the bowl is not your teacher. Whom did you train today?”`,
        `Shame is heavier than water. Yun sank back into the stance and did not rise until not only the evening bell had rung, but the night bell too.`
      ],
      choices: ['Greet the dawn in the stance']
    },

    t1_learn: {
      title: 'The Root',
      text: [
        `The bell rang. Yun did not feel himself stand — his legs seemed to have sent roots deep into the mountain, and now they tore free slowly, with pain and with strength. The water in the bowl had not spilled.`,
        `Through the following moons Huiming taught him the five stances, the long fist, how to strike from the ground and not from the shoulder. “Strength is not in the fist,” he would say. “The fist is only a messenger. Strength is in the root.”`,
        `When the trees turned yellow, the monk gave him a warm robe and pointed upward. “White Crane Lake. Tell Sister Qinghe your cup is empty. If she asks whether it is true — do not answer.”`
      ],
      choices: ['Set out for the lake']
    },

    t2: {
      title: 'White Crane Lake',
      text: [
        `The lake lay in the mountain's cupped hand, so still that the clouds seemed to bathe in it. Posts rose from the water — dozens of them, waist-high, slick with frost. On the farthest stood a woman on one leg, arms outspread, perfectly still. Birds flew around her as if she were a tree.`,
        `Sister Qinghe came down the posts as if descending a staircase. “Once Zhuangzi dreamed he was a butterfly,” she said by way of greeting. “He woke and did not know: was he a man who had dreamed of being a butterfly, or a butterfly dreaming it was a man? Who are you?”`,
        `Yun did not know. She pointed to the nearest post. “Stand until the crane lands beside you.”`
      ],
      choices: [
        'Fix your eyes on the far shore to keep your balance',
        'Look at nothing. Breathe from the dantian and become still'
      ]
    },

    t2_fall: {
      title: 'The Shore Is Not Yours',
      text: [
        `The shore was steady. The shore was certain. The shore was far away. Yun clung to it with his eyes — and the harder he clung, the more the post swayed beneath his foot. The icy water received him with a splash.`,
        `Qinghe was laughing as she held out a pole. “The shore was never yours. Balance is not something you hold on to. It is something you let go.”`
      ],
      choices: ['Climb back onto the post']
    },

    t2_learn: {
      title: 'The Crane’s Wings',
      text: [
        `His breath grew slow as a tide. He stopped being a man on a post and became the post, then the water, then nothing. Somewhere in that nothing came the sound of wings. A white crane landed on the next post, drew up one leg and closed its eyes.`,
        `Qinghe taught him to stand like the crane, to strike like its beak and to deflect like its wing. She taught him that a soft knee holds better than a stiff one, and that an empty gaze sees more than a fixed one.`,
        `“Higher up, the clouds live on the ground,” she said when they parted. “There old Zhang will teach you to be a cloud. If he does not teach you to lose first.”`
      ],
      choices: ['Climb toward the clouds']
    },

    t3: {
      title: 'Cloud Hand Hermitage',
      text: [
        `The hermitage hung above an abyss, and clouds drifted through its courtyard like slow white oxen. Beneath a pine an old man with a beard to his belt was playing Go against himself — and seemed to be losing.`,
        `“Zhang,” he said without looking up. “Come. Put your wrist against mine. Now push me.” His wrist was light as down and heavy as a mountain at the same time.`
      ],
      choices: [
        'Push with all your strength',
        'Do not push. Follow his movement'
      ]
    },

    t3_push: {
      title: 'The Harder You Push',
      text: [
        `Yun pushed. The old man's wrist bent like a willow branch, his body turned half a span — and Yun flew past him, across the courtyard, into the deep snow beneath the pine.`,
        `“The harder you push, the farther you fly,” said Zhang, placing a stone on the board. “You play against me. I play with you. That is why you fall and I do not.”`
      ],
      choices: ['Get up and try again']
    },

    t3_learn: {
      title: 'Water and Stone',
      text: [
        `When Yun stopped pushing, their hands began to circle — his followed, the old man's led, then the other way round, until Yun could no longer tell whose was whose. They were like two clouds that merge and part without hurting each other.`,
        `“Nothing under heaven is softer or weaker than water,” Zhang would quote old Laozi as he taught him the slow forms, “yet nothing surpasses it in overcoming the hard.” Through the winter Yun learned the eight forces of tai chi and understood that the hardest movement of all is to do nothing at the right moment.`,
        `One moonless night every dog in the hermitage fell silent at once.`
      ],
      choices: ['Step out onto the terrace']
    },

    ambush: {
      title: 'The Braid in the Dark',
      text: [
        `She dropped from the roof without a sound — a girl his own age, with a black braid long as a whip and a black lotus embroidered on her sleeve. A thin knife glinted in her hand. “Yan Shuang,” she said. “Zhao sends his regards. And a request: the ink stick.”`,
        `She attacked like a flame — fast, from everywhere, without pause. But Yun was no longer a lantern in the wind. He yielded, circled, deflected, and her knife cut only air and cloud. One false step, an icy edge — and she slid toward the abyss. At the last instant her fingers caught his sleeve.`,
        `The cloth was tearing. Beneath her lay a thousand feet of nothing.`
      ],
      choices: ['Pull her back', 'Let her go']
    },

    spare: {
      title: 'The Black Lotus',
      text: [
        `He pulled her up. They fell into the snow, gasping, and for a long time neither spoke. Then she said, without looking at him: “Zhao is holding my brother. He is eight. If I go back without the ink…” She did not finish.`,
        `When Yun turned, there was only a token of black lacquer with a carved lotus lying on the snow beside him. Her tracks led downward and vanished into the clouds.`
      ],
      choices: ['Pocket the token and climb on']
    },

    letgo: {
      title: 'Silence',
      text: [
        `He opened his fingers. He heard no cry. The abyss was so deep it swallowed even the sound.`,
        `He stood at the edge for a long time. In his palm only the red tie from her braid remained. He had survived. He had won. Why, then, did he feel as though he were the one who had fallen?`
      ],
      choices: ['Climb on before dawn']
    },

    t4: {
      title: 'Tiger Gate',
      text: [
        `The Temple of the Tiger looked less like a temple than a fortress: walls of black stone, arrow slits, and in the yard old soldiers striking wooden dummies with a rhythm truer than a drum. They were led by a one-eyed man with hands like oak roots — General Mo, who had once fought on the northern frontier and later hung his sword upon the altar.`,
        `Mo heard him out and tossed a scroll before him. “This came up from the valley yesterday.” It was a proclamation in the same beautiful hand: the house of the calligrapher Wei had been burned by order of the honourable Lord Zhao, “to wipe away the stain of the murder”. The master's scrolls, his brushes, forty years of work — ash.`,
        `Something in Yun's chest roared.`
      ],
      choices: [
        'Strike the bronze bell with all your might',
        'Take a breath and ask Mo how one fights a man like Zhao'
      ]
    },

    t4_rage: {
      title: 'Fire in Your Own House',
      text: [
        `His fist met the bronze. The bell groaned, low and long, and Yun's knuckles cracked like kindling. The pain brought him to his knees.`,
        `Mo did not move. “A tiger that rages is a dead tiger. Anger is a fire lit in your own house — it burns you first.” He crouched and set the broken fingers with a single movement. “Now I will teach you to strike. But first you will learn not to.”`
      ],
      choices: ['Learn']
    },

    t4_learn: {
      title: 'The Tiger’s Claw',
      text: [
        `Mo taught him the tiger claw — fingers curled like hooks, the blow rising from the heel, passing through the waist and leaving through the palm. He taught him the low stances of the southern style and the roaring exhale that freezes an opponent. But most of all he spoke about measure.`,
        `“Confucius said: repay kindness with kindness, and injury with justice. Not with injury, little scribe. With justice.” And in the evenings, over the maps of his old battles, he repeated Sunzi: “Know the enemy and know yourself, and in a hundred battles you will never be in peril.”`,
        `“Do you know yourself?” he asked him once. “Do you know what you will do when you stand before Zhao?” Yun did not answer. He did not know yet.`
      ],
      choices: ['Go on toward the snows']
    },

    t5: {
      title: 'The Inn of the Drunken Immortal',
      text: [
        `Above the snowline, where no grass grows any more, Yun found a house that stood crooked, as if it too had been drinking. Laughter spilled from inside. An old woman with ruddy cheeks and a wine gourd at her belt was dancing between the tables, tottering, stumbling — and never spilling a single drop.`,
        `“Granny Lü!” she announced, and hurled the gourd straight at his head. “Catch it without dropping it and I'll teach you. Drop it and you wash dishes till spring.”`
      ],
      choices: [
        'Calculate its path and reach precisely',
        'Laugh and sway along with her'
      ]
    },

    t5_stiff: {
      title: 'Cook Ding',
      text: [
        `Yun calculated everything — the angle, the speed, the moment. He reached precisely. The gourd slipped between his fingers, bounced off his shoulder and landed in Granny Lü's hands without her even looking.`,
        `“Do you know about Cook Ding?” she asked, handing him the dishcloth. “Nineteen years he carved oxen with the same knife, and the blade stayed sharp as new. Why? He didn't cut. He followed the spaces between the joints. You hack at bone, boy. That's why you're so tired.”`
      ],
      choices: ['Wash the dishes — and watch her dance']
    },

    t5_learn: {
      title: 'The Drunken Fist',
      text: [
        `Yun laughed — for the first time since the night of lanterns — and the laughter unlocked something in his knees. He swayed, the gourd flew past his ear, he spun like a drunkard around it and it landed in his palm as if coming home.`,
        `All winter Granny Lü taught him to fall without falling, to strike while seeming to stumble, to be as unpredictable as the mountain wind. “Form is a raft,” she would say. “Once you've crossed the river, you leave it on the bank. Only a fool keeps dragging it up the hill.”`,
        `On the last night a blizzard buried the pass. “It'll blow over in three days,” said Granny Lü. But who knew what was happening down in Baishui?`
      ],
      choices: [
        'Wait for the storm to die down',
        'Set out through the blizzard tonight'
      ]
    },

    t6: {
      title: 'Circle of Eight Directions',
      text: [
        `On the last terrace below the summit, where the air was so thin that every thought weighed something, a circle had been worn into the rock — ankle-deep, polished by centuries of footsteps. Along it walked a blind man with white eyes, his hands stretched toward the centre as if holding an invisible ball of light.`,
        `“Fang,” he said before Yun had spoken. “You walk like a man carrying something heavy in his sleeve. Come. Walk with me.”`,
        `“The Book of Changes teaches,” said Fang as they walked, “that nothing stands still. Heaven becomes earth, water becomes fire, the strong become weak. The eight trigrams turn like a wheel. Whoever stands in the centre is crushed. Whoever walks the circle survives.”`
      ],
      choices: ['Walk until your feet forget they are walking']
    },

    t6_learn: {
      title: 'The Wheel',
      text: [
        `They walked for days. Yun learned the mud-wading step that glides over the ground as if over ice, the palm change in which the body coils like a snake around a pillar, and what Fang called “seeing with your back”.`,
        `One morning Fang stopped mid-stride. “We have guests,” he said. “Five. One of them is heavy as a bull.” Yun looked down the slope and saw dark figures on the snow. In front walked a giant with iron bracers.`
      ],
      choices: ['Meet them']
    },

    duel: {
      title: 'The Iron Buffalo',
      text: [
        `Niu, called the Iron Buffalo, was the strongest man in the Black Lotus. It was said he had once stopped a loaded cart with his shoulder. Now he halted at the edge of the circle and grinned. “The ink, little scribe. And maybe I'll throw you off the cliff alive.”`,
        `His four men began to surround them. Fang stood still as a pillar. Yun felt everything he had learned — the root, the wing, the cloud, the claw, the drunken step, the wheel — gather inside him like rivers into the sea.`
      ],
      choices: [
        'Take root and meet him head-on with the tiger claw',
        'Walk the circle and turn his strength against him',
        'Raise the black lotus token',
        'Strike to kill before he strikes you'
      ]
    },

    duel_win: {
      title: 'The Buffalo’s Confession',
      text: [
        `Niu fell in the snow and did not get up. Yun stood over him with his claw raised and felt the blow — the deadly one, the easy one — waiting only for a signal.`,
        `He did not give it.`,
        `The giant stared at the sky for a long time. Then he spoke, as if the words weighed as much as he did: “Old Wei… refused to forge the salt ledgers. Zhao sold the empire its salt twice — once to the treasury, once on the black market. Wei knew everything. He wrote it down somewhere. That is why Zhao…” He closed his eyes. “Kill me if you want. I deserve it.”`,
        `Yun held out his hand.`
      ],
      choices: ['Climb to the summit']
    },

    duel_yan: {
      title: 'The Lotus Returns',
      text: [
        `Yun raised the black token high. A moment later a shadow with a long braid dropped from the rocks above. Yan Shuang fell among Niu's men like a hawk among hens, and the two of them stood back to back — she quick as a flame, he soft as water. A few breaths later the four lay in the snow, and the Iron Buffalo knelt at the centre of the circle.`,
        `“My brother,” Shuang said, breathless. “I found out where they keep him. Help me — and I'll help you bring Zhao down.”`,
        `Niu raised his head. “Wei refused to forge the salt ledgers,” he said. “That is why he died. I will testify, if you let me live.”`
      ],
      choices: ['Climb to the summit together']
    },

    duel_dark: {
      title: 'The Closed Door',
      text: [
        `The blow was fast, precise and final. The Iron Buffalo slumped and moved no more. His men fled down the slope, leaving red tracks in the snow.`,
        `Fang was silent for a long time. Then he said: “You closed a door you needed. He knew the truth, boy. Now it is locked inside a cold body.” Yun looked at his hands. They were strong. They were fast. And they did not belong to him.`
      ],
      choices: ['Climb to the summit alone']
    },

    summit: {
      title: 'Temple of Empty Sky',
      text: [
        `The last temple had no walls. Four pillars of white stone, a roof beyond which the sky began, and beneath it — nothing. No altar, no statue, no teacher. Only the wind, and far below, the world, small as a map: rivers like threads, towns like grains of millet, and somewhere beyond it all — Baishui.`,
        `By the hearth sat Bai, the boatman, pouring tea. “It took you less time than it took me,” he said. Yun was not surprised; at this height nothing surprises. “Wei was my sworn brother. He sent you to me, and I sent you to the mountain. Now take the weight out of your sleeve.”`,
        `Yun drew out the ink stick he had carried through forests, lakes, clouds and snows, and broke it. Inside, rolled into a thin scroll, was silk covered in his master's small, perfect hand: every deal Zhao had made, every forged account, every bribed magistrate. Some words weigh more than stone.`,
        `“Now you know all the styles,” said Bai. “And the last one: the style without style. Wu wei — action without force, like water that does not fight the stone but simply reaches the sea. The question is what you will do with it.”`
      ],
      choices: [
        'Go down to Baishui and kill Zhao',
        'Go down and deliver the silk to the imperial censor',
        'Stay on the mountain. The world below is no longer yours'
      ]
    },

    end_ink: {
      title: 'Ink and Iron',
      text: [
        `They came down with the spring: the scribe, the girl with the braid and the giant with the iron bracers, walking behind them like a repentant bull. Yan Shuang found her brother in Zhao's salt warehouse and carried him out in her arms. Niu testified before the imperial censor in a voice that made the cups ring. And Master Wei's silk spoke more clearly than any of them.`,
        `For the first time, the Jade Tongue found no words. They led him north in chains, and the magistrate with the new ring went with him.`,
        `Li Yun rebuilt the workshop. Above the door he hung a board written in his own hand: “A full cup takes no tea.” In the mornings he taught the children of Baishui calligraphy; in the evenings, the horse stance. Yan Shuang taught the same children how to fall without getting hurt. They say that when he wrote, his brush moved like hands in tai chi — soft, effortless, unstoppable.`,
        `Sometimes, on the night of lanterns, he climbed onto the roof and looked west, where the white peak vanished into the sky. And he wished for nothing. He already had everything.`
      ],
      choices: []
    },

    end_justice: {
      title: 'Justice',
      text: [
        `He came down alone. The road down is longer than the road up — so say all who have walked it. For half a year Yun carried the silk from door to door, through courts where justice waits in line behind the bribe, past clerks who did not wish to see, until at last an old censor with tired eyes read it to the end.`,
        `Zhao was condemned. But in the salt warehouse they found only empty chains — the boy Zhao had held hostage was gone, and with him every trace of the girl with the braid. Yun often thought of her. Of the sleeve that was tearing. Of the choices we make in a moment and carry for a lifetime.`,
        `He rebuilt his master's workshop and wrote above the door: “Repay injury with justice.” It was just. It was not enough. But, as Bai used to say, no one climbs a mountain in a single step.`
      ],
      choices: []
    },

    end_tiger: {
      title: 'The Way of the Tiger',
      text: [
        `He entered Baishui on the night of lanterns, exactly a year after he had fled it. He passed through the guards like wind through reeds. He found Zhao in his pavilion above the water, among silk and jade, and for the first time in his life the Jade Tongue was left without words.`,
        `The tiger's strike is quick. It was over before the lanterns reached the stars.`,
        `In the morning the wind tugged at a new sheet on the gates of Baishui, bearing Li Yun's face — “murderer” — and this time the handwriting did not lie. Master Wei's silk burned with the pavilion. The new lord of the Black Lotus was younger and crueller than Zhao. Yun set off west again, but the mountain would not let him climb a second time. A tiger that rages is a dead tiger — even while it still walks.`
      ],
      choices: []
    },

    end_cloud: {
      title: 'A Cloud over Kunlun',
      text: [
        `Yun threw the silk into the hearth. He watched the flame devour his master's lines one after another, watched the names of the bribed magistrates become ash, and the ash become wind.`,
        `He stayed on the summit. He learned to brew tea like Bai, to speak with the cranes and to keep silent with the clouds. The years passed like snowfall. Pilgrims who reached the Temple of Empty Sky told of a hermit as still as the mountain, with eyes empty and clear as the sky above it.`,
        `Sometimes, very rarely, on the nights of lanterns, he looked east. Far below, Zhao was still smiling, and some other apprentice was learning calligraphy from a teacher who knew too much. The peace of the mountain is real. But is it peace if it was bought with someone else's silence?`
      ],
      choices: []
    },

    end_fall: {
      title: 'The White Silence',
      text: [
        `The cold came quietly, like a guest who does not knock. Yun's legs stopped obeying him, then his hands, then his thoughts. He sat down in the snow “just for a moment”, and the snow covered him tenderly, like a mother tucking in a child.`,
        `The mountain is not cruel. It simply does not forgive those who climb it with more anger than breath.`
      ],
      choices: []
    }
  },

  scrolls: {
    water: {
      name: 'Scroll of Water',
      quote: 'The highest good is like water. Water benefits all things without contending, and settles in the places people scorn.',
      source: 'Laozi, Daodejing, 8',
      lesson: 'Help without fighting for reward. The low place is often the strongest.'
    },
    emptycup: {
      name: 'Scroll of the Empty Cup',
      quote: 'How can I pour you tea before you empty your cup?',
      source: 'Chan (Zen) parable',
      lesson: 'Learning begins where “I already know” ends.'
    },
    butterfly: {
      name: 'Scroll of the Butterfly',
      quote: 'I dreamed I was a butterfly. Now I do not know whether I dreamed the butterfly or the butterfly dreams me.',
      source: 'Zhuangzi, chapter 2',
      lesson: 'Do not cling to a single picture of yourself. Balance lies in letting go.'
    },
    soft: {
      name: 'Scroll of Softness',
      quote: 'Nothing under heaven is softer or weaker than water, yet nothing surpasses it in overcoming the hard.',
      source: 'Laozi, Daodejing, 78',
      lesson: 'Do not meet force with force. Follow it, divert it, return it.'
    },
    justice: {
      name: 'Scroll of Justice',
      quote: 'Repay injury with justice, and kindness with kindness.',
      source: 'Confucius, Analects, 14.34',
      lesson: 'Revenge and justice walk different roads, even when they seek the same man.'
    },
    cookding: {
      name: 'Scroll of Cook Ding',
      quote: 'The blade follows the spaces between the joints, and so it never grows dull.',
      source: 'Zhuangzi, chapter 3',
      lesson: 'Do not hack at the bones of life. Find its natural openings.'
    },
    change: {
      name: 'Scroll of Change',
      quote: 'When a thing reaches its limit, it changes; changing, it flows; flowing, it endures.',
      source: 'Book of Changes (Yijing), Great Commentary',
      lesson: 'Do not stand in the eye of the storm. Move with it.'
    },
    wuwei: {
      name: 'Scroll of Non-Action',
      quote: 'The Dao never acts, and yet nothing is left undone.',
      source: 'Laozi, Daodejing, 37',
      lesson: 'The strongest action is the one that holds no violence.'
    }
  },

  endings: {
    ink: { name: 'Ink and Iron', epigraph: 'The enemy you spared became a friend, and the truth proved stronger than a sword.' },
    justice: { name: 'Justice', epigraph: 'Justice prevailed, but one sleeve stayed torn for ever.' },
    cloud: { name: 'A Cloud over Kunlun', epigraph: 'Peace bought with someone else’s silence.' },
    tiger: { name: 'The Way of the Tiger', epigraph: 'Revenge is a fire in your own house.' },
    fall: { name: 'The White Silence', epigraph: 'The mountain does not forgive those who climb it with more anger than breath.' }
  }
}
