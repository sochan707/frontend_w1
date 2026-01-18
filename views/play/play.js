// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";

}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  show(dom_quiz);
  hide(dom_start);
  renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
  let q = questions[runningQuestionIndex];
  dom_question.innerHTML = q.title;
  dom_choiceA.innerHTML = q.choiceA;
  dom_choiceB.innerHTML = q.choiceB;
  dom_choiceC.innerHTML = q.choiceC;
  dom_choiceD.innerHTML = q.choiceD;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view\
  if (questions[runningQuestionIndex].correct === answer){
    score++;
  }
  runningQuestionIndex++;

  if(runningQuestionIndex < questions.length){
    renderQuestion();
  } else{
    hide(dom_quiz);
    show(dom_score);
    renderSCore();
  }

}

function renderSCore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  const scoreP = 100 * score / questions.length;
  const emoji = document.createElement("img");

  if (scoreP < 20){
    emoji.src = "../../img/20.png";
  } else if (scoreP >= 20 && scoreP < 40){
    emoji.src = "../../img/40.png";
  } else if (scoreP >= 40 && scoreP < 60){
    emoji.src = "../../img/60.png";
  } else if (scoreP >= 60 && scoreP < 80){
    emoji.src = "../../img/80.png";
  } else {
    emoji.src = "../../img/100.png";
  }

  let textP = document.createElement("h2");
  textP.innerHTML = scoreP + "%";
  dom_score.appendChild(emoji);
  dom_score.appendChild(textP);

}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
