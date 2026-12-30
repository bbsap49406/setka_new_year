const story = {
  intro: {
    background: "images/test image.jpg",
    text: "Вы просыпаетесь под столом конференц-зала Зоны 19. Вы не помните, как здесь оказались, и почему по вашей голове ползает карликовая мартышка.",
    next: "choice"
  },

  choice: {
    background: "images/test image.jpg",
    text: "Собравшись с силами, вы поднимаетесь, вытряхиваете оливье из карманов и решаете осмотреться. Куда хотите заглянуть?",
    choices: [
      {
        label: "Первый вариант",
        next: "first"
      },
      {
        label: "Второй вариант",
        next: "second"
      },
      {
        label: "Третий вариант",
        next: "third"
      }
    ]
  },

  first: {
    background: "images/branch-one-bg.jpg",
    character: {
      image: "images/branch-one-character.png",
      alt: "Персонаж первого варианта",
      scale: 1,
      x: 0,
      y: 0
    },
    text: "Текст первой ветки.",
    next: "common_scene"
  },

  second: {
    background: "images/branch-two-bg.jpg",
    character: {
      image: "images/branch-two-character.png",
      alt: "Персонаж второго варианта",
      scale: 1,
      x: 0,
      y: 0
    },
    text: "Текст второй ветки.",
    next: "common_scene"
  },

  third: {
    background: "images/branch-three-bg.jpg",
    character: {
      image: "images/branch-three-character.png",
      alt: "Персонаж третьего варианта",
      scale: 1,
      x: 0,
      y: 0
    },
    text: "Текст третьей ветки.",
    next: "common_scene"
  },

  common_scene: {
    background: "images/test image.jpg",
    character: null,
    text: "Вы закончили осмотр и возвращаетесь в конференц-зал. Независимо от того, куда вы ходили, вы снова оказываетесь здесь.",
    next: "ending"
  },

  ending: {
    background: "images/test image.jpg",
    character: null,
    text: "На этом ваша история заканчивается. Спасибо за игру!",
    next: null
  }
};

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

let branchNextButton = document.getElementById("branch-next-button");

if (!branchNextButton) {
  branchNextButton = document.createElement("button");
  branchNextButton.id = "branch-next-button";
  branchNextButton.className = "choice-button";
  branchNextButton.textContent = "Далее";
  screens.branch.append(branchNextButton);
}

let previousScreen = "title";
let musicWasStarted = false;
let currentSceneName = null;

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

function setBackground(elementId, path) {
  const element = document.getElementById(elementId);

  if (!element) return;

  element.style.backgroundImage = path
    ? `url("${path}")`
    : "none";
}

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

  // Сцена с вариантами выбора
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

function advanceScene() {
  if (!currentSceneName) return;

  const scene = story[currentSceneName];

  if (!scene || !scene.next) return;

  showScene(scene.next);
}

function startNewGame() {
  showScene("intro");
}

function setMusicEnabled(enabled) {
  if (!enabled) {
    music.pause();
  } else if (musicWasStarted) {
    music.play().catch(() => {});
  }
}

// Кнопки перехода между сценами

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
  document.body.classList.toggle(
    "fireflies-off",
    !firefliesToggle.checked
  );
});

document.body.classList.toggle(
  "fireflies-off",
  !firefliesToggle.checked
);

// Начальный экран

showScreen("title");
