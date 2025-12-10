const screens = {
  menu: document.getElementById('main-menu'),
  quiz: document.getElementById('quiz-screen'),
  result: document.getElementById('result-screen')
};

let currentSubject = '';
let score = 0;
let currentQuestionIndex = 0;

const questions = {
  math: [
    { q: "2 + 2 = ?", options: ["3", "4", "5", "6"], correct: "4" },
    { q: "5 - 3 = ?", options: ["1", "2", "3", "4"], correct: "2" },
    { q: "10 ÷ 2 = ?", options: ["2", "4", "5", "6"], correct: "5" },
    { q: "3 × 4 = ?", options: ["7", "8", "10", "12"], correct: "12" },
    { q: "9 - 6 = ?", options: ["1", "2", "3", "4"], correct: "3" },
    { q: "8 + 1 = ?", options: ["9", "10", "11", "8"], correct: "9" },
    { q: "6 × 2 = ?", options: ["10", "12", "14", "8"], correct: "12" },
    { q: "12 ÷ 3 = ?", options: ["4", "3", "6", "2"], correct: "4" },
    { q: "7 + 5 = ?", options: ["11", "12", "13", "14"], correct: "12" },
    { q: "15 - 7 = ?", options: ["8", "7", "6", "9"], correct: "8" }
  ],
  english: [
    { q: "Opposite of 'hot'?", options: ["cold", "warm", "sun", "heat"], correct: "cold" },
    { q: "Plural of 'cat'?", options: ["cats", "cat", "cates", "cattie"], correct: "cats" },
    { q: "Opposite of 'up'?", options: ["down", "top", "over", "under"], correct: "down" },
    { q: "Synonym of 'big'?", options: ["huge", "tiny", "small", "short"], correct: "huge" },
    { q: "Opposite of 'fast'?", options: ["slow", "run", "quick", "move"], correct: "slow" },
    { q: "Plural of 'dog'?", options: ["dogs", "doges", "dog", "dogg"], correct: "dogs" },
    { q: "Opposite of 'happy'?", options: ["sad", "funny", "angry", "good"], correct: "sad" },
    { q: "What comes after 'B'?", options: ["C", "A", "D", "E"], correct: "C" },
    { q: "Opposite of 'day'?", options: ["night", "light", "sun", "evening"], correct: "night" },
    { q: "Plural of 'apple'?", options: ["apples", "apple", "appls", "appless"], correct: "apples" }
  ],
  /*hindi: [
    { q: "‘Paani’ ka English word kya hai?", options: ["Water", "Milk", "Juice", "Food"], correct: "Water" },
    { q: "‘Bada’ ka opposite kya hai?", options: ["Chhota", "Lamba", "Mota", "Sundar"], correct: "Chhota" },
    { q: "‘Kutta’ ka English word kya hai?", options: ["Dog", "Cat", "Cow", "Goat"], correct: "Dog" },
    { q: "‘Din’ ka opposite kya hai?", options: ["Raat", "Dhoop", "Savera", "Subah"], correct: "Raat" },
    { q: "‘Maa’ ka English word kya hai?", options: ["Mother", "Father", "Sister", "Brother"], correct: "Mother" },
    { q: "‘Pita’ ka English word kya hai?", options: ["Father", "Mother", "Brother", "Uncle"], correct: "Father" },
    { q: "‘Aankh’ ka English word kya hai?", options: ["Eye", "Ear", "Nose", "Mouth"], correct: "Eye" },
    { q: "‘Haath’ ka English word kya hai?", options: ["Hand", "Head", "Leg", "Foot"], correct: "Hand" },
    { q: "‘Roti’ ka English word kya hai?", options: ["Bread", "Rice", "Cake", "Milk"], correct: "Bread" },
    { q: "‘Sundar’ ka opposite kya hai?", options: ["Bura", "Kharab", "Kurup", "Ganda"], correct: "Kurup" }
  ],*/

  hindi: [
    { 
      q: "सूर्य किस दिशा से उगता है?", 
      options: ["पूर्व", "पश्चिम", "उत्तर", "दक्षिण"], 
      correct: "पूर्व" 
    },
    { 
      q: "भारत का राष्ट्रीय पशु कौन सा है?", 
      options: ["हाथी", "शेर", "बाघ", "गैंडा"], 
      correct: "बाघ" 
    },
    { 
      q: "गंगा नदी किस राज्य से होकर बहती है?", 
      options: ["उत्तर प्रदेश", "राजस्थान", "महाराष्ट्र", "कर्नाटक"], 
      correct: "उत्तर प्रदेश" 
    },
    { 
      q: "भारत का राष्ट्रीय फूल कौन सा है?", 
      options: ["कमल", "गुलाब", "सूरजमुखी", "जास्मीन"], 
      correct: "कमल" 
    },
    { 
      q: "हिमालय की सबसे ऊँची चोटी कौन सी है?", 
      options: ["कंचनजंगा", "माउंट एवरेस्ट", "नंदा देवी", "धौलागिरी"], 
      correct: "माउंट एवरेस्ट" 
    },
    { 
      q: "राष्ट्रपति भवन भारत की राजधानी में कहाँ स्थित है?", 
      options: ["दिल्ली", "मुंबई", "कोलकाता", "चेन्नई"], 
      correct: "दिल्ली" 
    },
    { 
      q: "तीर्थराज कहलाने वाला शहर कौन सा है?", 
      options: ["काशी", "अयोध्या", "राजगीर", "हरिद्वार"], 
      correct: "काशी" 
    },
    { 
      q: "हवा का दबाव मापने वाला यंत्र क्या कहलाता है?", 
      options: ["बारोमीटर", "थर्मामीटर", "हाइड्रोमीटर", "सिस्कोमीटर"], 
      correct: "बारोमीटर" 
    },
    { 
      q: "भारत का राष्ट्रीय पक्षी कौन सा है?", 
      options: ["मोर", "कौआ", "तोता", "कबूतर"], 
      correct: "मोर" 
    },
    { 
      q: "सभी पक्षियों का राजा कौन सा माना जाता है?", 
      options: ["मोर", "गरुड़", "सारस", "राजहंस"], 
      correct: "गरुड़" 
    }
  ],
   logic: [
    { q: "Which is different: apple, banana, car, orange?", options: ["apple", "banana", "car", "orange"], correct: "car" },
    { q: "If 2 cats = 4 legs, then 3 cats = ?", options: ["4", "5", "6", "8"], correct: "6" },
    { q: "Find odd: 2, 4, 6, 9", options: ["2", "4", "6", "9"], correct: "9" },
    { q: "Next in series: 2, 4, 6, ?", options: ["7", "8", "9", "10"], correct: "8" },
    { q: "Which shape has 3 sides?", options: ["Triangle", "Square", "Circle", "Rectangle"], correct: "Triangle" },
    { q: "Find odd: Cat, Dog, Tiger, Car", options: ["Cat", "Dog", "Tiger", "Car"], correct: "Car" },
    { q: "Next in series: A, B, C, ?", options: ["D", "E", "F", "G"], correct: "D" },
    { q: "5 + ? = 10", options: ["4", "5", "6", "7"], correct: "5" },
    { q: "Which is bigger: 7 or 9?", options: ["7", "9", "Equal", "None"], correct: "9" },
    { q: "Which is different: Red, Blue, Mango, Green?", options: ["Red", "Blue", "Mango", "Green"], correct: "Mango" }
  ]
};

