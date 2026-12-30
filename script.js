const story = {
  intro: {
    background: "images/test image.jpg",
    text: "Вы просыпаетесь под столом конференц-зала Зоны 19. Вы не помните, как здесь оказались, и почему по вашей голове ползает карликовая мартышка."
  },
  choice: {
    background: "images/test image.jpg",
    text: "Собравшись с силами, вы поднимаетесь, вытряхиваете оливье из карманов и решаете осмотреться. Куда хотите заглянуть?",
    options: [
      { label: "Первый вариант", branch: "first" },
      { label: "Второй вариант", branch: "second" },
      { label: "Третий вариант", branch: "third" }
    ]
  },
  branches: {
    first: {
      background: "images/branch-one-bg.jpg",
      character: {
          image: "images/branch-one-character.png",
          scale: 1,
          x: 0,
          y: 0
      },
      text: "Текст первой ветки. Здесь игрок увидит отдельный фон, спрайт и эту реплику."
    },
    second: {
      background: "images/branch-two-bg.jpg",
      character: {
          image: "images/branch-one-character.png",
          scale: 1,
          x: 0,
          y: 0
      },
      characterAlt: "Персонаж второго варианта",
      text: "Текст второй ветки. Эта сцена использует собственные изображения."
    },
    third: {
      background: "images/branch-three-bg.jpg",
      character: {
          image: "images/branch-one-character.png",
          scale: 1,
          x: 0,
          y: 0
      },
      text: "Текст третьей ветки. Её фон и спрайт не зависят от остальных вариантов."
    }
  }
};

const screens = Object.fromEntries(
  ["title", "settings", "authors", "intro", "choice", "branch"].map(name =>
    [name, document.getElementById(`${name}-screen`)]
  )
);
const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const firefliesToggle = document.getElementById("fireflies-toggle");

let previousScreen = "title";
let musicWasStarted = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.hidden = key !== name;
  });
}

function openSettings() {
  const visible = Object.keys(screens).find(key => !screens[key].hidden);
  if (visible && visible !== "settings") previousScreen = visible;
  showScreen("settings");
}

function closeSettings() {
  showScreen(previousScreen);
}

function setBackground(elementId, path) {
  document.getElementById(elementId).style.backgroundImage =
    path ? `url("${path}")` : "none";
}

function startNewGame() {
  setBackground("intro-background", story.intro.background);
  document.getElementById("intro-text").textContent = story.intro.text;
  showScreen("intro");
}

function showChoices() {
  setBackground("choice-background", story.choice.background);
  document.getElementById("choice-text").textContent = story.choice.text;

  const container = document.getElementById("choices");
  container.replaceChildren();

  story.choice.options.forEach(option => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = option.label;
    button.addEventListener("click", () => showBranch(option.branch));
    container.append(button);
  });

  showScreen("choice");
}

function showBranch(name) {
  const branch = story.branches[name];
  if (!branch) {
    console.error(`Ветка "${name}" не найдена в story.branches`);
    return;
  }

  setBackground("branch-background", branch.background);
  const sprite = document.getElementById("branch-character");

  if (branch.character) {
    sprite.src = branch.character;
    sprite.alt = branch.characterAlt || "";
    sprite.hidden = false;
  } else {
    sprite.removeAttribute("src");
    sprite.alt = "";
    sprite.hidden = true;
  }

  document.getElementById("branch-text").textContent = branch.text;
  showScreen("branch");
}

function setMusicEnabled(enabled) {
  if (!enabled) {
    music.pause();
  } else if (musicWasStarted) {
    music.play().catch(() => {});
  }
}

document.getElementById("new-game-button").addEventListener("click", () => {
  musicWasStarted = true;
  if (musicToggle.checked) music.play().catch(() => {});
  startNewGame();
});

document.getElementById("intro-next-button").addEventListener("click", showChoices);
document.getElementById("authors-button").addEventListener("click", () => showScreen("authors"));
document.getElementById("settings-back-button").addEventListener("click", closeSettings);
document.getElementById("authors-back-button").addEventListener("click", () => showScreen("title"));

document.querySelectorAll("[data-open-settings]").forEach(button => {
  button.addEventListener("click", openSettings);
});

musicToggle.addEventListener("change", () => setMusicEnabled(musicToggle.checked));
firefliesToggle.addEventListener("change", () => {
  document.body.classList.toggle("fireflies-off", !firefliesToggle.checked);
});

document.body.classList.toggle("fireflies-off", !firefliesToggle.checked);
showScreen("title");
