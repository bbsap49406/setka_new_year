const story = {
  intro: {
    background: "images/under.png",
    text: "Вы просыпаетесь под столом конференц-зала Зоны 19. Вы не помните, как здесь оказались, и почему по вашей голове ползает карликовая мартышка.",
    next: "choice1"
  },

  choice1: {
    background: "images/main.png",
    text: "Собравшись с силами, вы поднимаетесь, вытряхиваете оливье из карманов и решаете осмотреться. Куда хотите заглянуть?",
    choices: [
      { label: "Посмотреть на стол", next: "table" },
      { label: "Подойти к ёлке", next: "tree" },
      { label: "Подойти к окну", next: "window" },
      { label: "Выйти в коридор", next: "hallway" }
    ]
  },

  table: {
    background: "images/table.png",
    text: "На столе остались только жалкие объедки. Кажется, ваши коллеги голодали три дня перед праздником, чтобы уместить в себя побольше еды.",
    next: "table1"
  },
  
  table1: {
    background: "images/table.png",
    text: "Внезапно вы замечаете движение между тарелок...",
    next: "rat"
  },
  
  rat: {
    background: "images/table.png",
    character: {
      image: "images/rat.png",
      alt: "R.A.T.",
      scale: 1.2,
      x: 0,
      y: -300
    },
    text: "[УСИК-М] — С но-вым го-дом.",
    next: "rat1"
  },
  
  rat1: {
    background: "images/table.png",
    character: {
      image: "images/rat.png",
      alt: "R.A.T.",
      scale: 1.2,
      x: 0,
      y: -300
    },
    jump: true,
    text: "[УСИК-М] Надеюсь, челове-чество в этом го-ду наконец-то вым-рет из админис-тративного списка.",
    next: "table2"
  },

  table2: {
    background: "images/table.png",
    text: "Нервно кивнув головой, вы решаете не искушать судьбу и осмотреться дальше.",
    choices: [
      { label: "Посмотреть прямо", next: "drew" },
      { label: "Посмотреть налево", next: "jerry" },
      { label: "Посмотреть направо", next: "gale" },
      { label: "Посмотреть аномалию", next: "fufel" },
      { label: "Вернуться", next: "choice1" }
      ]
  },
  
   fufel: {
    background: "images/main.png",
    character: {
      image: "images/doof2.png",
      alt: "fufel",
      scale: 1.2,
      x: 0,
      y: -300
    },
    jump: true,
    text: "Д-р. Фуфелшмерц: Ах гравитация/физика - бессердечная ты сволоч...\nПробовать пройти сквозь стену, попытка 1: провал...\nПопытка 2...",
    next: "fufel1"
  },
  
  fufel1: {
    background: "images/main.png",
    character: {
      image: "images/doof2.png",
      alt: "fufel",
      scale: 1.2,
      x: 0,
      y: -300
    },
    jump: true,
    text: "Д-р. Фуфелшмерц: Ха! *ИК!* А вы говорили не получится! *ИК*!",
    next: "table2"
  },
  
  drew: {
    background: "images/main.png",
    character: {
      image: "images/andrewflamel.png",
      alt: "Andrew + Flamel",
      scale: 2.0,
      x: 0,
      y: -170
    },
    text: "*бдзябдбдбульбульбуль грррррбульбуль",
    next: "drew1"
  },

  drew1: {
    background: "images/main.png",
    character: {
      image: "images/andrewflamel.png",
      alt: "Andrew + Flamel",
      scale: 2.0,
      x: 0,
      y: -170
    },
    text: "Вы решаете не мешать Эндрю и Фламелю выяснять отношения.",
    next: "table2"
  },

   jerry: {
    background: "images/main.png",
    character: {
      image: "images/jeremy.PNG",
      alt: "Chudov",
      scale: 1.9,
      x: 0,
      y: -220
    },
    text: "Джереми Развлечудов: Ого. Привет-привет, друг! Счастливого Рождества.",
    next: "jerry1"
  },

   jerry1: {
    background: "images/main.png",
    character: {
      image: "images/jeremy.PNG",
      alt: "Chudov",
      scale: 1.9,
      x: 0,
      y: -220
    },
    jump: true,
    text: "Джереми Развлечудов: Не спрашивай, почему я здесь.",
    next: "table2"
  },

  gale: {
    background: "images/main.png",
    character: {
      image: "images/gale.png",
      alt: "Gale",
      scale: 1.5,
      x: 0,
      y: -150
    },
    text: "Д-р Реган: Чудесный праздник неподвластен моей печени.",
    next: "gale1"
  },

  gale1: {
    background: "images/main.png",
    character: {
      image: "images/gale.png",
      alt: "Gale",
      scale: 1.5,
      x: 0,
      y: -150
    },
    text: "Д-р Реган: И языку тозе.",
    next: "table2"
  },
  
  tree: {
    background: "images/tree.png",
    text: "Ёлка сверкает разноцветными огоньками, радуя глаз в полутёмном главном зале.",
    next: "tree1"
  },
  
  tree1: {
    background: "images/tree.png",
    text: "К сожалению, вам трудно насладиться её красотой из-за чьего-то недовольного ворчания.",
    next: "bumaro"
  },
  
  bumaro: {
    background: "images/tree.png",
    character: {
      image: "images/bumaro.png",
      alt: "Bumaro",
      scale: 1.5,
      x: 0,
      y: -100
    },
    text: "Роберт Бомейро: Ересь!",
    next: "bumaro1"
  }, 

  bumaro1: {
    background: "images/tree.png",
    character: {
      image: "images/bumaro.png",
      alt: "Bumaro",
      scale: 1.5,
      x: 0,
      y: -100
    },
    text: "Вы решаете не портить себе праздничное настроение и осмотреть ёлку получше.",
    next: "tree3"
  }, 
  
  tree3: {
    background: "images/main.png",
    text: "Куда хотите заглянуть?",
    choices: [
      { label: "Посмотреть под ёлку", next: "gay" },
      { label: "Исследовать шёпот из-за ёлки", next: "bist" },
      { label: "Вернуться", next: "choice1" }
      ]
  },

  gay: {
    background: "images/tree.png",
    text: "Вы чувствуете, что чуть на кого-то не наступили...",
    next: "gay1"
  },

  gay1: {
    background: "images/undertree.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 4.0,
      x: 0,
      y: 50
    },
    jump: true,
    text: "Клеф: Брайт, слезь с меня, иначе я сейчас обоссусь. Последняя бутылка шампанского явно была лишней.",
    next: "gay2"
  },

  gay2: {
    background: "images/undertree.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 4.0,
      x: 0,
      y: 50
    },
    text: "Брайт: Можешь обоссаться, я разрешаю. У меня всё болит после конкурса танцев, я и пальцем сейчас не пошевелю.",
    next: "gay3"
  },
  
   gay3: {
    background: "images/undertree.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 4.0,
      x: 0,
      y: 50
    },
    text: "Клеф: Вот засранец.",
    next: "tree3"
  },

  bist: {
    background: "images/tree.png",
    text: "Только заглянув за ёлку, вы поняли: ОВБ не дремлет.",
    next: "bist1"
  },

  bist1: {
    background: "images/tree.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.5,
      x: 0,
      y: -150
    },
    jump: true,
    text: "Наталья: Вы задержаны за подозрение в соучастии духу нового года!",
    next: "bist2"
  },

  bist2: {
    background: "images/tree.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.5,
      x: 0,
      y: -150
    },
    jump: true,
    text: "Особист: Дальше проход закрыт!",
    next: "bist3"
  },

  bist3: {
    background: "images/tree.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.5,
      x: 0,
      y: -150
    },
    text: "Заплатив штраф за несанкционированное праздничное настроение, вы удаляетесь.",
    next: "tree3"
  },
  
  window: {
    background: "images/main.png",
    text: "На улице всё ещё темно: видимо, сейчас раннее утро. Вы решаете протереть окно...",
    next: "screen"
  },

  screen: {
    background: "images/wall.png",
    character: {
      image: "images/screen.png",
      alt: "Screen",
      scale: 1.5,
      x: 0,
      y: -200
    },
    text: "Вы слышите тяжёлое дыхание Скринрайтера и не чувствуете ничего хорошего по этому поводу.",
    next: "window1"
  },

  window1: {
    background: "images/main.png",
    text: "Чтобы забыть о произошедшем, вы решаете осмотреться дальше.",
    choices: [
      { label: "Идти на шёпот", next: "twin" },
      { label: "Идти на храп", next: "crow" },
      { label: "Идти на крики", next: "cable" },
      { label: "Идти на вдох", next: "mur" },
      { label: "Вернуться", next: "choice1" }
      ]
  },
  
