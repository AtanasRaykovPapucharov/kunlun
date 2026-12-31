// „Речник на Изтока“ — understanding the culture behind the story.
// Each entry is unlocked the first time the reader reaches its scene (node) and stays
// unlocked across runs. Shown under the story text and collected on the Progress page.

export const LORE = [
  { id: 'lantern', hanzi: '元宵', pinyin: 'Yuánxiāo jié', node: 'start' },
  { id: 'wenfang', hanzi: '文房四宝', pinyin: 'wénfáng sìbǎo', node: 'start' },
  { id: 'kunlun', hanzi: '昆仑', pinyin: 'Kūnlún', node: 'river' },
  { id: 'ruoshui', hanzi: '弱水', pinyin: 'ruòshuǐ', node: 'river' },
  { id: 'dantian', hanzi: '丹田', pinyin: 'dāntián', node: 'river' },
  { id: 'qilin', hanzi: '麒麟', pinyin: 'qílín', node: 'forest' },
  { id: 'qi', hanzi: '气', pinyin: 'qì', node: 'roofs' },
  { id: 'damo', hanzi: '达摩', pinyin: 'Dámó', node: 't1' },
  { id: 'xiwangmu', hanzi: '西王母', pinyin: 'Xīwángmǔ', node: 't2' },
  { id: 'zhuangzi', hanzi: '庄子', pinyin: 'Zhuāngzǐ', node: 't2' },
  { id: 'weiqi', hanzi: '围棋', pinyin: 'wéiqí', node: 't3' },
  { id: 'sixiang', hanzi: '四象', pinyin: 'sìxiàng', node: 't4' },
  { id: 'confucius', hanzi: '孔子', pinyin: 'Kǒngzǐ', node: 't4_learn' },
  { id: 'sunzi', hanzi: '孙子', pinyin: 'Sūnzǐ', node: 't4_learn' },
  { id: 'baxian', hanzi: '八仙', pinyin: 'Bāxiān', node: 't5' },
  { id: 'bagua', hanzi: '八卦', pinyin: 'bāguà', node: 't6' },
  { id: 'wuwei', hanzi: '无为', pinyin: 'wúwéi', node: 'summit' },
  { id: 'pantao', hanzi: '蟠桃', pinyin: 'pántáo', node: 'peach' },
  { id: 'xiezhi', hanzi: '獬豸', pinyin: 'xièzhì', node: 'town_night', plain: true } // 獬 is missing from the brush font
]

export const LORE_BY_NODE = LORE.reduce((m, e) => { (m[e.node] ||= []).push(e.id); return m }, {})

