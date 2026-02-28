const questions = [
  {
    question: "JavaScript'da qaysi biri massiv?",
    answers: [
      { text: "{}", correct: false },
      { text: "[]", correct: true },
      { text: "()", correct: false },
    ],
  },
  {
    question: "React nima?",
    answers: [
      { text: "Framework", correct: false },
      { text: "Kutubxona", correct: true },
      { text: "Til", correct: false },
    ],
  },
  {
    question: "Frontend qaysi biri?",
    answers: [
      { text: "HTML", correct: true },
      { text: "Node.js", correct: false },
      { text: "MongoDB", correct: false },
    ],
  },
  {
    question: "JavaScript'da o‘zgaruvchi e’lon qilish qaysi kalit so‘z bilan?",
    answers: [
      { text: "var / let / const", correct: true },
      { text: "define", correct: false },
      { text: "int", correct: false },
    ],
  },
  {
    question: "Qaysi biri arrow function?",
    answers: [
      { text: "function test() {}", correct: false },
      { text: "() => {}", correct: true },
      { text: "def test()", correct: false },
    ],
  },
  {
    question: "DOM nima?",
    answers: [
      { text: "Ma’lumotlar bazasi", correct: false },
      { text: "HTML hujjatni JS orqali boshqarish modeli", correct: true },
      { text: "Server texnologiya", correct: false },
    ],
  },
  {
    question: "CSS nima uchun ishlatiladi?",
    answers: [
      { text: "Logika yozish uchun", correct: false },
      { text: "Sahifa dizayni uchun", correct: true },
      { text: "Server yaratish uchun", correct: false },
    ],
  },
  {
    question: "Qaysi biri loop (takrorlash)?",
    answers: [
      { text: "if / else", correct: false },
      { text: "for", correct: true },
      { text: "switch", correct: false },
    ],
  },
  {
    question: "Array uzunligini olish uchun nima ishlatiladi?",
    answers: [
      { text: "size()", correct: false },
      { text: "length", correct: true },
      { text: "count()", correct: false },
    ],
  },
  {
    question: "LocalStorage nima?",
    answers: [
      { text: "Server xotirasi", correct: false },
      { text: "Brauzerda ma’lumot saqlash joyi", correct: true },
      { text: "React hook", correct: false },
    ],
  },
  {
    question: "Qaysi biri JavaScript ma’lumot turi?",
    answers: [
      { text: "string", correct: true },
      { text: "float16", correct: false },
      { text: "character", correct: false },
    ],
  },
  {
    question: "JSON nima?",
    answers: [
      { text: "Dasturlash tili", correct: false },
      { text: "Ma’lumot almashish formati", correct: true },
      { text: "CSS framework", correct: false },
    ],
  },
  {
    question: "Qaysi operator tenglikni tekshiradi (qiymat + tur)?",
    answers: [
      { text: "==", correct: false },
      { text: "===", correct: true },
      { text: "=", correct: false },
    ],
  },
  {
    question: "Fetch nima qiladi?",
    answers: [
      { text: "Dizayn chizadi", correct: false },
      { text: "API’dan ma’lumot olib keladi", correct: true },
      { text: "Ma’lumot saqlaydi", correct: false },
    ],
  },
  {
    question: "Qaysi biri event?",
    answers: [
      { text: "click", correct: true },
      { text: "console.log", correct: false },
      { text: "setTimeout", correct: false },
    ],
  },
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const app = document.getElementById("app");

function showQuestion() {
  const q = questions[current];
  questionEl.innerText = q.question;
  answersEl.innerHTML = "";
  progressEl.innerText = `Savol ${current + 1} / ${questions.length}`;

  q.answers.forEach((answer) => {
    const btn = document.createElement("button");
    btn.innerText = answer.text;
    btn.onclick = () => handleAnswer(answer.correct);
    answersEl.appendChild(btn);
  });
}

function handleAnswer(correct) {
  if (correct) score++;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  let message = "";

  if (score === questions.length) {
    message = "🔥 A’lo! Frontend senga juda mos!";
  } else if (score >= 1) {
    message = "🙂 Yaxshi, lekin yana mashq qil!";
  } else {
    message = "📘 Avval JS asoslarini mustahkamlash kerak.";
  }

  app.innerHTML = `
    <div class="result">
      <h2>Natija</h2>
      <p>${message}</p>
      <p><strong>${score} / ${questions.length}</strong></p>
      <button onclick="location.reload()">Qayta boshlash</button>
    </div>
  `;
}

showQuestion();