mur: {
  background: "images/main.png",
  text: "В ноздри ударяет знакомый запах сигарет.",
  next: "mur1"
},

mur1: {
    background: "images/main.png",
    character: {
      image: "images/murphy.png",
      alt: "Murphy",
      scale: 1.4,
      x: 0,
      y: -100
    },
    text: "Закон Мёрфи: Даже такому парню, как я, нужен отдых. Хоть и такой маленький.",
    next: "mur2"
  },
  
 mur2: {
    background: "images/main.png",
    character: {
      image: "images/murphy.png",
      alt: "Murphy",
      scale: 1.4,
      x: 0,
      y: -100
    },
    text: "Закон Мёрфи: Ты хочешь сигарету? Прости, это была последняя у меня.",
    next: "window1"
  },
  
twin: {
  background: "images/main.png",
  character: {
      image: "images/twin1.png",
      alt: "twin",
      scale: 1.7,
      x: 0,
      y: 0
    },
    text: "Алекс: Короче, Георгин вырубилась и её словно ёлочку нарядили! Мишура, гирлянды...\nМайкл: Мгм...",
    next: "twin1"
  },

  twin1: {
      background: "images/main.png",
      character: {
      image: "images/twin2.png",
      alt: "twin",
      scale: 1.7,
      x: 0,
      y: 0
    },
    text: "...",
    next: "window1"
  },

  crow: {
    background: "images/main.png",
    character: {
      image: "images/crow.PNG",
      alt: "crow",
      scale: 3.0,
      x: 0,
      y: 100
    },
    text: "Кроу: Хрррр мимими... Хррр мимими...",
    next: "crow1"
  },
  
  crow1: {
    background: "images/main.png",
    character: {
      image: "images/crow.PNG",
      alt: "crow",
      scale: 3.0,
      x: 0,
      y: 100
    },
    text: "Вы решаете его не будить.",
    next: "window1"
  },

  cable: {
    background: "images/main.png",
    text: "Кажется, это самый громкий уголок главного зала.",
    next: "cable1"
  },

  cable1: {    
    background: "images/main.png",
    character: {
      image: "images/cain.png",
      alt: "cain",
      scale: 1.9,
      x: 0,
      y: -230
    },
    text: "Каин: Господи, дай мне сил пережить это утро...",
    next: "cable2"
  },