export const LORE_TEXT = {
  bg: {
    title: 'Речник на Изтока',
    hint: 'Понятия от китайската култура, които срещаш по пътя. Докосни, за да прочетеш.',
    scene: 'В тази сцена',
    locked: 'Още не е открито',
    entries: {
      lantern: { name: 'Празникът на фенерите', text: 'Петнайсетият ден на първия лунен месец — първото пълнолуние на годината, което затваря празниците на Новата година. Улиците се изпълват с фенери, по тях се окачват гатанки, а семействата ядат юансяо — сладки оризови топчета, кръгли като луната.' },
      wenfang: { name: 'Четирите съкровища на кабинета', text: 'Четката, туш-пръчката, хартията и камъкът за триене на туш — четирите вещи на всеки учен и калиграф. В Китай почеркът се смята за огледало на характера, затова с тях се работи бавно и с уважение.' },
      kunlun: { name: 'Кунлун', text: 'В митовете — осът на света, който свързва земята с небето: обиталище на безсмъртните и на Си Уанму, Царицата-майка на Запада. Кунлун е и истинска планинска верига между Тибет и Синдзян, дълга около 3000 км.' },
      ruoshui: { name: 'Слабата вода', text: 'Митична река, която опасва Кунлун. Водата ѝ е толкова „слаба“, че не носи дори перце — нито лодка, нито плувец могат да я преминат. Затова до безсмъртните се стига не с сила, а с мъдрост.' },
      dantian: { name: 'Даньтиен', text: '„Цинобърено поле“ — точка на около три пръста под пъпа, където според даоистката вътрешна алхимия и цигун се събира и пази жизнената сила. Дишането „в корема“ в бойните изкуства означава дишане към даньтиен.' },
      qilin: { name: 'Цилин', text: 'Благовещо същество с тяло на елен, люспи и един рог. Казват, че стъпва, без да мачка тревата, и се появява само при раждането или смъртта на мъдрец — според легендата майката на Конфуций го видяла, преди той да се роди.' },
      qi: { name: 'Ци', text: 'Дъхът и жизнената сила на всичко живо. Цигун („труд с ци“) е изкуството да я събираш и насочваш чрез дишане, внимание и бавни движения — основата, на която стъпват всички стилове ушу.' },
      damo: { name: 'Бодхидхарма', text: 'Индийски монах от V–VI век, почитан като основател на чан-будизма (дзен) в манастира Шаолин. Легендата разказва, че девет години медитирал срещу стена в пещера и дал на монасите упражнения за тялото — началото на шаолинското кунгфу.' },
      xiwangmu: { name: 'Си Уанму, Царицата-майка на Запада', text: 'Богинята на Кунлун, пазителка на прасковите на безсмъртието. На брега на своето Нефритено езеро тя дава пиршества за боговете. В най-ранните текстове е страховита — с опашка на леопард и зъби на тигър; по-късно става величествена императрица.' },
      zhuangzi: { name: 'Джуан Дзъ', text: 'Даоистки мъдрец от IV век пр.н.е. Най-известната му притча: сънувал, че е пеперуда, и като се събудил, вече не знаел дали е Джуан Дзъ, сънувал пеперуда, или пеперуда, която сънува, че е Джуан Дзъ.' },
      weiqi: { name: 'Вейци (гó)', text: 'Древна игра с черни и бели камъчета върху дъска 19 × 19. Правилата са прости, а възможните партии са повече от атомите във Вселената. Легендата за дърваря Уан Джъ: загледал се в игра на безсмъртни момчета и когато я довършили, дръжката на брадвата му била изгнила — в света долу били минали векове.' },
      sixiang: { name: 'Четирите символа', text: 'Пазителите на четирите посоки на небето: Лазурният дракон на изток, Червената птица на юг, Белият тигър на запад и Черната костенурка (със змия) на север. Всеки владее седем съзвездия и един сезон.' },
      confucius: { name: 'Конфуций', text: 'Кун Дзъ (551–479 г. пр.н.е.), учител, чиито мисли учениците му записали в „Беседи и съждения“. Учи за човечността (жън), ритуала и благородния човек, който се усъвършенства всеки ден — „да учиш и навреме да повтаряш — не е ли радост?“.' },
      sunzi: { name: 'Сун Дзъ', text: 'Пълководец, на когото се приписва „Изкуството на войната“ (около V век пр.н.е.). Най-цитираната му мисъл: „Да покориш врага без битка — това е върхът на умението.“ Затова бойните майстори учат първо да не воюват.' },
      baxian: { name: 'Осемте безсмъртни', text: 'Осем даоистки безсмъртни — сред тях Лю Дунбин с меча, Хъ Сиенгу с лотоса и куцият Ли Тиегуай с тиквата. Поговорката „Осемте безсмъртни прекосяват морето — всеки показва своята сила“ значи, че всеки решава задачата по своя начин.' },
      bagua: { name: 'Осемте триграми', text: 'Осем знака от по три цели (ян) или прекъснати (ин) линии — небе, земя, гръм, вода, планина, вятър, огън и езеро. Приписват се на древния мъдрец Фу Си и стоят в основата на „Книгата на промените“. Багуаджан е стил, в който бойците обикалят в кръг като тях.' },
      wuwei: { name: 'У-уей', text: '„Недеяне“ — не бездействие, а действие без насилие и без излишно усилие, в съгласие с хода на нещата. Като водата, казва Лао Дзъ: най-меката на света, тя побеждава най-твърдото.' },
      pantao: { name: 'Прасковите на безсмъртието', text: 'Растат в градината на Царицата-майка на Запада и зреят веднъж на три хиляди години; който ги вкуси, живее вечно. В „Пътуване на запад“ Царят на маймуните ги изяжда тайно и разгневява небето.' },
      xiezhi: { name: 'Сиджъ', text: 'Еднорого същество, което различава правото от неправото и мушка с рога си виновния. Затова бил знак на правосъдието: при династиите Мин и Цин цензорите, следили за честността на чиновниците, носели сиджъ на одеждите си.' }
    }
  },
  en: {
    title: 'Lexicon of the East',
    hint: 'Pieces of Chinese culture you meet along the way. Tap one to read it.',
    scene: 'In this scene',
    locked: 'Not yet found',
    entries: {
      lantern: { name: 'The Lantern Festival', text: 'The fifteenth day of the first lunar month — the first full moon of the year, which closes the New Year celebrations. Streets fill with lanterns hung with riddles, and families eat yuanxiao, sweet rice balls as round as the moon.' },
      wenfang: { name: 'The Four Treasures of the Study', text: 'Brush, ink stick, paper and inkstone — the four tools of every scholar and calligrapher. In China handwriting is held to mirror one’s character, so they are used slowly and with respect.' },
      kunlun: { name: 'Kunlun', text: 'In myth, the axis of the world joining earth and heaven: home of the immortals and of the Queen Mother of the West. Kunlun is also a real mountain range between Tibet and Xinjiang, some 3,000 km long.' },
      ruoshui: { name: 'The Weak Water', text: 'A mythical river that rings Kunlun. Its water is so “weak” it cannot bear even a feather — no boat or swimmer can cross it. The immortals are reached not by strength but by wisdom.' },
      dantian: { name: 'Dantian', text: 'The “cinnabar field”: a point about three finger-widths below the navel where, in Daoist inner alchemy and qigong, life force gathers and is stored. “Breathing into the belly” in the martial arts means breathing into the dantian.' },
      qilin: { name: 'Qilin', text: 'An auspicious creature with a deer’s body, scales and a single horn. It is said to walk without bending the grass and to appear only at the birth or death of a sage — legend says Confucius’s mother saw one before he was born.' },
      qi: { name: 'Qi', text: 'The breath and life force of all living things. Qigong (“work with qi”) is the art of gathering and guiding it through breath, attention and slow movement — the ground every wushu style stands on.' },
      damo: { name: 'Bodhidharma', text: 'An Indian monk of the 5th–6th century, revered as the founder of Chan (Zen) Buddhism at the Shaolin monastery. Legend says he meditated facing a cave wall for nine years and gave the monks exercises for the body — the start of Shaolin kung fu.' },
      xiwangmu: { name: 'The Queen Mother of the West', text: 'The goddess of Kunlun and keeper of the peaches of immortality, who hosts the gods at banquets by her Jade Pool. In the earliest texts she is fearsome, with a leopard’s tail and tiger’s teeth; later she becomes a majestic empress.' },
      zhuangzi: { name: 'Zhuangzi', text: 'A Daoist sage of the 4th century BCE. His best-known parable: he dreamt he was a butterfly, and on waking no longer knew whether he was Zhuangzi who had dreamt of a butterfly, or a butterfly dreaming it was Zhuangzi.' },
      weiqi: { name: 'Weiqi (Go)', text: 'An ancient game of black and white stones on a 19 × 19 board. The rules are simple, yet there are more possible games than atoms in the universe. In the legend of the woodcutter Wang Zhi, he watched immortals play, and when they finished, his axe handle had rotted away — centuries had passed below.' },
      sixiang: { name: 'The Four Symbols', text: 'Guardians of the four quarters of the sky: the Azure Dragon of the East, the Vermilion Bird of the South, the White Tiger of the West and the Black Tortoise (with a snake) of the North. Each rules seven constellations and one season.' },
      confucius: { name: 'Confucius', text: 'Kong Fuzi (551–479 BCE), a teacher whose sayings his disciples gathered in the Analects. He taught humaneness (ren), ritual, and the noble person who improves every day — “To learn and to practise it in due time — is that not a joy?”' },
      sunzi: { name: 'Sunzi', text: 'The general credited with The Art of War (around the 5th century BCE). His most quoted line: “To subdue the enemy without fighting is the supreme excellence.” That is why martial masters first teach how not to fight.' },
      baxian: { name: 'The Eight Immortals', text: 'Eight Daoist immortals — among them Lü Dongbin with his sword, He Xiangu with her lotus and lame Li Tieguai with his gourd. The saying “The Eight Immortals cross the sea, each showing their own power” means everyone solves a task in their own way.' },
      bagua: { name: 'The Eight Trigrams', text: 'Eight signs of three solid (yang) or broken (yin) lines — heaven, earth, thunder, water, mountain, wind, fire and lake. They are credited to the ancient ruler Fuxi and underlie the Book of Changes. Baguazhang is a style whose fighters walk in a circle like them.' },
      wuwei: { name: 'Wu wei', text: '“Non-action” — not idleness but action without force or wasted effort, in harmony with the way things move. Like water, says Laozi: the softest thing in the world, it overcomes the hardest.' },
      pantao: { name: 'The Peaches of Immortality', text: 'They grow in the Queen Mother of the West’s orchard and ripen once every three thousand years; whoever tastes one lives forever. In Journey to the West the Monkey King eats them in secret and enrages heaven.' },
      xiezhi: { name: 'Xiezhi', text: 'A one-horned beast that can tell right from wrong and gores the guilty. It became the emblem of justice: under the Ming and Qing dynasties the censors, who watched over officials’ honesty, wore the xiezhi on their robes.' }
    }
  },
  es: {
    title: 'Léxico de Oriente',
    hint: 'Elementos de la cultura china que encuentras en el camino. Toca uno para leerlo.',
    scene: 'En esta escena',
    locked: 'Aún no descubierto',
    entries: {
      lantern: { name: 'El Festival de las Linternas', text: 'El decimoquinto día del primer mes lunar: la primera luna llena del año, que cierra las fiestas del Año Nuevo. Las calles se llenan de linternas con adivinanzas y las familias comen yuanxiao, bolitas dulces de arroz redondas como la luna.' },
      wenfang: { name: 'Los Cuatro Tesoros del Estudio', text: 'El pincel, la barra de tinta, el papel y la piedra de tinta: las cuatro herramientas de todo letrado y calígrafo. En China se cree que la letra refleja el carácter, por eso se usan despacio y con respeto.' },
      kunlun: { name: 'Kunlun', text: 'En los mitos, el eje del mundo que une la tierra y el cielo: morada de los inmortales y de la Reina Madre de Occidente. Kunlun es también una cordillera real entre el Tíbet y Xinjiang, de unos 3000 km.' },
      ruoshui: { name: 'El Agua Débil', text: 'Un río mítico que rodea el Kunlun. Su agua es tan “débil” que no sostiene ni una pluma: ningún barco ni nadador puede cruzarla. A los inmortales no se llega con fuerza, sino con sabiduría.' },
      dantian: { name: 'Dantian', text: 'El “campo de cinabrio”: un punto unos tres dedos bajo el ombligo donde, según la alquimia interna taoísta y el qigong, se reúne y guarda la fuerza vital. “Respirar con el vientre” en las artes marciales es respirar hacia el dantian.' },
      qilin: { name: 'Qilin', text: 'Una criatura de buen augurio con cuerpo de ciervo, escamas y un solo cuerno. Dicen que camina sin doblar la hierba y que solo aparece al nacer o morir un sabio; según la leyenda, la madre de Confucio vio uno antes de que él naciera.' },
      qi: { name: 'Qi', text: 'El aliento y la fuerza vital de todo ser vivo. El qigong (“trabajo con el qi”) es el arte de reunirlo y guiarlo con la respiración, la atención y movimientos lentos: la base de todos los estilos de wushu.' },
      damo: { name: 'Bodhidharma', text: 'Monje indio de los siglos V–VI, venerado como fundador del budismo chan (zen) en el monasterio de Shaolin. La leyenda cuenta que meditó nueve años frente a la pared de una cueva y enseñó a los monjes ejercicios para el cuerpo: el origen del kung fu de Shaolin.' },
      xiwangmu: { name: 'La Reina Madre de Occidente', text: 'La diosa del Kunlun y guardiana de los melocotones de la inmortalidad, que agasaja a los dioses junto a su Estanque de Jade. En los textos más antiguos es temible, con cola de leopardo y dientes de tigre; más tarde se convierte en una majestuosa emperatriz.' },
      zhuangzi: { name: 'Zhuangzi', text: 'Sabio taoísta del siglo IV a. C. Su parábola más famosa: soñó que era una mariposa y, al despertar, ya no sabía si era Zhuangzi que había soñado ser mariposa o una mariposa que soñaba ser Zhuangzi.' },
      weiqi: { name: 'Weiqi (go)', text: 'Un antiguo juego de piedras blancas y negras sobre un tablero de 19 × 19. Las reglas son sencillas, pero hay más partidas posibles que átomos en el universo. En la leyenda del leñador Wang Zhi, este miró jugar a unos inmortales y, al terminar la partida, el mango de su hacha se había podrido: abajo habían pasado siglos.' },
      sixiang: { name: 'Los Cuatro Símbolos', text: 'Guardianes de los cuatro puntos del cielo: el Dragón Azul del este, el Pájaro Bermellón del sur, el Tigre Blanco del oeste y la Tortuga Negra (con una serpiente) del norte. Cada uno rige siete constelaciones y una estación.' },
      confucius: { name: 'Confucio', text: 'Kong Fuzi (551–479 a. C.), maestro cuyas palabras reunieron sus discípulos en las Analectas. Enseñó la humanidad (ren), el rito y la persona noble que mejora cada día: “Aprender y practicarlo a su tiempo, ¿no es una alegría?”.' },
      sunzi: { name: 'Sunzi', text: 'El general al que se atribuye El arte de la guerra (hacia el siglo V a. C.). Su frase más citada: “Someter al enemigo sin combatir es la excelencia suprema”. Por eso los maestros marciales enseñan primero a no luchar.' },
      baxian: { name: 'Los Ocho Inmortales', text: 'Ocho inmortales taoístas, entre ellos Lü Dongbin con su espada, He Xiangu con su loto y el cojo Li Tieguai con su calabaza. El dicho “Los Ocho Inmortales cruzan el mar, cada uno muestra su poder” significa que cada cual resuelve las cosas a su manera.' },
      bagua: { name: 'Los Ocho Trigramas', text: 'Ocho signos de tres líneas enteras (yang) o partidas (yin): cielo, tierra, trueno, agua, montaña, viento, fuego y lago. Se atribuyen al antiguo soberano Fuxi y son la base del Libro de los Cambios. El baguazhang es un estilo cuyos luchadores caminan en círculo como ellos.' },
      wuwei: { name: 'Wu wei', text: '“No acción”: no la pereza, sino actuar sin forzar ni malgastar esfuerzo, en armonía con el curso de las cosas. Como el agua, dice Laozi: lo más blando del mundo vence a lo más duro.' },
      pantao: { name: 'Los melocotones de la inmortalidad', text: 'Crecen en el huerto de la Reina Madre de Occidente y maduran una vez cada tres mil años; quien los prueba vive para siempre. En Viaje al Oeste, el Rey Mono se los come a escondidas y enfurece al cielo.' },
      xiezhi: { name: 'Xiezhi', text: 'Una bestia de un solo cuerno que distingue el bien del mal y embiste al culpable. Fue emblema de la justicia: bajo las dinastías Ming y Qing, los censores, que vigilaban la honradez de los funcionarios, llevaban el xiezhi en sus túnicas.' }
    }
  },
  zh: {
    title: '东方辞典',
    hint: '一路上遇到的中国文化。点一下即可阅读。',
    scene: '本场景',
    locked: '尚未发现',
    entries: {
      lantern: { name: '元宵节', text: '农历正月十五，一年中第一个月圆之夜，为春节画上句号。街上挂满彩灯，灯上悬着灯谜，家家户户吃像月亮一样圆的元宵。' },
      wenfang: { name: '文房四宝', text: '笔、墨、纸、砚，读书人和书法家的四件宝物。古人认为字如其人，所以用它们时要从容而恭敬。' },
      kunlun: { name: '昆仑', text: '神话中连接天地的“天柱”，众仙与西王母居住之地。昆仑也是真实存在的山脉，横亘于西藏与新疆之间，绵延约三千公里。' },
      ruoshui: { name: '弱水', text: '环绕昆仑的神话之河。其水“弱”到连鸿毛也浮不起，舟船与泳者都无法渡过。通往仙境，靠的不是力气，而是智慧。' },
      dantian: { name: '丹田', text: '脐下约三指之处。道家内丹与气功认为，生命之气在此汇聚、蓄养。武术中所说的“腹式呼吸”，就是气沉丹田。' },
      qilin: { name: '麒麟', text: '鹿身、鳞甲、独角的瑞兽。相传它行走不践生草，只在圣人降生或辞世时出现；传说孔子出生前，其母曾见麒麟。' },
      qi: { name: '气', text: '万物的气息与生命力。气功就是通过呼吸、意念和缓慢动作来聚气、导气的功夫，是一切武术的根基。' },
      damo: { name: '达摩', text: '公元五至六世纪的印度高僧，被尊为少林寺禅宗之祖。相传他在山洞中面壁九年，并传授僧人强身之法，这便是少林功夫的起源。' },
      xiwangmu: { name: '西王母', text: '昆仑山的女神，掌管不死的蟠桃，常在瑶池设宴款待众神。在最早的典籍中，她豹尾虎齿，令人生畏；后来才演变为雍容华贵的女神。' },
      zhuangzi: { name: '庄子', text: '战国时期的道家哲人。最著名的寓言是“庄周梦蝶”：梦中化为蝴蝶，醒来后不知是庄周梦见了蝴蝶，还是蝴蝶梦见了庄周。' },
      weiqi: { name: '围棋', text: '在十九路棋盘上以黑白棋子对弈的古老游戏。规则简单，变化之多却超过宇宙中的原子数。相传樵夫王质观仙人下棋，一局终了，斧柄已经烂掉——人间早已过了百年。' },
      sixiang: { name: '四象', text: '守护天之四方的神兽：东方青龙、南方朱雀、西方白虎、北方玄武（龟蛇合体）。各统领七宿，各主一季。' },
      confucius: { name: '孔子', text: '孔丘（前551—前479），伟大的教育家，其言行由弟子辑为《论语》。他倡导仁与礼，期望人人日日修身成为君子：“学而时习之，不亦说乎？”' },
      sunzi: { name: '孙子', text: '相传《孙子兵法》的作者（约公元前五世纪）。最常被引用的一句是：“不战而屈人之兵，善之善者也。”所以武术大师首先教人如何不战。' },
      baxian: { name: '八仙', text: '道教的八位神仙，其中有背剑的吕洞宾、手持荷花的何仙姑和拄拐背葫芦的李铁拐。“八仙过海，各显神通”比喻各自用自己的本领完成任务。' },
      bagua: { name: '八卦', text: '由三条阳爻（实线）或阴爻（断线）组成的八种符号：天、地、雷、水、山、风、火、泽。相传为伏羲所创，是《易经》的基础。八卦掌的练习者便如八卦般绕圈而行。' },
      wuwei: { name: '无为', text: '不是什么都不做，而是不强求、不妄为，顺应事物的规律而行。老子说，天下莫柔弱于水，而攻坚强者莫之能胜。' },
      pantao: { name: '蟠桃', text: '生长在西王母的园中，三千年一熟，食之可长生不老。《西游记》中，孙悟空偷吃蟠桃，大闹天宫。' },
      xiezhi: { name: '獬豸', text: '独角神兽，能辨是非曲直，见到有罪之人便用角去顶。因此成为公正执法的象征：明清两代负责监察百官的御史，官服上便绣着獬豸。' }
    }
  }
}
