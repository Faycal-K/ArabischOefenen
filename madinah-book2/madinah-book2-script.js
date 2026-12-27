const arabicWords = [
  "غَبِيٌّ",
  "غَالٍ",
  "دُولَارٌ",
  "دُولَارَاتٌ",
  "يَهُودٌ",
  "رُوبِيَّةٌ",
  "يَهُودِيٌّ",
  "صَفْحَةٌ",
  "أَلْفٌ",
  "خُلُقٌ",
  "مِائَةٌ",
  "ذَكِيٌّ",
  "مُتَزَوِّجٌ",
  "عَزَبٌ",
  "كُمٌّ",
  "نَاجِحٌ",
  "مُعْجَمٌ",
  "لِقَاءٌ",
  "جَيِّدٌ",
  "جَيْبٌ",
  "نَهْرٌ",
  "بَرْقِيَّةٌ",
  "مَصْرِفٌ",
  "أَنَا مَسْرُورٌ بِلِقَائِكَ",
  "مَكْتَبُ الْبَرِيدِ",
  "أَثْمَانٌ",
  "الْأَزْهَرُ",
  "عَالَمٌ",
  "سِنٌّ",
  "فِي الْمَنَامِ",
  "كَوْكَبٌ",
  "كَوَاكِبُ",
  "فَرِيقٌ",
  "فُرَقَاءُ",
  "نَوَافِذُ",
  "شَقِيقٌ",
  "أَشِقَّاءُ",
  "لَاعِبٌ",
  "لَاعِبُونَ",
  "شَهْرٌ",
  "أَشْهُرٌ",
  "شُهُورٌ",
  "مَهْجَعٌ",
  "مَهَاجِعُ",
  "كَسْلَى",
  "رُوبِيَّاتٌ",
  "صَفَحَاتٌ",
  "أَخْلَاقٌ",
  "أَذْكِيَاءُ",
  "أَعْزَبُونَ",
  "أَكْمَامٌ",
  "نَاجِحُونَ",
  "مَعَاجِمُ",
  "جُيُوبٌ",
  "بَرْقِيَّاتٌ",
  "مَصَارِفُ",
];

const dutchWords = [
  "dom",
  "duur",
  "dollar",
  "dollars",
  "Joden",
  "roepie",
  "een Jood",
  "bladzijde",
  "duizend",
  "manieren",
  "honderd",
  "intelligent",
  "getrouwd",
  "ongehuwd",
  "een mouw",
  "een geslaagde",
  "een woordenboek",
  "een ontmoeting",
  "goed",
  "een zak",
  "een rivier",
  "een telegram",
  "een bank",
  "ik ben blij je te ontmoeten",
  "het postkantoor",
  "prijzen",
  "Al-Azhar",
  "wereld",
  "leeftijd / een tand",
  "in de droom",
  "een ster",
  "sterren",
  "een team",
  "teams",
  "ramen",
  "een broer",
  "broers",
  "een speler",
  "spelers",
  "een maand",
  "maanden",
  "maanden",
  "een slaapplaats",
  "slaapplaatsen",
  "lui",
  "roepies",
  "bladzijden",
  "manieren",
  "intelligenten",
  "ongehuwden",
  "mouwen",
  "geslaagden",
  "woordenboeken",
  "zakken",
  "telegrammen",
  "banken",
];

//Function to generate random numbers. Will be used for indexes.
function generateNum() {
  //generate a random number
  return (num = Math.floor(Math.random() * arabicWords.length));
}

//Saving elements as variables
let arabicWord = document.getElementById("arabic-word");
let userAnswer = document.getElementById("user-answer");
let result = document.getElementById("result");
let question = document.getElementById("question");
let startGame = document.getElementById("start-game");
let nextQuestion = document.getElementById("next-question");
let correct = document.getElementById("correct");
let incorrect = document.getElementById("incorrect");

//Generate random index
let randIndex = generateNum();

function playGame() {
  //Clear input field because user might have played before
  userAnswer.value = ""; //Clear input field after each question

  //Game will be called via a button in the HTML file
  arabicWord.innerHTML = arabicWords[randIndex]; //Display a random Arabic Word

  //Show the elements needed to play the game
  question.style.display = "block";
  userAnswer.style.display = "block";
  nextQuestion.style.display = "block";

  //Hide the start game button since the game is started already
  startGame.style.display = "none";
}

function next() {
  //This functions compares answers, output result and loads the next question
  let currentUserAnswer = userAnswer.value.toLowerCase(); //Save current user's answer
  correctAnswer = dutchWords[randIndex].toLowerCase(); //Save correct answer

  //Check if answer is correct
  if (currentUserAnswer === correctAnswer) {
    correct.style.display = "block";
    incorrect.style.display = "none";
  } else {
    correct.style.display = "none";
    incorrect.style.display = "block";
  }

  //Output the question, user's answer and correct answer
  result.innerHTML = `
  <ul>
  <li>Vorige vraag: <span class="thick big-word">${arabicWords[randIndex]}</span></li>
  <li>Je antwoord: <span class ="thick">${currentUserAnswer}</span></li>
  <li>Juiste antwoord: <span class="thick">${correctAnswer}</span></li>
  </ul>
  `;

  randIndex = generateNum(); //Generate another random index after each question
  userAnswer.value = ""; //Clear input field after each question
  arabicWord.innerHTML = arabicWords[randIndex]; //Display next question
}
