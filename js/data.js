window.REData = {
  cities:["Амстердам","Лондон","Берлин","Париж","Нью-Йорк","Лос-Анджелес","Токио","Сеул"],
  genres:[
    {name:"Cloud Rap",base:76,volatility:12,desc:"Атмосферное звучание и меланхоличные биты"},
    {name:"PluggnB",base:67,volatility:18,desc:"Мелодичный андеграунд и воздушные синты"},
    {name:"Rage",base:72,volatility:20,desc:"Энергичный звук и фестивальные припевы"},
    {name:"Hyperpop",base:58,volatility:22,desc:"Эксперименты, скорость и цифровой звук"},
    {name:"Drill",base:82,volatility:13,desc:"Жёсткий ритм и уличная эстетика"},
    {name:"Jersey Club",base:61,volatility:20,desc:"Быстрые клубные ритмы и семплы"},
    {name:"Phonk",base:78,volatility:16,desc:"Мемфисские сэмплы и плотный бас"},
    {name:"Emo Rap",base:64,volatility:15,desc:"Эмоциональные тексты и мелодичный рэп"},
    {name:"Boom Bap",base:54,volatility:9,desc:"Классические ударные и лирика"},
    {name:"Trap",base:88,volatility:11,desc:"808, хай-хэты и современный рэп"},
    {name:"Lo-fi Hip-Hop",base:52,volatility:10,desc:"Спокойные биты и расслабленная атмосфера"},
    {name:"Alternative R&B",base:59,volatility:13,desc:"Экспериментальный вокал и электронные текстуры"},
    {name:"Afrobeats",base:74,volatility:12,desc:"Мелодичные африканские ритмы"},
    {name:"UK Garage",base:57,volatility:17,desc:"Британские клубные грувы"},
    {name:"Indie Rock",base:48,volatility:8,desc:"Гитарное независимое звучание"},
    {name:"Pop Rap",base:80,volatility:9,desc:"Доступные мелодии и рэп-подача"},
    {name:"Experimental",base:38,volatility:24,desc:"Необычные структуры и смелые идеи"},
    {name:"Detroit Rap",base:56,volatility:18,desc:"Рваные флоу и минималистичные биты"},
    {name:"Sigilkore",base:31,volatility:26,desc:"Мрачная цифровая эстетика андеграунда"},
    {name:"Plugg",base:49,volatility:19,desc:"Лёгкие синты и пружинящий бас"},
    {name:"Digicore",base:42,volatility:25,desc:"Интернет-сцена и гиперцифровое звучание"},
    {name:"Grime",base:46,volatility:12,desc:"Британская MC-культура и резкие ритмы"},
    {name:"Witch House",base:28,volatility:21,desc:"Тёмная электроника и замедленные текстуры"},
    {name:"Afro Trap",base:63,volatility:15,desc:"Сочетание трэпа и африканских ритмов"},
    {name:"R&B",base:70,volatility:9,desc:"Вокал, грув и мелодичность"}
  ],
  skills:[
    {id:"vocal",name:"Вокал и исполнение",icon:"♫",desc:"Повышает качество исполнения и итоговую оценку релизов."},
    {id:"production",name:"Продакшен",icon:"▥",desc:"Улучшает качество записи и эффективность студийных сессий."},
    {id:"creativity",name:"Творчество",icon:"✧",desc:"Повышает оригинальность новых композиций."},
    {id:"marketing",name:"Продвижение",icon:"↗",desc:"Увеличивает охват рекламных кампаний и соцсетей."},
    {id:"stage",name:"Сценическое мастерство",icon:"▣",desc:"Подготовит артиста к концертам и большим площадкам."},
    {id:"business",name:"Бизнес",icon:"€",desc:"Откроет более выгодные контракты и деловые возможности."}
  ],
  shop:[
    {id:"tee",name:"Фирменный streetwear",type:"Одежда",price:180,prestige:3,desc:"Первый шаг к узнаваемому образу"},
    {id:"chain",name:"Серебряная цепь",type:"Аксессуар",price:420,prestige:6,desc:"Деталь для сценического образа"},
    {id:"designer",name:"Дизайнерский гардероб",type:"Одежда",price:1250,prestige:12,desc:"Новый уровень стиля"},
    {id:"scooter",name:"Городской скутер",type:"Транспорт",price:2400,prestige:8,desc:"Удобно перемещаться по городу"},
    {id:"sports",name:"Спортивное купе",type:"Автомобиль",price:14500,prestige:20,desc:"Первый серьёзный автомобиль"},
    {id:"luxury",name:"Премиальный автомобиль",type:"Автомобиль",price:52000,prestige:32,desc:"Статусная покупка для большой звезды"},
    {id:"loft",name:"Студийный лофт",type:"Недвижимость",price:28000,prestige:25,desc:"Собственное пространство для жизни и музыки"},
    {id:"villa",name:"Дом за городом",type:"Недвижимость",price:115000,prestige:48,desc:"Большая цель независимой карьеры"}
  ],
  platforms:[
    {id:"insta",name:"Instagram",icon:"◎",base:1.0,desc:"Визуальный образ и короткие видео"},
    {id:"tiktok",name:"TikTok",icon:"♪",base:1.35,desc:"Вирусные фрагменты и тренды"},
    {id:"youtube",name:"YouTube",icon:"▶",base:.85,desc:"Клипы, визуалайзеры и Shorts"},
    {id:"soundcloud",name:"SoundCloud",icon:"☁",base:1.1,desc:"Андеграунд-сцена и ранние релизы"}
  ],
  palettes:[["#293d5d","#6784ad"],["#5b3e63","#bd7b9d"],["#1f5357","#69a49b"],["#684d36","#c49a68"],["#33394e","#828eaa"],["#594c82","#a899d4"]],
  eventTemplates:[
    {title:"Плейлист редакции обновлён",text:"Музыкальные редакторы ищут новые имена. Качественный релиз может привлечь их внимание.",icon:"♫"},
    {title:"Локальная сцена активна",text:"Независимые артисты набирают обороты. Следите за новыми возможностями.",icon:"⌖"},
    {title:"Новый тренд в соцсетях",text:"Короткие музыкальные фрагменты всё чаще становятся началом больших хитов.",icon:"↗"},
    {title:"Жанровый поворот",text:"Слушатели открывают для себя новые звучания. Возможно, пришло время экспериментов.",icon:"◷"}
  ]
};
