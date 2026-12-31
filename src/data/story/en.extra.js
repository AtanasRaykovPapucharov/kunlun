// Mythology, culture and the return to Baishui (merged over en.js)
export default {
  chapter8: 'Return to Baishui',

  insert: {
    start: [[1, `It was the fifteenth day of the first lunar month — the Lantern Festival, when people guess the riddles written on lanterns and eat sweet rice balls, round as the full moon, so that the family stays whole. All evening Yun had been writing riddles for the neighbours with the Four Treasures of the Study — brush, ink, paper and inkstone. The last one his master had dictated himself: “I am born of soot and water, yet I keep words longer than stone. What am I?” Yun had not guessed it.`]],
    river: [[3, `“Upstream the river changes its name,” Bai went on. “The old books call it the Weak Water. It rings Kunlun, and it is so weak it cannot carry even a feather on its back. Feathers sink, boats sink, the proud sink. Only those who weigh nothing cross.” And Yun felt the boat beneath them grow light as a leaf.`]],
    forest: [[-1, `Just before dawn, when the mist lay between the trees like spilled milk, Yun saw something else. A creature with the body of a deer, the tail of an ox and scales that shone like jade was walking across the clearing — and the grass did not bend beneath its hooves. A qilin. The old books say the qilin treads on nothing living and appears only when a just ruler is coming — or justice. When Yun blinked, there was only dew on the clearing.`]],
    t1: [[3, `Above the gate hung an inscription faded by the centuries: “Nine years facing the wall.” Yun knew the legend: Bodhidharma, the monk from the west, sat nine years in a cave facing the rock, until his shadow was printed into the stone. If a man can wait nine years, Yun thought, I can wait a day.`]],
    t2: [[1, `The herders below called the lake the Jade Pool. In the old legends Xiwangmu, the Queen Mother of the West, bathed here — she who lives on Kunlun among peaches that ripen once in three thousand years. They also said that white cranes carry the immortals on their backs, and the souls of the righteous up to heaven.`]],
    t3: [[1, `“Do you know about the woodcutter Wang Zhi?” the old man asked without looking up. “He stopped for a moment to watch a few boys playing Go in the mountains — and the boys were immortals. When the game was over, the handle of his axe had rotted away and there was no one left in his village he knew. A hundred years had passed. Time runs differently for the one who watches closely.”`]],
    t4: [[1, `Above the gate were painted the four guardians of the directions — the Azure Dragon of the east, the Vermilion Bird of the south, the Black Tortoise of the north and the White Tiger of the west. “We are the western gate of the world,” said Mo. “The White Tiger has guarded Kunlun since heaven was parted from earth. It guards it not with fury, but with vigilance.”`]],
    t5: [[1, `On the walls hung smoke-darkened scrolls of the Eight Immortals — Zhang Guolao riding his donkey backwards, He Xiangu with her lotus, Lü Dongbin with the sword that cuts not men but passions. “Lü Dongbin and I are old acquaintances,” said Granny Lü with a wink, and Yun never found out whether she was joking.`]],
    t6: [[3, `“Do you know where the trigrams come from?” Fang added. “Thousands of years ago the sage Fuxi saw a dragon-horse rise from the Yellow River with markings on its back. From them he drew the eight signs: heaven, earth, thunder, water, mountain, wind, fire, lake. The whole world in eight lines. And every one of them moves.”`]],
    summit: [[1, `Here, the old books said, was the earthly capital of the Lord of Heaven. From here flow the four rivers of the world, here grow trees with fruits of jade, and from here the immortals descend among men. Yun looked at the clouds beneath his feet and understood why the ancients believed this mountain could lead to the sky.`]]
  },

  nodes: {
    summit: { choices: ['Look toward the Jade Pool — a light is shining there'] },

    peach: {
      title: 'The Peach of Immortality',
      text: [
        `When the sun went down, the water of the little pool behind the temple began to glow like molten jade. Beside it stood a woman in a robe the colour of dawn, with a jade crown on her head and a leopard’s tail that trailed over the snow like silk. Behind her grew a tree with a single fruit on its branches — a peach as rosy as a child’s cheek. Bai fell to his knees. “Xiwangmu,” he whispered. “The Queen Mother of the West.”`,
        `“This peach ripens once in three thousand years,” she said, and her voice sounded like wind in bamboo. “Whoever eats it lives as long as the stars live. You will stay here among the cranes and clouds and never again know hunger, fear or anger. You have climbed this far. You have earned it.”`,
        `Yun looked at the peach. Then he looked east — at the tiny speck of light in the distance where, a year from now, on the night of lanterns, Zhao would raise a cup in his pavilion above the water.`
      ],
      choices: [
        'Bow, refuse the peach and go down to Baishui',
        'Accept the peach and stay among the immortals'
      ]
    },

    descent: {
      title: 'Back Down the River',
      text: [
        `The descent took the whole of spring and the whole of summer. Yun passed again through the Circle of Eight Directions, where blind Fang nodded to him without breaking his stride; through the inn of Granny Lü, who filled his gourd for the road; through Tiger Gate, where General Mo gave him a seal of passage; and past the lake, where Sister Qinghe stood on her post as though she had not moved all year.`,
        `Bai was waiting for him at the ford. This time the Weak Water carried their boat like a hand offering a cup of tea. “The weight is no longer in your sleeve,” said the old man. “You carry it in your heart, and there it sinks no boats.”`,
        `They reached Baishui at dusk on the fifteenth day of the first month — exactly a year after the night Yun had fled. A thousand lanterns swayed again above the canals. On the gate hung a faded poster with his face, now barely legible. No one recognised the running little scribe in the broad-shouldered pilgrim with the braid.`
      ],
      choices: ['Enter the town']
    },

    town_night: {
      title: 'The Night of Lanterns, a Year Later',
      text: [
        `The town smelled of sweet rice balls and the gunpowder of fireworks. Children ran with rabbit lanterns and fish lanterns, and on the bridge two old men argued over a riddle. Zhao’s pavilion above the water glowed like a palace: the Jade Tongue was giving a banquet for the magistrate, the salt merchants and the men of the Black Lotus.`,
        `In Sun’s teahouse, where Yun had carried scrolls on the night his master died, sat a modest old man in a grey robe. But under his sleeve Yun glimpsed a bronze seal with the one-horned xiezhi, the beast that butts the guilty — the mark of the imperial censors, who travel the provinces in disguise and test the honesty of officials.`,
        `Yun’s fists clenched on their own. The pavilion was a hundred paces away. The guards were drunk. One leap across the roofs, one tiger strike — and it could all be over tonight.`
      ],
      choices: [
        'Leap across the roofs to the pavilion and kill Zhao',
        'Sit down beside the old man in Sun’s teahouse'
      ]
    },

    censor: {
      title: 'The Censor',
      text: [
        `The old man was silent a long time over Wei’s silk. His fingers followed the lines — the deals, the accounts, the names. “The hand is genuine,” he said at last. “I knew Wei. He wrote like a man who could not lie even with a brush.”`,
        `“But the silk is not enough. Zhao will say it is the forgery of a fugitive and a murderer. I need a witness to say it to his face.” Then a giant with iron bracers stepped out of the shadow of the door. “I am the witness,” said the Iron Buffalo — and the cups on the tables rang.`,
        `For the first time the censor smiled. “Then let us go to a banquet.”`
      ],
      choices: ['Go to Zhao’s pavilion']
    },

    censor_alone: {
      title: 'The Censor',
      text: [
        `The old man was silent a long time over Wei’s silk. His fingers followed the lines — the deals, the accounts, the names. “The hand is genuine,” he said at last. “I knew Wei. He wrote like a man who could not lie even with a brush.”`,
        `“But the silk is not enough. Zhao will say it is the forgery of a fugitive and a murderer. And the only one who could have testified…” He gave Yun a searching look, and Yun lowered his eyes — the Iron Buffalo lay beneath the snows of Kunlun. “Then Zhao must give himself away. The Jade Tongue talks a great deal when he feels safe. Make him speak — in front of me.”`
      ],
      choices: ['Go to Zhao’s pavilion']
    },

    pavilion: {
      title: 'The Pavilion above the Water',
      text: [
        `Yun entered the pavilion not over the roof but through the main door — empty-handed and head bowed, like a pilgrim come to offer a gift. The music stopped. Zhao went pale, then smiled, smooth as ever. “The little scribe! Guards — the murderer of his master has come to us himself.”`,
        `Six men of the Black Lotus lunged at once. And then everything the mountain had taught him happened without thought: Huiming’s root, Qinghe’s wing, Zhang’s cloud, Mo’s claw, Granny Lü’s drunken step, Fang’s circle. He did not strike a single killing blow. Knives flew into the lake, men folded into one another like leaves, and the lanterns above them did not even tremble.`,
        `When it was quiet, Yun stood before Zhao with empty hands. “Tell everyone,” he said softly, “why Master Wei died.” The Jade Tongue opened his mouth — and for the first time the lie did not come. Behind Yun, among the guests, the grey old man pushed back his hood and raised the bronze seal.`
      ],
      choices: [
        'Step back and let the law finish it',
        'Strike Zhao down before the censor can speak'
      ]
    },

    end_ink: {
      title: 'Ink and Iron',
      text: [
        `That same night Yan Shuang found her brother in Zhao’s salt warehouse and carried him out in her arms while the lanterns burned behind her. Niu testified before the imperial censor in a voice that made the cups ring. And Master Wei’s silk spoke more clearly than any of them.`,
        `For the first time, the Jade Tongue was left without words. They led him north in chains, and the magistrate with the new ring went with him. The Black Lotus came apart like a paper lantern in the rain.`,
        `Li Yun rebuilt the workshop. Above the door he hung a board written in his own hand: “A full cup takes no tea.” In the mornings he taught the children of Baishui calligraphy; in the evenings, the horse stance. Yan Shuang taught the same children how to fall without getting hurt. They say that when he wrote, his brush moved like hands in tai chi — soft, effortless, unstoppable.`,
        `Every year, on the night of lanterns, he wrote a single riddle and hung it above the door: “I am born of soot and water, yet I keep words longer than stone.” The children always guessed it. Ink.`
      ]
    },

    end_justice: {
      title: 'Justice',
      text: [
        `The censor raised his seal, and the town guards, loyal to Zhao a moment before, knelt. Zhao and the magistrate were taken north. Master Wei’s silk was read aloud in the square before the temple of the town’s guardian god, and the people listened in silence.`,
        `But in the salt warehouse they found only empty chains — the boy Zhao had held hostage was gone, and with him every trace of the girl with the braid. Yun often thought of her. Of the sleeve that was tearing above the abyss. Of the choices we make in a moment and carry for a lifetime.`,
        `He rebuilt his master’s workshop and wrote above the door: “Repay injury with justice.” It was just. It was not enough. But, as Bai used to say, no one climbs a mountain in a single step.`
      ]
    },

    end_tiger: {
      title: 'The Way of the Tiger',
      text: [
        `The tiger’s strike is quick. It was over before the lanterns reached the stars. The Jade Tongue fell among his silk and jade, and his cups rolled into the lake.`,
        `But the law does not see reasons; it sees only hands. In the morning the wind tugged at a new sheet on the gates of Baishui, bearing Li Yun’s face — “murderer” — and this time the handwriting did not lie. Master Wei’s silk burned with the pavilion. The new lord of the Black Lotus was younger and crueller than Zhao.`,
        `Yun set off west again, but the Weak Water would not let him cross — the boat sank beneath his weight like a stone. A tiger that rages is a dead tiger — even while it still walks.`
      ]
    },

    end_cloud: {
      title: 'A Cloud over Kunlun',
      text: [
        `Yun ate the peach. Its sweetness was like the first breath after a long dive. His body filled with light, and the weight of the years — of anger, of fear, of grief for his master — evaporated like dew.`,
        `He stayed on the summit. He learned to brew tea like Bai, to speak with the cranes and to keep silent with the clouds. The years passed like snowfall and did not touch him. Pilgrims who reached the Temple of Empty Sky told of a hermit as still as the mountain, with eyes empty and clear as the sky above it.`,
        `Sometimes, very rarely, on the nights of lanterns, he looked east. Far below, Zhao was still smiling, and his master’s silk lay unread in the sleeve of an immortal. The peace of the mountain is real. But is it peace if it was bought with someone else’s silence?`
      ]
    }
  },

  scrolls: {
    kunlun: {
      name: 'Scroll of Kunlun',
      quote: 'The mound of Kunlun is the earthly capital of the Lord; eight hundred li on each side and ten thousand ren high.',
      source: 'Classic of Mountains and Seas (Shanhaijing)',
      lesson: 'Myth keeps the road to heaven, but the road runs through the earth and through the people on it.'
    }
  }
}
