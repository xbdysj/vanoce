"use strict";

const state = {
  ales: 0,
  alesova: 0,
  herbert: 0,
};

const speakerElement = document.getElementById("speaker");
const dialogueElement = document.getElementById("dialogue");
const choicesElement = document.getElementById("choices");
const choiceHeadingElement = document.getElementById("choice-heading");
const characterElements = [...document.querySelectorAll(".character")];

const scoreElements = {
  ales: document.getElementById("score-ales"),
  alesova: document.getElementById("score-alesova"),
  herbert: document.getElementById("score-herbert"),
};

const speakerCharacters = {
  Aleš: ["ales"],
  "Paní Alešová": ["alesova"],
  Alešová: ["alesova"],
  Herbert: ["herbert"],
  "Alešová a Herbert": ["alesova", "herbert"],
  "Aleš a paní Alešová": ["ales", "alesova"],
};

function updateScores() {
  scoreElements.ales.textContent = state.ales;
  scoreElements.alesova.textContent = state.alesova;
  scoreElements.herbert.textContent = state.herbert;
}

function setActiveCharacters(speaker) {
  const active = speakerCharacters[speaker] || [];
  characterElements.forEach((character) => {
    character.classList.toggle(
      "speaking",
      active.includes(character.dataset.character),
    );
  });
}

function setChoices(options, heading) {
  choicesElement.replaceChildren();
  choiceHeadingElement.textContent = heading;

  options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = option.label;
    button.addEventListener("click", option.onSelect);
    choicesElement.append(button);
  });
}

function speak(speaker, text, onContinue) {
  speakerElement.textContent = speaker;
  dialogueElement.textContent = text;
  setActiveCharacters(speaker);
  setChoices(
    [{ label: "Pokračovat", onSelect: onContinue }],
    "Příběh pokračuje",
  );
}

function showChoices(prompt, options) {
  speakerElement.textContent = "Rozhodnutí";
  dialogueElement.textContent = prompt;
  setActiveCharacters("");
  setChoices(options, "Vyber jednu z možností");
}

function speakSequence(lines, onComplete) {
  let index = 0;

  function showNext() {
    if (index >= lines.length) {
      onComplete();
      return;
    }

    const line = lines[index];
    index += 1;
    speak(line.speaker, line.text, showNext);
  }

  showNext();
}

function startGame() {
  state.ales = 0;
  state.alesova = 0;
  state.herbert = 0;
  updateScores();

  speak(
    "Vypravěč",
    "Aleš jde nakupovat dárky a kupuje dárek pro paní Alešovou, která má ráda dinosaury, ale nechce to přiznat.",
    () => {
      showChoices("Co má Aleš koupit?", [
        {
          label: "Koupit dinosaura",
          onSelect: () => {
            state.alesova += 2;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Paní Alešová",
                  text: "Překvapilo mě, jak jsi pozorný, Aleši!",
                },
              ],
              startDinner,
            );
          },
        },
        {
          label: "Koupit novou kabelku",
          onSelect: () => {
            state.alesova += 1;
            updateScores();
            speakSequence(
              [{ speaker: "Paní Alešová", text: "Děkuji!" }],
              startDinner,
            );
          },
        },
      ]);
    },
  );
}

function startDinner() {
  speak(
    "Vypravěč",
    "Na vánoce k panu Alešovi a paní Alešové přišel na návštěvu pan Herbert z Německa. Společně usedli k vánoční večeři a paní Alešová řekla Alešovi, aby zapnul hudbu.",
    () => {
      showChoices("Co má Aleš udělat?", [
        {
          label: "Zapnout ČRO Sever, kde je pan Míra a hraje písničky na přání",
          onSelect: () => {
            state.alesova -= 1;
            state.herbert += 2;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Paní Alešová",
                  text: "Co to zase Aleš pouští za hňupiny?",
                },
                {
                  speaker: "Herbert",
                  text: "Pana Míru poslouchám denně! Jsem potěšen tvým vkusem, příště ti nechám něco zahrát.",
                },
              ],
              startTelevision,
            );
          },
        },
        {
          label: "Pustit CD s koledami",
          onSelect: () => {
            state.alesova += 1;
            state.herbert += 1;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Alešová a Herbert",
                  text: "To jsi pustil dobře, Aleši!",
                },
              ],
              startTelevision,
            );
          },
        },
        {
          label: "Říct, že nic hrát nebude a že má být u večeře klid",
          onSelect: () => {
            state.alesova += 2;
            state.herbert -= 1;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Vypravěč",
                  text: "Paní Alešová má ráda klid a v duchu je za něj ráda, protože hudbu navrhla jen kvůli panu Herbertovi.",
                },
                {
                  speaker: "Herbert",
                  text: "To je škoda, ale přežiju to.",
                },
              ],
              startTelevision,
            );
          },
        },
      ]);
    },
  );
}