cable2: {    
    background: "images/main.png",
    character: {
      image: "images/cain.png",
      alt: "cain",
      scale: 1.9,
      x: 0,
      y: -230
    },
    jump: true,
    text: "Каин: И, пожалуйста, сделай так, чтобы Авель сегодня молчал.",
    next: "cable3"
  },

cable3: {    
    background: "images/main.png",
    character: {
      image: "images/abel.png",
      alt: "abel",
      scale: 1.9,
      x: 0,
      y: -230
    },
    text: "Авель: С Новым годом, ублюдок!",
    next: "cable4"
  },

cable4: {    
    background: "images/main.png",
    character: {
      image: "images/abel.png",
      alt: "abel",
      scale: 1.9,
      x: 0,
      y: -230
    },
    jump: true,
    text: "Авель: Чего смотришь? Тебе тоже могу показать!",
    next: "window1"
  },

  hallway: {
    background: "images/hallway.png",
    text: "В коридоре, кажется, до сих пор царит праздничная атмосфера.",
    next: "hallway1"
  },

  hallway1: {
    background: "images/hallway.png",
    character: {
      image: "images/lament.png",
      alt: "lament",
      scale: 1.5,
      x: 0,
      y: -100
    },
    text: "Ламент: ...\n(Видимо, он неплохо провёл время с друзьями.)",
    next: "hallway2"
  },

  hallway2: {
    background: "images/hallway.png",
    character: {
      image: "images/dahlia.png",
      alt: "dahlia",
      scale: 1.5,
      x: 0,
      y: -100
    },
    text: "Д-р. Георгин: *нечленораздельные звуки*.",
    next: "hallway3"
  },
  hallway3: {
    background: "images/hallway.png",
    text: "Вы решаете познакомиться с местной фауной.",
    choices: [
      { label: "Посмотреть наверх", next: "cimm" },
      { label: "Пройти по коридору дальше", next: "blake" },
      { label: "Подёргать за дверные ручки", next: "choice2" },
      { label: "Вернуться", next: "choice1" }
      ]
  },

  blake: {
    background: "images/hallway.png",
    character: {
      image: "images/aliot.png",
      alt: "aliot",
      scale: 1.9,
      x: 0,
      y: -230
    },
    text: "Д-р. Алиот: Приехала навестить своих ребят. Зима была тяжёлая.",
    next: "blake1"
  },
  
  blake1: {
    background: "images/hallway.png",
    character: {
      image: "images/aliot.png",
      alt: "aliot",
      scale: 1.9,
      x: 0,
      y: -230
    },
    jump: true,
    text: "Пипа: *Крадёт из коробки бумаги.*\nД-р. Алиот: ЭЙ, ВЕРНИ!",
    next: "hallway3"
  },
  
 cimm: {
    background: "images/hallway.png",
    character: {
      image: "images/cimmerian.png",
      alt: "cimmerian",
      scale: 1.0,
      x: 0,
      y: -100
    },
    text: "Д-р. Киммериан: Аккуратнее гирлянду сматывай, не дёргай её с корнем! А вы с ёлкой осторожнее, не поцарапайте стены, недавно же перекрасили!",
    next: "cimm1"
  },

  cimm1: {
    background: "images/hallway.png",
    character: {
      image: "images/cimmerian.png",
      alt: "cimmerian",
      scale: 1.0,
      x: 0,
      y: -100
    },
    jump: true,
    text: "Д-р. Киммериан: О боже... *Замечает вас и поворачивает голову в вашу сторону.* А вы чего встали? Поздравляю с тем, что пережили вчерашний корпоратив... Хотя, судя по вам, корпоратив пережил вас, а не наоборот. Прошу, умойтесь.",
    next: "hallway3"
  },
  
  choice2: {
    background: "images/hallway.png",
    text: "Вы дергаете за ручки и обнаруживаете, что открыто несколько дверей. Какую хотите исследовать сначала?",
    choices: [
      { label: "Заглянуть в кладовую", next: "room" },
      { label: "Зайти в кабинет", next: "office" },
      { label: "Проверить комнату отдыха", next: "rest" },
      { label: "Посетить камеру", next: "cell" },
      { label: "На выход", next: "exit" },
      { label: "Вернуться", next: "hallway3" }
      ]
  },
  
  rest: {
    background: "images/rest.png",
    text: "В комнате отдыха тихо и уютно. Здесь хочется остаться на подольше.",
    choices: [
      { label: "Посидеть на диване", next: "couch" },
      { label: "Посмотреть на незнакомца", next: "dado" },
      { label: "Подойти к начальству", next: "o511" },
      { label: "Проверить дальний угол", next: "king" },
      { label: "Проверить аномалию", next: "fufelagain" },
      { label: "Вернуться", next: "choice2" }
      ]
  },  
  fufelagain: {
    background: "images/rest.png",
    character: {
      image: "images/doof1.png",
      alt: "fufel",
      scale: 1.3,
      x: 0,
      y: -200
    },
    text: "(Чёрт возьми, у нас Фуфел в текстурах застрял!)",
    next: "rest"
  },
  
  king: {
    background: "images/rest.png",
    character: {
      image: "images/king.png",
      alt: "king",
      scale: 1.5,
      x: 0,
      y: -200
    },
    text: "(Кажется, он занят. Не следует его беспокоить.)",
    next: "rest"
  },
  
  o511: {
    background: "images/rest.png",
    character: {
      image: "images/spark.png",
      alt: "o511",
      scale: 1.3,
      x: 0,
      y: -100
    },
    jump: true,
    text: "O5-11 'Искра': Три случая слепоты из-за контрафактной алкогольной продукции, несколько десятков случаев пьяных драк и поножовщин, и 30 случаев травматической ампутации рук и глаз из-за пиротехники. Можно хоть ОДИН спокойный Новый год?",
    next: "rest"
  },
  
  dado: {
    background: "images/rest.png",
    character: {
      image: "images/dado.png",
      alt: "dado",
      scale: 1.3,
      x: 0,
      y: -150
    },
    text: "дадо: прив, праздник закончиться, а бизнес дадо нет",
    next: "dado1"
  },

  dado1: {
    background: "images/rest.png",
    character: {
      image: "images/dado.png",
      alt: "dado",
      scale: 1.3,
      x: 0,
      y: -150
    },
    text: "дадо: ты доверяешь дадо?",
    next: "dado2"
  },
  
  dado2: {
    background: "images/rest.png",
    text: "С полными карманами таблеток, о свойствах которых вы не знаете ничего, вы отходите в сторону.",
    next: "rest"
  },
  
  couch: {
    background: "images/rest.png",
    character: {
      image: "images/lear.png",
      alt: "lear",
      scale: 1.9,
      x: 0,
      y: -170
    },
    text: "Д-р. Шрёдингер: Хррр мимми... Хррр мимими...",
    next: "couch1"
  },

  couch1: {
    background: "images/rest.png",
    character: {
      image: "images/507.png",
      alt: "lear",
      scale: 1.9,
      x: 0,
      y: -170
    },
    text: "SCP-507: Этот Новый Год я всё-таки встретил в своей реальности.",
    next: "rest"
  },
  
  cell: {
    background: "images/035bg.jpg",
    text: "Хорошо, что на Новый Год нарушения условий содержания не так страшны. Наверное.",
    next: "cell1"
  },

  cell1: {
    background: "images/035bg.jpg",
    character: {
      image: "images/035_pose№1.png",
      alt: "035",
      scale: 1.4,
      x: 0,
      y: -100
    },
    text: "SCP-035: ...Неплохо-неплохо. Не стоит в сравнение с тем терпким, элегантным вкусом Испании или Италии, но это лучше, чем ничего, всё-таки такое торжество!",
    next: "cell2"
  },
  
  cell2: {
    background: "images/035bg.jpg",
    character: {
      image: "images/035_pose№2.png",
      alt: "035",
      scale: 1.4,
      x: 0,
      y: -100
    },
    text: "SCP-035: О, неужели пожаловали гости? Слушай, дружище, ты же достаточно прогулялся по комплексу, скажи, там уже всех накрыло? Ты, вроде, ничего, молодцом держишься. Мне бы хоть одну забродившую душу сыскать...",
    next: "cell3"
  },   

  cell3: {
    background: "images/035bg.jpg",
    character: {
      image: "images/035_pose№2.1.png",
      alt: "035",
      scale: 1.4,
      x: 0,
      y: -130
    },
    jump: true,
    text: "SCP-035: Н3 ρ0бей, выπ3й ĉ0 мн0й, н3 π0ж4Л33шь!",
    next: "choice2"
  },   
  
  office: {
    background: "images/office.PNG",
    text: "Это первая светлая комната, в которой вы побывали за время своих приключений.",
    next: "office1"
  },

  office1: {
    background: "images/office.PNG",
    character: {
      image: "images/marion.png",
      alt: "marion",
      scale: 1.5,
      x: 0,
      y: -130
    },
    text: "Мэрион Уиллер: Хотя бы раз в году они всё-таки собирают отдел иронии.",
    next: "office2"
  },

  office2: {
    background: "images/office.PNG",
    character: {
      image: "images/marion.png",
      alt: "marion",
      scale: 1.5,
      x: 0,
      y: -130
    },
    text: "Вы согласно киваете, затем переводите взгляд в другой конец кабинета.",
    next: "office3"
  },

  office3: {
    background: "images/office.PNG",
    character: {
      image: "images/sheen.png",
      alt: "sheen",
      scale: 2.3,
      x: 0,
      y: -230
    },
    text: "Д-р. Риильныст: ...",
    next: "choice2"
  },
  
  room: {
    background: "images/closet.png",
    text: "В кладовке темно, но наудивление уютно. Кажется, даже здесь можно обнаружить неизвестные формы жизни.",
    next: "room1"
  }, 

  room1: {
    background: "images/closet.png",
    character: {
      image: "images/talloran.png",
      alt: "talloran",
      scale: 1.5,
      x: 0,
      y: -120
    },
    jump: true,
    text: "Исс. Таллоран: Они пытались запретить мне пить, сволочи!",
    next: "room2"
  },

  room2: {
    background: "images/closet.png",
    character: {
      image: "images/3999.png",
      alt: "3999",
      scale: 2.0,
      x: 0,
      y: -230
    },
    text: "SCP-3999: ...",
    next: "room3"
  },

  room3: {
    background: "images/closet.png",
    text: "В тишине кладовки раздаётся негромкий храп.",
    next: "room4"
  },

  room4: {
    background: "images/closet.png",
    character: {
      image: "images/skirk.png",
      alt: "skirk",
      scale: 1.2,
      x: 0,
      y: -170
    },
    text: "Д-р. Штридт: Хррр мимими... Хррр мимими...",
    next: "room5"
  },

  room5: {
    background: "images/closet.png",
    character: {
      image: "images/skirk.png",
      alt: "skirk",
      scale: 1.2,
      x: 0,
      y: -170
    },
    text: "(Он стучался в дверь, но никто не пришёл.)",
    next: "choice2"
  },

  exit: {
    background: "images/hallway.png",
    text: "Вы слышите, как кто-то стучит зубами.",
    next: "exit1"
  },

  exit1: {
    background: "images/hallway.png",
    character: {
      image: "images/gibbs.png",
      alt: "gibbs",
      scale: 1.4,
      x: 0,
      y: -100
    },
    text: "Д-р. Гиббс: Меня с крыши выгнали, сказали чтобы я шла к себе в каюту, а не... шаталась где не попадя.",
    next: "exit2"
  },

  exit2: {
    background: "images/hallway.png",
    character: {
      image: "images/gibbs.png",
      alt: "gibbs",
      scale: 1.4,
      x: 0,
      y: -100
    },
    jump: true,
    text: "Д-р. Гиббс: ...к слову, не советую туда выходить. Холодно.",
    next: "exit3"
  },

  exit3: {
    background: "images/hallway.png",
    text: "Пожелав Д-ру Гиббс поскорее согреться, вы выходите на улицу.",
    next: "outside"
  },

  outside: {
    background: "images/outside.png",
    text: "Как и говорила Гиббс, здесь довольно холодно.\nВаше внимание привлекает загадочная незнакомка.",
    next: "outside1"
  },
  
  outside1: {
    background: "images/outside.png",
    character: {
      image: "images/sayan.png",
      alt: "sayan",
      scale: 1.8,
      x: 0,
      y: -180
    },
    text: "Саян: 15 мая 2026 года что-то произошло.",
    next: "outside2"
  },
  
  outside2: {
    background: "images/outside.png",
    text: "Впрочем, стоящий неподалёку мужчина тоже не выглядит нормальным.",
    next: "outside3"
  },

  outside3: {
    background: "images/outside.png",
    character: {
      image: "images/benji.png",
      alt: "benji",
      scale: 1.2,
      x: 0,
      y: -100
    },
    text: "Д-р. Кондраки: *Он выглядит нетрезвым, но смотрит настолько недружелюбно, что с ним неохота начинать диалог.*",
    next: "outside4"
  },

  outside4: {
    background: "images/outside.png",
    character: {
      image: "images/benji.png",
      alt: "benji",
      scale: 1.2,
      x: 0,
      y: -100
    },
    jump: true,
    text: "Д-р. Кондраки: Тебе нечем заняться?! *Отворачивается, явно недовольный, что его потревожили.*",
    next: "ending"
  },
  
  ending: {
    background: "images/outside.png",
    text: "От грозных слов Кондраки у вас не выдержало сердце. На этом ваша история заканчивается. Нажмите на кнопку 'Далее', чтобы воскреснуть и изменить свою судьбу.",
    next: "choice2"
  }
};

