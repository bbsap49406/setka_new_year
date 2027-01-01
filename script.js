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
    background: "images/test image.jpg",
    character: {
      image: "images/rat.png",
      alt: "R.A.T.",
      scale: 1.2,
      x: 0,
      y: -300
    },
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
      { label: "Вернуться", next: "choice1" }
      ]
  },

  drew: {
    background: "images/main.png",
    character: {
      image: "images/andrewflamel.png",
      alt: "Andrew + Flamel",
      scale: 2.0,
      x: 0,
      y: -200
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
      y: -200
    },
    text: "Вы решаете не мешать Эндрю и Фламелю выяснять отношения.",
    next: "table2"
  },

   jerry: {
    background: "images/main.png",
    character: {
      image: "images/jeremy.PNG",
      alt: "Chudov",
      scale: 1.7,
      x: 0,
      y: -200
    },
    text: "Джереми Развлечудов: Ого. Привет-привет, друг! Счастливого Рождества.",
    next: "jerry1"
  },

   jerry1: {
    background: "images/main.png",
    character: {
      image: "images/jeremy.PNG",
      alt: "Chudov",
      scale: 1.7,
      x: 0,
      y: -200
    },
    text: "Джереми Развлечудов: Не спрашивай, почему я здесь.",
    next: "table2"
  },

  gale: {
    background: "images/main.png",
    character: {
      image: "images/main.png",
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
    background: "images/closet.jpg",
    text: "Ёлка сверкает разноцветными огоньками, радуя глаз в полутёмном главном зале.",
    next: "tree1"
  },
  
  tree1: {
    background: "images/closet.jpg",
    text: "К сожалению, вам трудно насладиться её красотой из-за чьего-то недовольного ворчания.",
    next: "bumaro"
  },
  
  bumaro: {
    background: "images/rest.png",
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
    background: "images/rest.png",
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
    background: "images/rest.png",
    text: "Куда хотите заглянуть?",
    choices: [
      { label: "Посмотреть под ёлку", next: "gay" },
      { label: "Исследовать шёпот из-за ёлки", next: "bist" },
      { label: "Вернуться", next: "choice1" }
      ]
  },

  gay: {
    background: "images/test image.jpg",
    text: "Вы чувствуете, что чуть на кого-то не наступили...",
    next: "gay1"
  },

  gay1: {
    background: "images/rest.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Клеф: Брайт, слезь с меня, иначе я сейчас обоссусь. Последняя бутылка шампанского явно была лишней.",
    next: "gay2"
  },

  gay2: {
    background: "images/rest.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Брайт: Можешь обоссаться, я разрешаю. У меня всё болит после конкурса танцев, я и пальцем сейчас не пошевелю.",
    next: "gay3"
  },
  
   gay3: {
    background: "images/rest.png",
    character: {
      image: "images/gay.png",
      alt: "Gay",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Клеф: Вот засранец.",
    next: "tree3"
  },

  bist: {
    background: "images/test image.jpg",
    text: "Только заглянув за ёлку, вы поняли: ОВБ не дремлет.",
    next: "bist1"
  },

  bist1: {
    background: "images/rest.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Наталья: Вы задержаны за подозрение в соучастии духу нового года!",
    next: "bist2"
  },

  bist2: {
    background: "images/rest.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Особист: Дальше проход закрыт!",
    next: "bist3"
  },

  bist3: {
    background: "images/rest.png",
    character: {
      image: "images/nataosobist.PNG",
      alt: "Bist",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Заплатив штраф за несанкционированное праздничное настроение, вы удаляетесь.",
    next: "tree3"
  },
  
  window: {
    background: "images/rest.png",
    text: "На улице всё ещё темно: видимо, сейчас раннее утро. Вы решаете протереть окно...",
    next: "screen"
  },

  screen: {
    background: "images/wall.png",
    character: {
      image: "images/screen.png",
      alt: "Screen",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Вы слышите тяжёлое дыхание Скринрайтера и не чувствуете ничего хорошего по этому поводу.",
    next: "window1"
  },

  window1: {
    background: "images/rest.png",
    text: "Чтобы забыть о произошедшем, вы решаете осмотреться дальше.",
    choices: [
      { label: "Идти на шёпот", next: "twin" },
      { label: "Идти на храп", next: "crow" },
      { label: "Идти на крики", next: "cable" },
      { label: "Вернуться", next: "choice1" }
      ]
  },
  
twin: {
  background: "images/main.png",
  character: {
      image: "images/twin1.png",
      alt: "twin",
      scale: 1.7,
      x: 0,
      y: -300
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
      y: -300
    },
    text: "...",
    next: "window1"
  },

  crow: {
    background: "images/main.png",
    character: {
      image: "images/crow.PNG",
      alt: "crow",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Кроу: Хрррр мимими... Хррр мимими...",
    next: "crow1"
  },
  
  crow1: {
    background: "images/main.png",
    character: {
      image: "images/crow.PNG",
      alt: "crow",
      scale: 1.7,
      x: 0,
      y: -300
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
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Каин: Господи, дай мне сил пережить это утро...",
    next: "cable2"
  },

cable2: {    
    background: "images/main.png",
    character: {
      image: "images/cain.png",
      alt: "cain",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Каин: И, пожалуйста, сделай так, чтобы Авель сегодня молчал.",
    next: "cable3"
  },

cable3: {    
    background: "images/main.png",
    character: {
      image: "images/abel.png",
      alt: "abel",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Авель: С Новым годом, ублюдок!",
    next: "cable4"
  },

cable4: {    
    background: "images/main.png",
    character: {
      image: "images/abel.png",
      alt: "abel",
      scale: 1.7,
      x: 0,
      y: -300
    },
    text: "Авель: Чего смотришь? Тебе тоже могу показать!",
    next: "window1"
  },
  
  ending: {
    background: "images/test image.jpg",
    character: null,
    text: "На этом ваша история заканчивается. Спасибо за игру!",
    next: null
  }
};


// ЭЛЕМЕНТЫ САЙТА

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

setInterval(createSnowflake, snowSettings.interval);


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

showScreen("title");