function startTelevision() {
  speak(
    "Vypravěč",
    "Všichni dojedli a jdou si pustit televizi, kde ČT vyrobila novou pohádku. Pohádka skončila a jejich názory jsou celkem odlišné. Pan Herbert si myslí, že je pohádka úplná katastrofa a Českou televizi by zakázal. Paní Alešová ale říká, že to nebylo zas tak špatné, protože se jí líbil herec hlavní postavy.",
    () => {
      showChoices("Jaký názor Aleš vyjádří?", [
        {
          label: "Přiklonit se k panu Herbertovi",
          onSelect: () => {
            state.alesova -= 1;
            state.herbert += 1;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Herbert",
                  text: "Vůbec nechápu, jak se na tom může paní Alešové něco líbit. Aleši, žiješ s divnou paní!",
                },
              ],
              () => {
                showChoices("Jak Aleš odpoví?", [
                  {
                    label: "Říct, že paní Alešová je hrozná",
                    onSelect: () => {
                      state.alesova -= 2;
                      updateScores();
                      speakSequence(
                        [
                          {
                            speaker: "Aleš",
                            text: "Paní Alešová je hrozná.",
                          },
                        ],
                        finishMovie,
                      );
                    },
                  },
                  {
                    label: "Říct, že má paní Alešovou rád a Herbert ji nemá urážet",
                    onSelect: () => {
                      state.herbert -= 1;
                      state.alesova += 2;
                      updateScores();
                      speakSequence(
                        [
                          {
                            speaker: "Aleš",
                            text: "Mám paní Alešovou rád. Herberte, neurážej ji!",
                          },
                        ],
                        finishMovie,
                      );
                    },
                  },
                ]);
              },
            );
          },
        },
        {
          label: "Přiklonit se k paní Alešové",
          onSelect: () => {
            state.herbert -= 1;
            state.alesova += 1;
            updateScores();
            speakSequence(
              [
                { speaker: "Herbert", text: "Nechápu váš vkus." },
                {
                  speaker: "Paní Alešová",
                  text: "Jsem ráda, že si to nemyslím sama.",
                },
              ],
              finishMovie,
            );
          },
        },
        {
          label: "Říct, že jsou oba mimo a pohádka byla velmi dobrá",
          onSelect: () => {
            state.alesova -= 1;
            state.herbert -= 1;
            updateScores();
            speakSequence(
              [
                {
                  speaker: "Alešová a Herbert",
                  text: "Aleši, ty jsi nějak mimo!",
                },
              ],
              finishMovie,
            );
          },
        },
      ]);
    },
  );
}

function finishMovie() {
  if (state.herbert >= 0) {
    state.herbert += 1;
    state.alesova += 1;
    updateScores();
    speakSequence(
      [
        {
          speaker: "Vypravěč",
          text: "Potom si společně pustili ještě Pelíšky a to všechny uklidnilo. Pak Herbert odjel a manželé Alešovi zůstali doma sami.",
        },
      ],
      continueAfterHerbert,
    );
    return;
  }

  state.herbert -= 1;
  updateScores();
  speakSequence(
    [
      {
        speaker: "Vypravěč",
        text: "Potom Herbert, začínaje mít pochybnosti o svých přátelích, rozhodl se odjet.",
      },
    ],
    continueAfterHerbert,
  );
}

function continueAfterHerbert() {
  if (state.alesova >= 0) {
    runHappyEnding();
  } else {
    runSadEnding();
  }
}

function runHappyEnding() {
  state.herbert = state.herbert >= 0 ? 1 : 0;
  updateScores();

  if (state.herbert === 1) {
    speakSequence(
      [
        {
          speaker: "Paní Alešová",
          text: "To byl ale krásný večer. Myslím, že Herbert si ho určitě užil s námi. Teď bychom ale mohli jít spát.",
        },
        {
          speaker: "Aleš a paní Alešová",
          text: "Aleš a paní Alešová si ještě vyšli na hezkou procházku a potom šli spát.",
        },
      ],
      () => {
        state.alesova += 1;
        updateScores();
        finishGame();
      },
    );
    return;
  }

  speakSequence(
    [
      {
        speaker: "Paní Alešová",
        text: "Byl to celkem hezký večer, ale škoda, že si ho pan Herbert tolik neužil. Teď ale pojďme spát.",
      },
    ],
    finishGame,
  );
}

function runSadEnding() {
  state.herbert = state.herbert >= 0 ? 1 : 0;
  updateScores();

  const text =
    state.herbert === 1
      ? "Jsem ráda, že jste si to užili spolu užili večer! To, že jsem si ho neužla já vám asi nevadí. Za trest teď jdeme spát."
      : "Doufám že jsi na sebe hrdý. Dokázal jsi popudit mně i pana Herberta zároveň. Teď jdeme za trest spát.";

  speakSequence(
    [{ speaker: "Paní Alešová", text }],
    finishGame,
  );
}

function finishGame() {
  updateScores();
  showChoices("Konec příběhu. Chceš si zahrát znovu?", [
    { label: "Zahrát znovu", onSelect: startGame },
  ]);
}

document.getElementById("restart").addEventListener("click", startGame);
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  startGame();
});

startGame();