function preloadStoryImages() {
  const images = new Set();

  Object.values(story).forEach(scene => {
    if (scene.background) {
      images.add(scene.background);
    }

    if (scene.character?.image) {
      images.add(scene.character.image);
    }
  });

  images.forEach(path => {
    const img = new Image();
    img.src = path;
  });
}

const screens = Object.fromEntries(
  ["title", "settings", "authors", "intro", "choice", "branch"].map(name => [
    name,
    document.getElementById(`${name}-screen`)
  ])
);

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const firefliesToggle = document.getElementById("fireflies-toggle");

const introNextButton = document.getElementById("intro-next-button");

const branchNextButton = document.getElementById("branch-next-button");


// СОСТОЯНИЕ ИГРЫ

let previousScreen = "title";
let musicWasStarted = false;
let currentSceneName = null;


// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    if (element) {
      element.hidden = key !== name;
    }
  });
}

function openSettings() {
  const visible = Object.keys(screens).find(
    key => screens[key] && !screens[key].hidden
  );

  if (visible && visible !== "settings") {
    previousScreen = visible;
  }

  showScreen("settings");
}

function closeSettings() {
  showScreen(previousScreen);
}


// ФОНОВЫЕ ИЗОБРАЖЕНИЯ

function setBackground(elementId, path) {
  const element = document.getElementById(elementId);

  if (!element) return;

  element.style.backgroundImage = path
    ? `url("${path}")`
    : "none";
}


