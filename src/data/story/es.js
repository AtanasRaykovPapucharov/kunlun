export default {
  chapters: [
    'La noche de los farolillos',
    'Templo de la Raíz de Piedra',
    'Lago de la Grulla Blanca',
    'Ermita de la Mano de Nube',
    'Puerta del Tigre',
    'El Inmortal Borracho',
    'Círculo de las Ocho Direcciones',
    'Templo del Cielo Vacío'
  ],

  flags: {
    sparedYan: 'haber perdonado antes a Yan Shuang'
  },

  nodes: {
    start: {
      title: 'La noche de los farolillos',
      text: [
        `La ciudad de Baishui brillaba como un cielo puesto del revés. Mil farolillos de papel se mecían sobre los canales —rojos, color melocotón, amarillos como membrillos maduros— y cada uno llevaba el deseo de alguien hacia las estrellas. Solo Li Yun no deseó nada. A los diecinueve años tenía todo lo que creía necesitar: un pincel, tinta y un maestro.`,
        `El maestro Wei, el mejor calígrafo de las provincias del sur, miraba por la ventana hacia el muelle, donde las barcas del Loto Negro descargaban sal sin sello imperial. Luego sacó de un arcón una barra de tinta, negra como una noche sin luna, y la deslizó en la manga de su aprendiz.`,
        `«Guárdala bien. Pesa más de lo que parece». Su voz era serena, pero le temblaba la mano. «Ahora lleva estos rollos a la casa de té de Sun. Y no te des prisa en volver».`
      ],
      choices: [
        'Pregunta al maestro por qué la barra de tinta pesa tanto',
        'Inclínate en silencio y márchate'
      ]
    },

    ask: {
      title: 'El peso de las palabras',
      text: [
        `El maestro Wei sonrió, por primera vez en semanas. «Hay palabras que pesan más que la piedra, Yun. Algún día sabrás cuáles. Hasta entonces, simplemente no la dejes caer».`,
        `Le tocó la frente con dos dedos, como hacía siempre que Yun trazaba un carácter sin falta. Yun no sabía que era la última vez.`
      ],
      choices: ['Ve hacia la casa de té']
    },

    murder: {
      title: 'Tinta y sangre',
      text: [
        `Cuando volvió, la puerta del taller estaba abierta de par en par. La tinta de la piedra de moler rota se había derramado por el suelo y a la luz de la luna parecía negra, hasta que Yun la pisó y comprendió que no era tinta.`,
        `El maestro Wei yacía entre sus rollos esparcidos. En su pecho asomaba el cuchillo de cortar papel: el cuchillo de Yun, con su propio carácter grabado en el mango.`,
        `Afuera estallaron los gritos: «¡Asesino! ¡El aprendiz ha matado a su maestro!». Por la ventana Yun vio antorchas, guardias y, entre ellos, el rostro liso y sonriente del señor Zhao, a quien en Baishui llamaban Lengua de Jade, porque cada mentira suya sonaba a verdad. Detrás de él aguardaban los hombres del Loto Negro.`
      ],
      choices: [
        'Agarra la vara de secar rollos y lucha',
        'Salta por la ventana trasera hacia los tejados',
        'Quédate y cuéntales la verdad a los guardias'
      ]
    },

    fight: {
      title: 'Un farolillo al viento',
      text: [
        `Yun golpeó una vez, dos, y la vara se partió en la mano del primer bandido como una caña seca. Los golpes llovieron de todas partes. No sabía cómo plantarse, cómo respirar, cómo caer. Solo conocía la ira, y la ira sin destreza es un farolillo al viento: arde con fuerza y se apaga pronto.`,
        `Lo arrojaron al canal como un saco de desperdicios. El agua fría le cerró la boca y la corriente lo arrastró bajo los puentes, entre los reflejos de mil farolillos, lejos de la ciudad.`
      ],
      choices: ['Deja que la corriente te lleve']
    },

    roofs: {
      title: 'Los tejados de Baishui',
      text: [
        `Las tejas cantaban bajo sus pies. Yun corría por las cumbreras, saltaba las cuerdas de los farolillos, y a su espalda las flechas de la guardia desgarraban las lunas de papel una tras otra y las hacían caer ardiendo a los canales. Una flecha le rozó el hombro.`,
        `Los tejados terminaban sobre el río. Abajo corría el Agua Amarilla, negra, ancha e indiferente. Yun tomó aire y saltó.`
      ],
      choices: ['Nada hacia la oscuridad']
    },

    cell: {
      title: 'La cerradura y la espina de pescado',
      text: [
        `El magistrado ni siquiera levantó la vista del ábaco. Bajo su manga brillaba un anillo de jade nuevo, del mismo verde que el de Zhao. «Mañana al amanecer», dijo, y esa fue toda la sentencia.`,
        `La celda olía a moho y a miedo. En un rincón, un anciano con capa de paja tarareaba una canción de pescadores. Hacia medianoche se levantó, sacó de su barba una espina de pescado y la metió en la cerradura.`,
        `«Las cerraduras son como las personas», susurró. «Se abren ante quien no tiene prisa». Clic. La puerta suspiró. «¿Vienes, escribiente? Mi barca no espera».`
      ],
      choices: ['Sigue al anciano']
    },

    river: {
      title: 'El barquero',
      text: [
        `Al alba la barca remontaba el río entre paredes de caliza donde los monos chillaban a la niebla. El anciano de la capa de paja —se llamaba Bai— remaba sin prisa y sin cansancio, como si no fuera él quien movía la barca, sino el propio río el que le dejaba pasar.`,
        `«Respiras como una liebre acosada», dijo. «Siéntate. Pon la palma bajo el ombligo. Ahí está el dantian, el campo de cinabrio. Inspira como si bebieras de un manantial. Espira como si devolvieras el agua al río». Yun lo intentó. Por primera vez desde la noche de los farolillos su corazón se calmó.`,
        `«Al oeste, donde termina la tierra y empieza el cielo, está Kunlun. Los antiguos dicen que es la montaña más alta bajo el cielo, el pilar que sostiene el firmamento. En sus laderas hay templos. Acogen a quienes no tienen nada. Y tú, escribiente, no tienes nada… salvo una barra de tinta».`
      ],
      choices: [
        'Pregúntale a Bai por qué te ayuda',
        'Duérmete al ritmo de los remos'
      ]
    },

    foothills: {
      title: 'Las estribaciones',
      text: [
        `«¿Por qué me ayudas?», había preguntado Yun, o quizá solo soñó que lo preguntaba. «Porque el agua no le pregunta a la piedra por qué está en su camino», había respondido Bai. Lo dejó donde el río nacía de los glaciares y dio la vuelta a la barca sin despedirse.`,
        `En la última aldea bajo la montaña, el viento agitaba una hoja clavada en la puerta. Desde ella, su propio rostro lo miraba: «Li Yun, asesino de su maestro. Cien taeles de plata». La caligrafía era preciosa. Yun la reconoció: así escribía el escribano de Zhao.`,
        `Ante él se separaban dos caminos: el ancho camino de los peregrinos, lleno de devotos con incienso y banderas de oración, y una senda de cabras que se perdía en el negro bosque de cedros.`
      ],
      choices: [
        'Mézclate con los peregrinos',
        'Toma la senda de cabras por el bosque'
      ]
    },

    pilgrims: {
      title: 'La cesta de la anciana',
      text: [
        `Los peregrinos olían a incienso, a sudor y a esperanza. Delante de Yun, una anciana tropezó bajo su cesta de mijo y él, sin pensarlo, se la cargó a la espalda. Ella le dio unas palmaditas en el brazo y empezó a hablarle de su nieto, soldado lejos, en el norte.`,
        `En el puesto de control, el guardia miró su cara, luego el cartel de la puerta, luego otra vez su cara. La anciana lo tomó del brazo. «Mi hijo es algo lento, señor», dijo, «pero carga como un buey». El guardia se echó a reír y les hizo un gesto para que pasaran.`,
        `Camino arriba, Yun comprendió algo que ningún maestro le había dicho: la bondad es el mejor disfraz, porque no es un disfraz.`
      ],
      choices: ['Sigue subiendo hacia el primer templo']
    },

    forest: {
      title: 'El bosque de cedros',
      text: [
        `Bajo los cedros estaba oscuro incluso a mediodía. La noche llegó deprisa y, con ella, los ojos. Amarillos, inmóviles, a diez pasos. El leopardo no tenía prisa. Yun comprendió que, si echaba a correr, se convertiría en presa.`,
        `Puso la palma bajo el ombligo, como le había enseñado Bai. Inspira como de un manantial. Espira como hacia un río. Su corazón era un tambor, luego una gota, luego silencio. Se miraron largo rato: la fiera y el hombre que había dejado de oler a miedo. Después, los ojos amarillos se apagaron en la maleza.`,
        `Cuando salió la luna, Yun vio sobre las copas de los árboles el tejado del primer templo.`
      ],
      choices: ['Sube hasta el templo']
    },

    t1: {
      title: 'Templo de la Raíz de Piedra',
      text: [
        `El templo había crecido en la roca como un viejo diente en una mandíbula. Ante la puerta, un monje con una gastada túnica gris barría hojas que el viento volvía a esparcir enseguida. Barría y volvía a barrer, sin ira y sin esperanza.`,
        `—Quiero aprender —dijo Yun.`,
        `—El templo está lleno —respondió el monje (Huiming, como sabría más tarde), y siguió barriendo.`
      ],
      choices: [
        'Siéntate ante la puerta y espera',
        'Insiste: no tienes adónde ir'
      ]
    },

    t1_proud: {
      title: 'La taza llena',
      text: [
        `Huiming dejó la escoba, lo invitó a sentarse bajo el alero y empezó a servirle té. La taza se llenó. El monje siguió sirviendo. El té se derramó, corrió por la mesa y goteó sobre las rodillas de Yun.`,
        `—¡Basta! ¡La taza está llena!`,
        `—Como tú —dijo el monje—. Estás lleno de ira, de miedo, de lo que crees saber. ¿Cómo voy a servirte nada antes de que vacíes tu taza?`,
        `Yun salió a la lluvia y se sentó ante la puerta. Permaneció allí tres días.`
      ],
      choices: ['Espera a la tercera mañana']
    },

    t1_trial: {
      title: 'La postura del caballo',
      text: [
        `La puerta se abrió. Huiming lo llevó a un patio donde veinte novicios permanecían inmóviles como leones de piedra: rodillas flexionadas, muslos paralelos al suelo, espaldas rectas como el bambú. Sobre el muslo de cada uno reposaba un cuenco de agua.`,
        `«Ma bu, la postura del caballo. Todo estilo empieza por la raíz. Aguantas hasta la campana de la tarde. Si derramas el agua, mañana empiezas de nuevo».`,
        `Hacia mediodía las piernas de Yun ardían. Por la tarde temblaban como cuerdas. El monje se alejó hacia la cocina y en el patio solo quedó el viento.`
      ],
      choices: [
        'Aguanta. Solo aguanta.',
        'Incorpórate un momento mientras nadie mira y rellena el agua derramada'
      ]
    },

    t1_cheat: {
      title: '¿A quién engañaste?',
      text: [
        `Cuando Huiming volvió, el cuenco estaba lleno hasta el borde. El monje miró el agua y luego las piernas de Yun, que ya no temblaban.`,
        `«Engañaste al cuenco», dijo en voz baja. «Pero el cuenco no es tu maestro. ¿A quién entrenaste hoy?».`,
        `La vergüenza pesa más que el agua. Yun volvió a la postura y no se levantó hasta que sonó no solo la campana de la tarde, sino también la de la noche.`
      ],
      choices: ['Recibe el alba en la postura']
    },

    t1_learn: {
      title: 'La raíz',
      text: [
        `Sonó la campana. Yun no sintió cuándo se puso de pie: sus piernas parecían haber echado raíces en lo hondo de la montaña y ahora se arrancaban despacio, con dolor y con fuerza. El agua del cuenco no se había derramado.`,
        `Durante las lunas siguientes, Huiming le enseñó las cinco posturas, el puño largo, a golpear desde el suelo y no desde el hombro. «La fuerza no está en el puño», decía. «El puño es solo el mensajero. La fuerza está en la raíz».`,
        `Cuando los árboles amarillearon, el monje le dio una túnica de abrigo y señaló hacia arriba. «El Lago de la Grulla Blanca. Dile a la hermana Qinghe que tu taza está vacía. Si te pregunta si es verdad, no respondas».`
      ],
      choices: ['Parte hacia el lago']
    },

    t2: {
      title: 'Lago de la Grulla Blanca',
      text: [
        `El lago descansaba en el cuenco de la montaña, tan quieto que las nubes parecían bañarse en él. Del agua emergían postes, decenas, a la altura de la cintura, resbaladizos por la escarcha. En el más lejano, una mujer se sostenía sobre una pierna, con los brazos abiertos, sin moverse. Los pájaros la rodeaban como a un árbol.`,
        `La hermana Qinghe bajó por los postes como quien baja una escalera. «Una vez Zhuangzi soñó que era una mariposa», dijo a modo de saludo. «Despertó y no supo si era un hombre que había soñado ser mariposa o una mariposa que soñaba ser hombre. ¿Quién eres tú?».`,
        `Yun no lo sabía. Ella señaló el poste más cercano. «Quédate ahí hasta que la grulla se pose a tu lado».`
      ],
      choices: [
        'Fija la vista en la orilla lejana para no perder el equilibrio',
        'No mires nada. Respira desde el dantian y vuélvete inmóvil'
      ]
    },

    t2_fall: {
      title: 'La orilla no es tuya',
      text: [
        `La orilla era estable. La orilla era segura. La orilla estaba lejos. Yun se aferró a ella con los ojos y, cuanto más se aferraba, más se balanceaba el poste bajo su pie. El agua helada lo recibió con un chapoteo.`,
        `Qinghe reía mientras le tendía una pértiga. «La orilla nunca fue tuya. El equilibrio no es algo a lo que te agarras. Es algo que sueltas».`
      ],
      choices: ['Vuelve a subir al poste']
    },

    t2_learn: {
      title: 'Las alas de la grulla',
      text: [
        `Su respiración se hizo lenta como la marea. Dejó de ser un hombre sobre un poste y se convirtió en el poste, luego en agua, luego en nada. En algún lugar de esa nada se oyó un batir de alas. Una grulla blanca se posó en el poste vecino, encogió una pata y cerró los ojos.`,
        `Qinghe le enseñó a sostenerse como la grulla, a golpear como su pico y a desviar como su ala. Le enseñó que una rodilla blanda sostiene mejor que una rígida y que una mirada vacía ve más que una mirada fija.`,
        `«Más arriba, las nubes viven en la tierra», le dijo al despedirse. «Allí el viejo Zhang te enseñará a ser nube. Si antes no te enseña a perder».`
      ],
      choices: ['Sube hacia las nubes']
    },

    t3: {
      title: 'Ermita de la Mano de Nube',
      text: [
        `La ermita colgaba sobre un abismo y las nubes atravesaban su patio como lentos bueyes blancos. Bajo un pino, un anciano con la barba hasta la cintura jugaba al go contra sí mismo, y parecía que iba perdiendo.`,
        `«Zhang», se presentó sin levantar la vista. «Ven. Pon tu muñeca contra la mía. Ahora empújame». Su muñeca era a la vez ligera como una pluma y pesada como una montaña.`
      ],
      choices: [
        'Empuja con todas tus fuerzas',
        'No empujes. Sigue su movimiento'
      ]
    },

    t3_push: {
      title: 'Cuanto más fuerte',
      text: [
        `Yun empujó. La muñeca del anciano se dobló como una rama de sauce, su cuerpo giró medio palmo y Yun salió volando a su lado, cruzó el patio y aterrizó en la nieve profunda bajo el pino.`,
        `«Cuanto más fuerte empujas, más lejos vuelas», dijo Zhang, colocando una piedra en el tablero. «Tú juegas contra mí. Yo juego contigo. Por eso tú caes y yo no».`
      ],
      choices: ['Levántate y vuelve a intentarlo']
    },

    t3_learn: {
      title: 'El agua y la piedra',
      text: [
        `Cuando Yun dejó de empujar, sus manos empezaron a girar: la suya seguía, la del anciano guiaba, luego al revés, hasta que Yun ya no supo cuál era cuál. Eran como dos nubes que se funden y se separan sin herirse.`,
        `«Nada bajo el cielo es más blando y débil que el agua», citaba Zhang al viejo Laozi mientras le enseñaba las formas lentas, «pero nada la supera venciendo lo duro». Durante el invierno Yun aprendió las ocho fuerzas del taichí y comprendió que el movimiento más difícil es no hacer nada en el momento justo.`,
        `Una noche sin luna, todos los perros de la ermita callaron a la vez.`
      ],
      choices: ['Sal a la terraza']
    },

    ambush: {
      title: 'La trenza en la oscuridad',
      text: [
        `Bajó del tejado sin un ruido: una muchacha de su edad, con una trenza negra larga como un látigo y un loto negro bordado en la manga. En su mano brillaba un cuchillo fino. «Yan Shuang», dijo. «Zhao te manda saludos. Y una petición: la barra de tinta».`,
        `Atacaba como una llama: rápida, desde todas partes, sin pausa. Pero Yun ya no era un farolillo al viento. Cedía, giraba, desviaba, y su cuchillo solo cortaba aire y nubes. Un paso en falso, un borde helado, y ella resbaló hacia el abismo. En el último instante sus dedos se aferraron a la manga de Yun.`,
        `La tela se rasgaba. Bajo ella había mil pasos de nada.`
      ],
      choices: ['Súbela', 'Suéltala']
    },

    spare: {
      title: 'El Loto Negro',
      text: [
        `La subió. Cayeron los dos en la nieve, jadeando, y durante largo rato ninguno habló. Luego ella dijo, sin mirarlo: «Zhao tiene a mi hermano. Tiene ocho años. Si vuelvo sin la tinta…». No terminó la frase.`,
        `Cuando Yun se volvió, junto a él en la nieve solo había una ficha de laca negra con un loto tallado. Sus huellas bajaban y se perdían entre las nubes.`
      ],
      choices: ['Guarda la ficha y sigue subiendo']
    },

    letgo: {
      title: 'Silencio',
      text: [
        `Abrió los dedos. No oyó ningún grito. El abismo era tan profundo que se tragó incluso el sonido.`,
        `Se quedó mucho tiempo al borde. En su mano solo quedaba la cinta roja de su trenza. Había sobrevivido. Había vencido. ¿Por qué, entonces, sentía que era él quien había caído?`
      ],
      choices: ['Sube antes de que amanezca']
    },

    t4: {
      title: 'Puerta del Tigre',
      text: [
        `El Templo del Tigre no parecía un templo, sino una fortaleza: muros de piedra negra, troneras y, en el patio, viejos soldados que golpeaban muñecos de madera con un ritmo más preciso que un tambor. Los dirigía un hombre tuerto con manos como raíces de roble: el general Mo, que había luchado en la frontera del norte y luego colgó su espada en el altar.`,
        `Mo lo escuchó y arrojó un rollo ante él. «Llegó ayer del valle». Era un bando escrito con la misma caligrafía preciosa: la casa del calígrafo Wei había sido quemada por orden del honorable señor Zhao, «para borrar la mancha del asesinato». Los rollos del maestro, sus pinceles, cuarenta años de trabajo: ceniza.`,
        `Algo rugió en el pecho de Yun.`
      ],
      choices: [
        'Golpea la campana de bronce con todas tus fuerzas',
        'Respira y pregúntale a Mo cómo se lucha contra un hombre como Zhao'
      ]
    },

    t4_rage: {
      title: 'Fuego en tu propia casa',
      text: [
        `Su puño se encontró con el bronce. La campana gimió, grave y larga, y los nudillos de Yun crujieron como astillas. El dolor lo puso de rodillas.`,
        `Mo no se movió. «Un tigre que se enfurece es un tigre muerto. La ira es un fuego encendido en tu propia casa: primero te quema a ti». Se agachó y le colocó los dedos rotos con un solo movimiento. «Ahora te enseñaré a golpear. Pero antes aprenderás a no golpear».`
      ],
      choices: ['Aprende']
    },

    t4_learn: {
      title: 'La garra del tigre',
      text: [
        `Mo le enseñó la garra del tigre: los dedos curvados como garfios, el golpe que nace en el talón, pasa por la cintura y sale por la palma. Le enseñó las posturas bajas del estilo del sur y la espiración con rugido que hiela al adversario. Pero sobre todo le hablaba de la medida.`,
        `«Confucio decía: a la bondad responde con bondad, y al agravio, con justicia. No con agravio, escribiente. Con justicia». Y por las noches, sobre los mapas de sus viejas batallas, repetía a Sunzi: «Conoce al enemigo y conócete a ti mismo, y en cien batallas no correrás peligro».`,
        `«¿Te conoces a ti mismo?», le preguntó una vez. «¿Sabes qué harás cuando estés frente a Zhao?». Yun no respondió. Todavía no lo sabía.`
      ],
      choices: ['Sigue hacia las nieves']
    },

    t5: {
      title: 'La posada del Inmortal Borracho',
      text: [
        `Por encima de las nieves, donde ya no crece la hierba, Yun encontró una casa torcida, como si también ella hubiera bebido. De dentro salían risas. Una anciana de mejillas coloradas, con una calabaza de vino al cinto, bailaba entre las mesas, se tambaleaba, tropezaba… y no derramaba ni una gota.`,
        `«¡La abuela Lü!», se presentó, y le lanzó la calabaza directa a la cabeza. «Si la atrapas sin que se caiga, te enseño. Si se te cae, fregarás platos hasta la primavera».`
      ],
      choices: [
        'Calcula la trayectoria y alarga la mano con precisión',
        'Ríete y tambaléate con ella'
      ]
    },

    t5_stiff: {
      title: 'El cocinero Ding',
      text: [
        `Yun lo calculó todo: el ángulo, la velocidad, el instante. Alargó la mano con precisión. La calabaza se le escurrió entre los dedos, rebotó en su hombro y cayó en las manos de la abuela Lü, que ni siquiera la miró.`,
        `«¿Conoces la historia del cocinero Ding?», le preguntó mientras le daba el trapo. «Diecinueve años despiezando bueyes con el mismo cuchillo, y la hoja seguía afilada como nueva. ¿Por qué? No cortaba. Seguía los huecos entre las articulaciones. Tú golpeas el hueso, muchacho. Por eso estás tan cansado».`
      ],
      choices: ['Friega los platos y mírala bailar']
    },

    t5_learn: {
      title: 'El puño borracho',
      text: [
        `Yun se rio, por primera vez desde la noche de los farolillos, y la risa le desató algo en las rodillas. Se tambaleó, la calabaza le pasó junto a la oreja, giró como un borracho a su alrededor y se le posó en la palma como quien vuelve a casa.`,
        `Todo el invierno la abuela Lü le enseñó a caer sin caer, a golpear mientras parece que tropieza, a ser imprevisible como el viento de la montaña. «La forma es una balsa», decía. «Cuando cruzas el río, la dejas en la orilla. Solo un tonto sigue arrastrándola cuesta arriba».`,
        `La última noche, la ventisca sepultó el paso. «Amainará en tres días», dijo la abuela Lü. Pero ¿quién sabía qué pasaba allá abajo, en Baishui?`
      ],
      choices: [
        'Espera a que amaine la tormenta',
        'Sal a la ventisca esta misma noche'
      ]
    },

    t6: {
      title: 'Círculo de las Ocho Direcciones',
      text: [
        `En la última terraza bajo la cumbre, donde el aire era tan escaso que cada pensamiento pesaba, había un círculo excavado en la roca, hondo hasta el tobillo, pulido por siglos de pasos. Por él caminaba un ciego de ojos blancos, con las manos extendidas hacia el centro, como si sostuviera una bola invisible de luz.`,
        `«Fang», dijo antes de que Yun hablara. «Caminas como quien lleva algo pesado en la manga. Ven. Camina conmigo».`,
        `«El Libro de los Cambios enseña», dijo Fang mientras caminaban, «que nada permanece. El cielo se hace tierra, el agua se hace fuego, el fuerte se vuelve débil. Los ocho trigramas giran como una rueda. Quien se queda en el centro es aplastado. Quien recorre el círculo sobrevive».`
      ],
      choices: ['Camina hasta que tus pies olviden que caminan']
    },

    t6_learn: {
      title: 'La rueda',
      text: [
        `Caminaron durante días. Yun aprendió el paso sobre el barro, que se desliza sobre el suelo como sobre hielo; el cambio de palma, en el que el cuerpo se enrosca como una serpiente alrededor de una columna; y lo que Fang llamaba «ver con la espalda».`,
        `Una mañana Fang se detuvo a mitad de paso. «Tenemos visita», dijo. «Cinco. Uno pesa como un toro». Yun miró ladera abajo y vio figuras oscuras sobre la nieve. Delante caminaba un gigante con brazaletes de hierro.`
      ],
      choices: ['Sal a su encuentro']
    },

    duel: {
      title: 'El Búfalo de Hierro',
      text: [
        `Niu, a quien llamaban el Búfalo de Hierro, era el hombre más fuerte del Loto Negro. Decían que una vez detuvo con el hombro un carro cargado. Ahora se detuvo al borde del círculo y sonrió. «La tinta, escribiente. Y puede que te arroje vivo al abismo».`,
        `Sus cuatro hombres empezaron a rodearlos. Fang permanecía inmóvil como una columna. Yun sintió que todo lo aprendido —la raíz, el ala, la nube, la garra, el paso borracho, la rueda— se reunía en él como los ríos en el mar.`
      ],
      choices: [
        'Echa raíces y recíbelo de frente con la garra del tigre',
        'Recorre el círculo y vuelve su fuerza contra él',
        'Alza la ficha del loto negro',
        'Golpea para matar antes de que él te golpee'
      ]
    },

    duel_win: {
      title: 'La confesión del búfalo',
      text: [
        `Niu cayó en la nieve y no se levantó. Yun estaba sobre él con la garra en alto y sentía que el golpe —el mortal, el fácil— solo esperaba una señal.`,
        `No la dio.`,
        `El gigante miró el cielo largo rato. Luego habló, como si las palabras pesaran tanto como él: «El viejo Wei… se negó a falsificar los libros de la sal. Zhao le vendía la sal al imperio dos veces: una al tesoro y otra en el mercado negro. Wei lo sabía todo. Lo escribió en alguna parte. Por eso Zhao…». Cerró los ojos. «Mátame si quieres. Me lo merezco».`,
        `Yun le tendió la mano.`
      ],
      choices: ['Sube hasta la cumbre']
    },

    duel_yan: {
      title: 'El loto regresa',
      text: [
        `Yun alzó la ficha negra. Un instante después, una sombra de larga trenza bajó de las rocas. Yan Shuang cayó entre los hombres de Niu como un halcón entre gallinas y los dos quedaron espalda con espalda: ella rápida como una llama, él blando como el agua. Unas pocas respiraciones después, los cuatro yacían en la nieve y el Búfalo de Hierro estaba de rodillas en el centro del círculo.`,
        `«Mi hermano», dijo Shuang, sin aliento. «Ya sé dónde lo tienen. Ayúdame y yo te ayudaré a derribar a Zhao».`,
        `Niu levantó la cabeza. «Wei se negó a falsificar los libros de la sal», dijo. «Por eso murió. Testificaré, si me dejáis vivir».`
      ],
      choices: ['Subid juntos a la cumbre']
    },

    duel_dark: {
      title: 'La puerta cerrada',
      text: [
        `El golpe fue rápido, preciso y definitivo. El Búfalo de Hierro se desplomó y no volvió a moverse. Sus hombres huyeron ladera abajo dejando huellas rojas en la nieve.`,
        `Fang guardó silencio largo rato. Luego dijo: «Has cerrado una puerta que necesitabas. Él conocía la verdad, muchacho. Ahora está encerrada en un cuerpo frío». Yun se miró las manos. Eran fuertes. Eran rápidas. Y no le pertenecían.`
      ],
      choices: ['Sube solo hasta la cumbre']
    },

    summit: {
      title: 'Templo del Cielo Vacío',
      text: [
        `El último templo no tenía muros. Cuatro columnas de piedra blanca, un tejado más allá del cual empezaba el cielo y, debajo, nada. Ni altar, ni estatua, ni maestro. Solo el viento y, muy abajo, el mundo, pequeño como un mapa: ríos como hilos, ciudades como granos de mijo y, en algún lugar más allá de todo, Baishui.`,
        `Junto al fuego estaba sentado Bai, el barquero, sirviendo té. «Has tardado menos que yo», dijo. Yun no se sorprendió; a esa altura nada sorprende. «Wei era mi hermano de juramento. Él te envió a mí, y yo a la montaña. Ahora saca el peso de tu manga».`,
        `Yun sacó la barra de tinta que había llevado a través de bosques, lagos, nubes y nieves, y la partió. Dentro, enrollada en un fino rollo, había una seda escrita con la letra menuda y perfecta de su maestro: cada trato de Zhao, cada cuenta falsificada, cada magistrado sobornado. Hay palabras que pesan más que la piedra.`,
        `«Ahora conoces todos los estilos», dijo Bai. «También el último: el estilo sin estilo. Wu wei, la acción sin violencia, como el agua que no lucha contra la piedra, sino que simplemente llega al mar. La pregunta es qué harás con ello».`
      ],
      choices: [
        'Baja a Baishui y mata a Zhao',
        'Baja y entrega la seda al censor imperial',
        'Quédate en la montaña. El mundo de abajo ya no es tuyo'
      ]
    },

    end_ink: {
      title: 'Tinta y hierro',
      text: [
        `Bajaron con la primavera: el escribiente, la muchacha de la trenza y el gigante de los brazaletes de hierro, que caminaba detrás como un toro arrepentido. Yan Shuang encontró a su hermano en el almacén de sal de Zhao y lo sacó en brazos. Niu testificó ante el censor imperial con una voz que hacía tintinear las tazas. Y la seda del maestro Wei habló más claro que todos ellos.`,
        `Por primera vez, Lengua de Jade no encontró palabras. Se lo llevaron al norte encadenado, y al magistrado del anillo nuevo con él.`,
        `Li Yun reconstruyó el taller. Sobre la puerta colgó una tablilla escrita de su puño y letra: «Una taza llena no admite té». Por las mañanas enseñaba caligrafía a los niños de Baishui; por las tardes, la postura del caballo. Yan Shuang enseñaba a los mismos niños a caer sin hacerse daño. Dicen que, cuando escribía, su pincel se movía como las manos en el taichí: suave, sin esfuerzo, imparable.`,
        `A veces, en la noche de los farolillos, subía al tejado y miraba hacia el oeste, donde la cumbre blanca se perdía en el cielo. Y no deseaba nada. Ya lo tenía todo.`
      ],
      choices: []
    },

    end_justice: {
      title: 'Justicia',
      text: [
        `Bajó solo. El camino de bajada es más largo que el de subida; así lo dicen todos los que lo han recorrido. Durante medio año Yun llevó la seda de puerta en puerta, por tribunales donde la justicia hace cola detrás del soborno, ante escribanos que no querían ver, hasta que por fin un viejo censor de ojos cansados la leyó hasta el final.`,
        `Zhao fue condenado. Pero en el almacén de sal solo encontraron cadenas vacías: el niño que Zhao retenía como rehén había desaparecido y, con él, todo rastro de la muchacha de la trenza. Yun pensaba a menudo en ella. En la manga que se rasgaba. En las decisiones que tomamos en un instante y cargamos toda la vida.`,
        `Reconstruyó el taller de su maestro y escribió sobre la puerta: «Al agravio, con justicia». Fue justo. No fue suficiente. Pero, como decía Bai, nadie sube una montaña de un solo paso.`
      ],
      choices: []
    },

    end_tiger: {
      title: 'El camino del tigre',
      text: [
        `Entró en Baishui la noche de los farolillos, justo un año después de haber huido. Atravesó a los guardias como el viento atraviesa los juncos. Encontró a Zhao en su pabellón sobre el agua, entre sedas y jade, y por primera vez en su vida Lengua de Jade se quedó sin palabras.`,
        `El golpe del tigre es rápido. Todo terminó antes de que los farolillos llegaran a las estrellas.`,
        `Por la mañana, en las puertas de Baishui, el viento agitaba una hoja nueva con el rostro de Li Yun —«asesino»— y esta vez la caligrafía no mentía. La seda del maestro Wei ardió con el pabellón. El nuevo señor del Loto Negro era más joven y más cruel que Zhao. Yun volvió a partir hacia el oeste, pero la montaña no le dejó subir una segunda vez. Un tigre que se enfurece es un tigre muerto, aunque todavía camine.`
      ],
      choices: []
    },

    end_cloud: {
      title: 'Una nube sobre Kunlun',
      text: [
        `Yun arrojó la seda al fuego. Miró cómo la llama devoraba una tras otra las líneas de su maestro, cómo los nombres de los magistrados sobornados se volvían ceniza y la ceniza, viento.`,
        `Se quedó en la cumbre. Aprendió a preparar té como Bai, a hablar con las grullas y a callar con las nubes. Los años pasaron como nevadas. Los peregrinos que llegaban al Templo del Cielo Vacío hablaban de un ermitaño inmóvil como la montaña, con los ojos vacíos y claros como el cielo que la cubre.`,
        `A veces, muy de vez en cuando, en las noches de los farolillos, miraba hacia el este. Allá abajo, Zhao seguía sonriendo, y algún otro aprendiz aprendía caligrafía con un maestro que sabía demasiado. La paz de la montaña es real. Pero ¿es paz si se compró con el silencio de otros?`
      ],
      choices: []
    },

    end_fall: {
      title: 'El silencio blanco',
      text: [
        `El frío llegó sin ruido, como un invitado que no llama. Las piernas de Yun dejaron de obedecerle, luego las manos, luego los pensamientos. Se sentó en la nieve «solo un momento» y la nieve lo cubrió con ternura, como una madre que arropa a su hijo.`,
        `La montaña no es cruel. Simplemente no perdona a quienes la suben con más ira que aliento.`
      ],
      choices: []
    }
  },

  scrolls: {
    water: {
      name: 'Pergamino del agua',
      quote: 'El bien supremo es como el agua. El agua beneficia a todas las cosas sin competir y reposa en los lugares que la gente desprecia.',
      source: 'Laozi, Daodejing, 8',
      lesson: 'Ayuda sin luchar por la recompensa. El lugar bajo suele ser el más fuerte.'
    },
    emptycup: {
      name: 'Pergamino de la taza vacía',
      quote: '¿Cómo voy a servirte té antes de que vacíes tu taza?',
      source: 'Parábola chan (zen)',
      lesson: 'El aprendizaje empieza donde termina el «ya lo sé».'
    },
    butterfly: {
      name: 'Pergamino de la mariposa',
      quote: 'Soñé que era una mariposa. Ahora no sé si yo soñé la mariposa o la mariposa me sueña a mí.',
      source: 'Zhuangzi, capítulo 2',
      lesson: 'No te aferres a una sola imagen de ti mismo. El equilibrio está en soltar.'
    },
    soft: {
      name: 'Pergamino de la suavidad',
      quote: 'Nada bajo el cielo es más blando y débil que el agua, pero nada la supera venciendo lo duro.',
      source: 'Laozi, Daodejing, 78',
      lesson: 'No respondas a la fuerza con fuerza. Síguela, desvíala, devuélvela.'
    },
    justice: {
      name: 'Pergamino de la justicia',
      quote: 'Al agravio responde con justicia, y a la bondad, con bondad.',
      source: 'Confucio, Analectas, 14.34',
      lesson: 'La venganza y la justicia van por caminos distintos, aunque busquen al mismo hombre.'
    },
    cookding: {
      name: 'Pergamino del cocinero Ding',
      quote: 'La hoja sigue los huecos entre las articulaciones y por eso nunca se mella.',
      source: 'Zhuangzi, capítulo 3',
      lesson: 'No golpees los huesos de la vida. Encuentra sus aberturas naturales.'
    },
    change: {
      name: 'Pergamino del cambio',
      quote: 'Cuando algo llega a su límite, cambia; al cambiar, fluye; al fluir, perdura.',
      source: 'Libro de los Cambios (Yijing), Gran Comentario',
      lesson: 'No te quedes en el ojo de la tormenta. Muévete con ella.'
    },
    wuwei: {
      name: 'Pergamino de la no-acción',
      quote: 'El Dao nunca actúa y, sin embargo, nada queda sin hacer.',
      source: 'Laozi, Daodejing, 37',
      lesson: 'La acción más fuerte es la que no contiene violencia.'
    }
  },

  endings: {
    ink: { name: 'Tinta y hierro', epigraph: 'El enemigo perdonado se volvió amigo, y la verdad fue más fuerte que la espada.' },
    justice: { name: 'Justicia', epigraph: 'La justicia triunfó, pero una manga quedó rasgada para siempre.' },
    cloud: { name: 'Una nube sobre Kunlun', epigraph: 'Una paz comprada con el silencio de otros.' },
    tiger: { name: 'El camino del tigre', epigraph: 'La venganza es un fuego en tu propia casa.' },
    fall: { name: 'El silencio blanco', epigraph: 'La montaña no perdona a quienes la suben con más ira que aliento.' }
  }
}
