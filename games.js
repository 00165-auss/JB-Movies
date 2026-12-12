const questions = [
  { clue: "🦁👑🌅", answer: "The Lion King", options: ["The Lion King", "Madagascar", "Tarzan", "Jungle Book"] },
  { clue: "🚢🧊💔", answer: "Titanic", options: ["Titanic", "Poseidon", "Avatar", "Waterworld"] },
  { clue: "🦈🌊🩸", answer: "Jaws", options: ["Jaws", "The Meg", "Deep Blue Sea", "Open Water"] },
  { clue: "👻📞🔪", answer: "Scream", options: ["Scream", "The Ring", "Insidious", "Halloween"] },
  { clue: "🕷️🧑🏙️", answer: "Spider-Man", options: ["Spider-Man", "Batman", "Ant-Man", "Daredevil"] },
  { clue: "🚀👽🌌", answer: "Alien", options: ["Alien", "Interstellar", "Gravity", "Star Wars"] },
  { clue: "🧙‍♂️💍🌋", answer: "The Lord of the Rings", options: ["The Lord of the Rings", "Harry Potter", "Willow", "Eragon"] },
  { clue: "🤡🎈🌧️", answer: "It", options: ["It", "Joker", "Poltergeist", "Annabelle"] }
];

const el = id => document.getElementById(id);
let order, index, score;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function start() {
  order = shuffle(questions);
  index = 0;
  score = 0;
  el("qtotal").textContent = order.length;
  el("result").hidden = true;
  el("clue").hidden = false;
  el("options").hidden = false;
  showQuestion();
}

function showQuestion() {
  const q = order[index];
  el("qnum").textContent = index + 1;
  el("score").textContent = score;
  el("clue").textContent = q.clue;
  el("feedback").textContent = "";
  el("next").hidden = true;

  el("options").innerHTML = "";
  shuffle(q.options).forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = opt;
    btn.addEventListener("click", () => choose(btn, opt));
    el("options").appendChild(btn);
  });
}

function choose(btn, opt) {
  const q = order[index];
  document.querySelectorAll(".option").forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add("correct");
  });

  if (opt === q.answer) {
    score++;
    el("feedback").textContent = "✅ Correct!";
  } else {
    btn.classList.add("wrong");
    el("feedback").textContent = "❌ It was " + q.answer;
  }
  el("score").textContent = score;
  el("next").textContent = index === order.length - 1 ? "See Result" : "Next";
  el("next").hidden = false;
}

el("next").addEventListener("click", () => {
  index++;
  if (index < order.length) {
    showQuestion();
  } else {
    el("clue").hidden = true;
    el("options").hidden = true;
    el("next").hidden = true;
    el("feedback").textContent = "";
    el("final").textContent = `You scored ${score} out of ${order.length}.`;
    el("result").hidden = false;
  }
});

el("restart").addEventListener("click", start);
el("year").textContent = new Date().getFullYear();
start();