// СПРАЙТЫ ПЕРСОНАЖЕЙ

function clearCharacter() {
  const sprite = document.getElementById("branch-character");

  if (!sprite) return;

  sprite.removeAttribute("src");
  sprite.alt = "";

  sprite.style.removeProperty("--sprite-scale");
  sprite.style.removeProperty("--sprite-x");
  sprite.style.removeProperty("--sprite-y");

  sprite.hidden = true;
}

function setCharacter(character) {
  const sprite = document.getElementById("branch-character");

  if (!sprite) return;

  if (!character || !character.image) {
    clearCharacter();
    return;
  }

  sprite.src = character.image;
  sprite.alt = character.alt || "";

  sprite.style.setProperty(
    "--sprite-scale",
    character.scale ?? 1
  );

  sprite.style.setProperty(
    "--sprite-x",
    `${character.x ?? 0}px`
  );

  sprite.style.setProperty(
    "--sprite-y",
    `${character.y ?? 0}px`
  );

  sprite.hidden = false;
}


// СИСТЕМА СЦЕН

function showScene(sceneName) {
  const scene = story[sceneName];

  if (!scene) {
    console.error(`Сцена "${sceneName}" не найдена в story`);
    return;
  }

  currentSceneName = sceneName;

  // Начальная сцена

  if (sceneName === "intro") {
    setBackground("intro-background", scene.background);

    document.getElementById("intro-text").textContent = scene.text;

    clearCharacter();

    introNextButton.hidden = !scene.next;

    showScreen("intro");
    return;
  }

  // Сцена выбора

  if (Array.isArray(scene.choices)) {
    setBackground("choice-background", scene.background);

    document.getElementById("choice-text").textContent = scene.text;

    const container = document.getElementById("choices");

    container.replaceChildren();

    scene.choices.forEach(option => {
      const button = document.createElement("button");

      button.className = "choice-button";
      button.textContent = option.label;

      button.addEventListener("click", () => {
        const nextScene = option.next ?? option.branch;

        if (nextScene) {
          showScene(nextScene);
        } else {
          console.error("У варианта выбора не указана следующая сцена.");
        }
      });

      container.append(button);
    });

    clearCharacter();

    showScreen("choice");
    return;
  }

  // Обычная сцена

  setBackground("branch-background", scene.background);

  setCharacter(scene.character);

  if (scene.jump) {
    jumpCharacter();
    }
  
  document.getElementById("branch-text").textContent = scene.text;

  branchNextButton.hidden = !scene.next;

  showScreen("branch");
}


