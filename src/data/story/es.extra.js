// Mitología, cultura y el regreso a Baishui (se fusiona sobre es.js)
export default {
  chapter8: 'Regreso a Baishui',

  insert: {
    start: [[1, `Era el decimoquinto día del primer mes lunar —la Fiesta de los Farolillos—, cuando la gente adivina los acertijos escritos en los farolillos y come bolitas dulces de arroz, redondas como la luna llena, para que la familia siga unida. Toda la tarde Yun había escrito acertijos para los vecinos con los Cuatro Tesoros del Estudio: pincel, tinta, papel y piedra de tinta. El último se lo había dictado su maestro: «Nazco del hollín y del agua, y aun así guardo las palabras más tiempo que la piedra. ¿Qué soy?». Yun no lo había adivinado.`]],
    river: [[3, `«Río arriba el río cambia de nombre», siguió Bai. «Los libros antiguos lo llaman el Agua Débil. Rodea Kunlun y es tan débil que no puede sostener ni una pluma. Las plumas se hunden, las barcas se hunden, los soberbios se hunden. Solo cruzan quienes no pesan nada». Y Yun sintió que la barca se volvía ligera como una hoja.`]],
    forest: [[-1, `Poco antes del alba, cuando la niebla yacía entre los árboles como leche derramada, Yun vio algo más. Una criatura con cuerpo de ciervo, cola de buey y escamas que brillaban como el jade cruzaba el claro, y la hierba no se doblaba bajo sus pezuñas. Un qilin. Los libros antiguos dicen que el qilin no pisa nada vivo y que solo aparece cuando se acerca un gobernante justo, o la justicia. Cuando Yun parpadeó, en el claro solo quedaba el rocío.`]],
    t1: [[3, `Sobre la puerta colgaba una inscripción desvaída por los siglos: «Nueve años frente al muro». Yun conocía la leyenda: Bodhidharma, el monje del oeste, permaneció nueve años en una cueva mirando la roca, hasta que su sombra quedó grabada en la piedra. Si un hombre puede esperar nueve años, pensó Yun, yo puedo esperar un día.`]],
    t2: [[1, `Los pastores de abajo llamaban al lago el Estanque de Jade. En las viejas leyendas aquí se bañaba Xiwangmu, la Reina Madre del Oeste, que vive en Kunlun entre melocotones que maduran una vez cada tres mil años. También decían que las grullas blancas llevan a los inmortales sobre el lomo, y las almas de los justos hasta el cielo.`]],
    t3: [[1, `«¿Conoces la historia del leñador Wang Zhi?», preguntó el anciano sin levantar la vista. «Se paró un momento a ver a unos niños jugar al go en la montaña, y aquellos niños eran inmortales. Cuando terminó la partida, el mango de su hacha se había podrido y en su aldea ya no quedaba nadie conocido. Habían pasado cien años. El tiempo corre distinto para quien mira con atención».`]],
    t4: [[1, `Sobre la puerta estaban pintados los cuatro guardianes de los puntos cardinales: el Dragón Azul del este, el Pájaro Bermellón del sur, la Tortuga Negra del norte y el Tigre Blanco del oeste. «Somos la puerta occidental del mundo», dijo Mo. «El Tigre Blanco guarda Kunlun desde que el cielo se separó de la tierra. No lo guarda con furia, sino con vigilancia».`]],
    t5: [[1, `De las paredes colgaban pergaminos ennegrecidos por el humo con los Ocho Inmortales: Zhang Guolao montado al revés en su burro, He Xiangu con su loto, Lü Dongbin con la espada que no corta hombres, sino pasiones. «Lü Dongbin y yo somos viejos conocidos», dijo la abuela Lü guiñando un ojo, y Yun nunca supo si bromeaba.`]],
    t6: [[3, `«¿Sabes de dónde vienen los trigramas?», añadió Fang. «Hace miles de años el sabio Fuxi vio un caballo-dragón salir del río Amarillo con dibujos en el lomo. Con ellos trazó los ocho signos: cielo, tierra, trueno, agua, montaña, viento, fuego, lago. El mundo entero en ocho trazos. Y todos se mueven».`]],
    summit: [[1, `Aquí, decían los libros antiguos, estaba la capital terrenal del Señor del Cielo. De aquí nacen los cuatro ríos del mundo, aquí crecen árboles con frutos de jade y de aquí descienden los inmortales entre los hombres. Yun miró las nubes bajo sus pies y comprendió por qué los antiguos creían que por esta montaña se podía llegar al cielo.`]]
  },

  nodes: {
    summit: { choices: ['Mira hacia el Estanque de Jade: allí brilla una luz'] },

    peach: {
      title: 'El melocotón de la inmortalidad',
      text: [
        `Cuando se puso el sol, el agua del pequeño estanque detrás del templo empezó a brillar como jade fundido. A su lado había una mujer con una túnica del color del alba, una corona de jade y una cola de leopardo que se arrastraba por la nieve como seda. Detrás de ella crecía un árbol con un único fruto: un melocotón sonrosado como la mejilla de un niño. Bai cayó de rodillas. «Xiwangmu», susurró. «La Reina Madre del Oeste».`,
        `«Este melocotón madura una vez cada tres mil años», dijo ella, y su voz sonaba como el viento en el bambú. «Quien lo come vive tanto como las estrellas. Te quedarás aquí, entre las grullas y las nubes, y nunca más conocerás el hambre, el miedo ni la ira. Has subido hasta aquí. Te lo has ganado».`,
        `Yun miró el melocotón. Luego miró al este, hacia la diminuta mancha de luz a lo lejos donde, dentro de un año, en la noche de los farolillos, Zhao alzaría su copa en el pabellón sobre el agua.`
      ],
      choices: [
        'Inclínate, rechaza el melocotón y baja a Baishui',
        'Acepta el melocotón y quédate entre los inmortales'
      ]
    },

    descent: {
      title: 'De vuelta río abajo',
      text: [
        `El descenso duró toda la primavera y todo el verano. Yun volvió a pasar por el Círculo de las Ocho Direcciones, donde el ciego Fang le saludó con la cabeza sin dejar de caminar; por la posada de la abuela Lü, que le llenó la calabaza para el camino; por la Puerta del Tigre, donde el general Mo le dio un sello de paso; y junto al lago, donde la hermana Qinghe seguía sobre su poste como si no se hubiera movido en todo el año.`,
        `Bai le esperaba en el vado. Esta vez el Agua Débil llevó la barca como una mano que ofrece una taza de té. «El peso ya no está en tu manga», dijo el anciano. «Lo llevas en el corazón, y allí no hunde barcas».`,
        `Llegaron a Baishui al atardecer del decimoquinto día del primer mes, justo un año después de la noche en que Yun había huido. Otra vez se mecían mil farolillos sobre los canales. En la puerta colgaba un cartel desvaído con su cara, ya casi ilegible. Nadie reconoció al escribiente fugitivo en el peregrino de anchos hombros y larga trenza.`
      ],
      choices: ['Entra en la ciudad']
    },

    town_night: {
      title: 'La noche de los farolillos, un año después',
      text: [
        `La ciudad olía a bolitas dulces de arroz y a pólvora de fuegos artificiales. Los niños corrían con farolillos de conejo y de pez, y en el puente dos ancianos discutían un acertijo. El pabellón de Zhao sobre el agua brillaba como un palacio: Lengua de Jade daba un banquete al magistrado, a los mercaderes de sal y a los hombres del Loto Negro.`,
        `En la casa de té de Sun, adonde Yun había llevado rollos la noche en que murió su maestro, estaba sentado un anciano modesto con túnica gris. Pero bajo su manga Yun vio un sello de bronce con el xiezhi de un solo cuerno, la bestia que señala al culpable: la marca de los censores imperiales, que recorren las provincias de incógnito y ponen a prueba la honradez de los funcionarios.`,
        `Los puños de Yun se cerraron solos. El pabellón estaba a cien pasos. Los guardias estaban borrachos. Un salto por los tejados, un golpe del tigre, y todo podría acabar esa misma noche.`
      ],
      choices: [
        'Salta por los tejados hasta el pabellón y mata a Zhao',
        'Siéntate junto al anciano en la casa de té de Sun'
      ]
    },

    censor: {
      title: 'El censor',
      text: [
        `El anciano guardó un largo silencio sobre la seda de Wei. Sus dedos seguían las líneas: los tratos, las cuentas, los nombres. «La letra es auténtica», dijo por fin. «Conocí a Wei. Escribía como un hombre incapaz de mentir ni siquiera con el pincel».`,
        `«Pero la seda no basta. Zhao dirá que es la falsificación de un fugitivo y asesino. Necesito un testigo que se lo diga a la cara». Entonces, de la sombra de la puerta, salió un gigante con brazaletes de hierro. «Yo soy el testigo», dijo el Búfalo de Hierro, y las tazas de las mesas tintinearon.`,
        `Por primera vez, el censor sonrió. «Entonces vayamos a un banquete».`
      ],
      choices: ['Ve al pabellón de Zhao']
    },

    censor_alone: {
      title: 'El censor',
      text: [
        `El anciano guardó un largo silencio sobre la seda de Wei. Sus dedos seguían las líneas: los tratos, las cuentas, los nombres. «La letra es auténtica», dijo por fin. «Conocí a Wei. Escribía como un hombre incapaz de mentir ni siquiera con el pincel».`,
        `«Pero la seda no basta. Zhao dirá que es la falsificación de un fugitivo y asesino. Y el único que podía testificar…». Miró a Yun con atención, y Yun bajó los ojos: el Búfalo de Hierro yacía bajo las nieves de Kunlun. «Entonces Zhao tendrá que delatarse solo. Lengua de Jade habla mucho cuando se siente seguro. Haz que hable… delante de mí».`
      ],
      choices: ['Ve al pabellón de Zhao']
    },

    pavilion: {
      title: 'El pabellón sobre el agua',
      text: [
        `Yun no entró en el pabellón por el tejado, sino por la puerta principal: con las manos vacías y la cabeza inclinada, como un peregrino que viene a ofrecer un regalo. La música se detuvo. Zhao palideció y luego sonrió, suave como siempre. «¡El escribiente! Guardias: el asesino de su maestro viene a nosotros por su propio pie».`,
        `Seis hombres del Loto Negro se abalanzaron a la vez. Y entonces todo lo que la montaña le había enseñado ocurrió sin pensar: la raíz de Huiming, el ala de Qinghe, la nube de Zhang, la garra de Mo, el paso borracho de la abuela Lü, el círculo de Fang. No dio ni un solo golpe mortal. Los cuchillos volaban al lago, los hombres se doblaban unos sobre otros como hojas, y los farolillos sobre ellos ni siquiera temblaron.`,
        `Cuando todo quedó en silencio, Yun estaba ante Zhao con las manos vacías. «Cuéntales a todos», dijo en voz baja, «por qué murió el maestro Wei». Lengua de Jade abrió la boca y, por primera vez, la mentira no llegó. Detrás de Yun, entre los invitados, el anciano gris se quitó la capucha y alzó el sello de bronce.`
      ],
      choices: [
        'Retírate y deja que la ley termine',
        'Golpea a Zhao antes de que hable el censor'
      ]
    },

    end_ink: {
      title: 'Tinta y hierro',
      text: [
        `Esa misma noche Yan Shuang encontró a su hermano en el almacén de sal de Zhao y lo sacó en brazos mientras a su espalda ardían los farolillos. Niu testificó ante el censor imperial con una voz que hacía tintinear las tazas. Y la seda del maestro Wei habló más claro que todos ellos.`,
        `Por primera vez, Lengua de Jade se quedó sin palabras. Se lo llevaron al norte encadenado, y al magistrado del anillo nuevo con él. El Loto Negro se deshizo como un farolillo de papel bajo la lluvia.`,
        `Li Yun reconstruyó el taller. Sobre la puerta colgó una tablilla escrita de su puño y letra: «Una taza llena no admite té». Por las mañanas enseñaba caligrafía a los niños de Baishui; por las tardes, la postura del caballo. Yan Shuang enseñaba a esos mismos niños a caer sin hacerse daño. Dicen que, cuando escribía, su pincel se movía como las manos en el taichí: suave, sin esfuerzo, imparable.`,
        `Cada año, en la noche de los farolillos, escribía un único acertijo y lo colgaba sobre la puerta: «Nazco del hollín y del agua, y aun así guardo las palabras más tiempo que la piedra». Los niños siempre lo adivinaban. La tinta.`
      ]
    },

    end_justice: {
      title: 'Justicia',
      text: [
        `El censor alzó el sello y los guardias de la ciudad, fieles a Zhao un instante antes, se arrodillaron. Zhao y el magistrado fueron llevados al norte. La seda del maestro Wei se leyó en voz alta en la plaza, ante el templo del dios protector de la ciudad, y la gente escuchó en silencio.`,
        `Pero en el almacén de sal solo encontraron cadenas vacías: el niño que Zhao retenía como rehén había desaparecido y, con él, todo rastro de la muchacha de la trenza. Yun pensaba a menudo en ella. En la manga que se rasgaba sobre el abismo. En las decisiones que tomamos en un instante y cargamos toda la vida.`,
        `Reconstruyó el taller de su maestro y escribió sobre la puerta: «Al agravio, con justicia». Fue justo. No fue suficiente. Pero, como decía Bai, nadie sube una montaña de un solo paso.`
      ]
    },

    end_tiger: {
      title: 'El camino del tigre',
      text: [
        `El golpe del tigre es rápido. Todo terminó antes de que los farolillos llegaran a las estrellas. Lengua de Jade cayó entre sus sedas y su jade, y sus copas rodaron hasta el lago.`,
        `Pero la ley no ve los motivos; solo ve las manos. Por la mañana, en las puertas de Baishui, el viento agitaba una hoja nueva con el rostro de Li Yun —«asesino»— y esta vez la caligrafía no mentía. La seda del maestro Wei ardió con el pabellón. El nuevo señor del Loto Negro era más joven y más cruel que Zhao.`,
        `Yun volvió a partir hacia el oeste, pero el Agua Débil no le dejó cruzar: la barca se hundió bajo su peso como una piedra. Un tigre que se enfurece es un tigre muerto, aunque todavía camine.`
      ]
    },

    end_cloud: {
      title: 'Una nube sobre Kunlun',
      text: [
        `Yun comió el melocotón. Su dulzor fue como la primera bocanada de aire tras una larga inmersión. Su cuerpo se llenó de luz, y el peso de los años —la ira, el miedo, el duelo por su maestro— se evaporó como el rocío.`,
        `Se quedó en la cumbre. Aprendió a preparar té como Bai, a hablar con las grullas y a callar con las nubes. Los años pasaron como nevadas y no lo tocaron. Los peregrinos que llegaban al Templo del Cielo Vacío hablaban de un ermitaño inmóvil como la montaña, con los ojos vacíos y claros como el cielo que la cubre.`,
        `A veces, muy de vez en cuando, en las noches de los farolillos, miraba hacia el este. Allá abajo, Zhao seguía sonriendo, y la seda de su maestro yacía sin leer en la manga de un inmortal. La paz de la montaña es real. Pero ¿es paz si se compró con el silencio de otros?`
      ]
    }
  },

  scrolls: {
    kunlun: {
      name: 'Pergamino de Kunlun',
      quote: 'El monte Kunlun es la capital terrenal del Señor; ochocientos li por cada lado y diez mil ren de altura.',
      source: 'Clásico de las montañas y los mares (Shanhaijing)',
      lesson: 'El mito guarda el camino al cielo, pero el camino pasa por la tierra y por la gente que la habita.'
    }
  }
}