function showScreen(screen) {
  for (let key in screens) screens[key].classList.remove('active');
  screens[screen].classList.add('active');
}

function startQuiz() {
  currentSubject = document.getElementById('subject').value;
  if (!currentSubject) return alert("Please select a subject!");
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById('subject-title').innerText = `Subject: ${currentSubject.toUpperCase()}`;
  showScreen('quiz');
  showQuestion();
}

function showQuestion() {
  const subjectQuestions = questions[currentSubject];
  if (currentQuestionIndex < subjectQuestions.length) {
    const currentQ = subjectQuestions[currentQuestionIndex];
    document.getElementById('question').innerText = currentQ.q;

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    currentQ.options.forEach(option => {
      const btn = document.createElement('div');
      btn.innerText = option;
      btn.classList.add('option');
      btn.onclick = () => selectOption(btn, currentQ.correct);
      optionsDiv.appendChild(btn);
    });

    document.getElementById('feedback').innerText = "";
    document.getElementById('next-btn').style.display = 'none';
  } else {
    endQuiz();
  }
}

function selectOption(selectedBtn, correctAnswer) {
  const options = document.querySelectorAll('.option');
  options.forEach(btn => btn.onclick = null); // disable all

  if (selectedBtn.innerText === correctAnswer) {
    score++;
    selectedBtn.classList.add('correct');
    document.getElementById('feedback').innerText = "Excellent! ✅";
    document.getElementById('feedback').style.color = "#28a745";
  } else {
    selectedBtn.classList.add('wrong');
    document.getElementById('feedback').innerText = "Oops! ❌";
    document.getElementById('feedback').style.color = "#dc3545";
    // highlight correct
    options.forEach(btn => {
      if(btn.innerText === correctAnswer) btn.classList.add('correct');
    });
  }

  document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
  currentQuestionIndex++;
  showQuestion();
}

function endQuiz() {
  showScreen('result');
  const totalQuestions = questions[currentSubject].length;
  let stars = "⭐".repeat(score);
  document.getElementById('score').innerText = `Your score: ${score} / ${totalQuestions} ${stars}`;
}

function playAgain() {
  showScreen('menu');
}