// ПЕРЕХОД К СЛЕДУЮЩЕЙ СЦЕНЕ

function advanceScene() {
  if (!currentSceneName) return;

  const scene = story[currentSceneName];

  if (!scene || !scene.next) return;

  showScene(scene.next);
}


// НОВАЯ ИГРА

function startNewGame() {
  showScene("intro");
}


// МУЗЫКА

function setMusicEnabled(enabled) {
  if (!enabled) {
    music.pause();
  } else if (musicWasStarted) {
    music.play().catch(() => {});
  }
}


// СВЕТЛЯЧКИ

function setFirefliesEnabled(enabled) {
  document.body.classList.toggle(
    "fireflies-off",
    !enabled
  );
}

function jumpCharacter() {
    const sprite = document.getElementById("branch-character");

    if (!sprite || sprite.hidden) return;

    sprite.classList.remove("jumping");

    void sprite.offsetWidth;

    sprite.classList.add("jumping");

    sprite.addEventListener("animationend", () => {
        sprite.classList.remove("jumping");
    }, { once: true });
}

// СНЕГОПАД

const snowContainer = document.createElement("div");

snowContainer.id = "snow-container";

document.body.appendChild(snowContainer);


// Пути к изображениям снежинок

const snowImages = [
  "images/snowflake1.png",
  "images/snowflake2.png",
  "images/snowflake3.png",
  "images/snowflake4.png",
  "images/snowflake5.png",
  "images/snowflake5.png",
  "images/snowflake6.png"
];


// Настройки снегопада

const snowSettings = {
  interval: 150,
  minSize: 10,
  maxSize: 30,
  minDuration: 7,
  maxDuration: 15,
  maxDrift: 100
};


function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}


function createSnowflake() {
  const snowflake = document.createElement("img");

  snowflake.className = "snowflake";

  const snowToggle = document.getElementById("snow-toggle");

  snowflake.src = snowImages[
    Math.floor(Math.random() * snowImages.length)
  ];

  snowflake.alt = "";
  snowflake.draggable = false;

  const size = randomBetween(
    snowSettings.minSize,
    snowSettings.maxSize
  );

  const duration = randomBetween(
    snowSettings.minDuration,
    snowSettings.maxDuration
  );

  const drift = randomBetween(
    -snowSettings.maxDrift,
    snowSettings.maxDrift
  );

  const rotation = randomBetween(-360, 360);

  snowflake.style.left = Math.random() * 100 + "vw";

  snowflake.style.width = size + "px";
  snowflake.style.height = size + "px";

  snowflake.style.animationDuration = duration + "s";

  snowflake.style.setProperty(
    "--drift",
    drift + "px"
  );

  snowflake.style.setProperty(
    "--rotation",
    rotation + "deg"
  );

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, duration * 1000);
}


// Запуск снегопада

let snowInterval = null;

function setSnowEnabled(enabled) {
  if (enabled) {
    if (snowInterval === null) {
      snowInterval = setInterval(createSnowflake, snowSettings.interval);
    }
  } else {
    clearInterval(snowInterval);
    snowInterval = null;
    snowContainer.replaceChildren();
  }
}

const snowToggle = document.getElementById("snow-toggle");

snowToggle.addEventListener("change", () => {
  setSnowEnabled(snowToggle.checked);
});

setSnowEnabled(snowToggle.checked);

// ОБРАБОТЧИКИ КНОПОК


// Переходы между сценами

introNextButton.addEventListener("click", advanceScene);

branchNextButton.addEventListener("click", advanceScene);


// Главное меню

document.getElementById("new-game-button").addEventListener("click", () => {
  musicWasStarted = true;

  if (musicToggle.checked) {
    music.play().catch(() => {});
  }

  startNewGame();
});


document.getElementById("authors-button").addEventListener("click", () => {
  showScreen("authors");
});


document.getElementById("settings-back-button").addEventListener("click", closeSettings);


document.getElementById("authors-back-button").addEventListener("click", () => {
  showScreen("title");
});


document.querySelectorAll("[data-open-settings]").forEach(button => {
  button.addEventListener("click", openSettings);
});


// Настройки музыки

musicToggle.addEventListener("change", () => {
  setMusicEnabled(musicToggle.checked);
});


// Настройки светлячков

firefliesToggle.addEventListener("change", () => {
  setFirefliesEnabled(firefliesToggle.checked);
});

setFirefliesEnabled(firefliesToggle.checked);

// Запуск

preloadStoryImages();

showScreen("title");
