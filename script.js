
// ==========================================
// RIGO'S BINGO - SA EDITION
// ==========================================

// 1. QUESTION DATABASE
// Each category has 10 questions.

const questionBank = {

    southAfrica: [
        {
            question: "In which year did South Africa become a democracy?",
            answers: ["1990", "1994", "1996", "2000"],
            correct: "1994"
        },
        {
            question: "What is the legislative capital of South Africa?",
            answers: ["Pretoria", "Cape Town", "Johannesburg", "Durban"],
            correct: "Cape Town"
        },
        {
            question: "Who was South Africa's first democratically elected president?",
            answers: ["Thabo Mbeki", "Jacob Zuma", "Nelson Mandela", "FW de Klerk"],
            correct: "Nelson Mandela"
        },
        {
            question: "Which South African city is known as the City of Gold?",
            answers: ["Durban", "Johannesburg", "Polokwane", "Bloemfontein"],
            correct: "Johannesburg"
        },
        {
            question: "What is the name of South Africa's national rugby team?",
            answers: ["Bafana Bafana", "Proteas", "Springboks", "Amakhosi"],
            correct: "Springboks"
        },
        {
            question: "Which province is Durban located in?",
            answers: ["Gauteng", "Limpopo", "KwaZulu-Natal", "Eastern Cape"],
            correct: "KwaZulu-Natal"
        },
        {
            question: "How many official languages does South Africa have?",
            answers: ["9", "10", "11", "12"],
            correct: "12"
        },
        {
            question: "What is the nickname of South Africa's national soccer team?",
            answers: ["The Lions", "Bafana Bafana", "The Warriors", "The Stars"],
            correct: "Bafana Bafana"
        },
        {
            question: "Which city is famous for Table Mountain?",
            answers: ["Cape Town", "Pretoria", "East London", "Kimberley"],
            correct: "Cape Town"
        },
        {
            question: "Which South African artist is known for the song 'Tshwala Bam'?",
            answers: ["TitoM", "Kabza De Small", "Makhadzi", "Nasty C"],
            correct: "TitoM"
        }
    ],

    general: [
        {
            question: "What is the largest planet in our solar system?",
            answers: ["Earth", "Jupiter", "Mars", "Saturn"],
            correct: "Jupiter"
        },
        {
            question: "How many continents are there?",
            answers: ["5", "6", "7", "8"],
            correct: "7"
        },
        {
            question: "What is the capital of Japan?",
            answers: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
            correct: "Tokyo"
        },
        {
            question: "Which animal is known as the King of the Jungle?",
            answers: ["Tiger", "Lion", "Elephant", "Leopard"],
            correct: "Lion"
        },
        {
            question: "What is the chemical symbol for gold?",
            answers: ["Ag", "Go", "Au", "Gd"],
            correct: "Au"
        },
        {
            question: "How many sides does a hexagon have?",
            answers: ["5", "6", "7", "8"],
            correct: "6"
        },
        {
            question: "Which ocean is the largest?",
            answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: "Pacific"
        },
        {
            question: "What is the fastest land animal?",
            answers: ["Lion", "Cheetah", "Horse", "Leopard"],
            correct: "Cheetah"
        },
        {
            question: "Which planet is known as the Red Planet?",
            answers: ["Venus", "Mars", "Mercury", "Neptune"],
            correct: "Mars"
        },
        {
            question: "How many players are on the field for one soccer team?",
            answers: ["9", "10", "11", "12"],
            correct: "11"
        }
    ],

    movies: [
        {
            question: "Which movie features the character Jack Dawson?",
            answers: ["Avatar", "Titanic", "Inception", "The Notebook"],
            correct: "Titanic"
        },
        {
            question: "Who plays Iron Man in the Marvel movies?",
            answers: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Tom Holland"],
            correct: "Robert Downey Jr."
        },
        {
            question: "Which singer is known as the Queen of Pop?",
            answers: ["Beyoncé", "Madonna", "Rihanna", "Taylor Swift"],
            correct: "Madonna"
        },
        {
            question: "Which South African rapper released the album 'Strings and Bling'?",
            answers: ["AKA", "Nasty C", "Cassper Nyovest", "Kwesta"],
            correct: "Nasty C"
        },
        {
            question: "What is the name of Harry Potter's school?",
            answers: ["Narnia", "Hogwarts", "Nevermore", "Oxford"],
            correct: "Hogwarts"
        },
        {
            question: "Which artist released 'Thriller'?",
            answers: ["Prince", "Michael Jackson", "Elvis Presley", "Usher"],
            correct: "Michael Jackson"
        },
        {
            question: "Which South African singer is known for 'Huku'?",
            answers: ["Makhadzi", "Sho Madjozi", "Zahara", "Kelly Khumalo"],
            correct: "Sho Madjozi"
        },
        {
            question: "What is the name of the fictional kingdom in Black Panther?",
            answers: ["Genovia", "Wakanda", "Zamunda", "Atlantis"],
            correct: "Wakanda"
        },
        {
            question: "Which singer released the album 'Lemonade'?",
            answers: ["Rihanna", "Adele", "Beyoncé", "SZA"],
            correct: "Beyoncé"
        },
        {
            question: "Which music genre is strongly associated with South African dance music?",
            answers: ["Amapiano", "Country", "Reggae", "Flamenco"],
            correct: "Amapiano"
        }
    ],

    food: [
        {
            question: "What is the main ingredient in pap?",
            answers: ["Rice", "Maize meal", "Wheat", "Potatoes"],
            correct: "Maize meal"
        },
        {
            question: "What is a bunny chow traditionally served in?",
            answers: ["A bowl", "A hollowed-out loaf of bread", "A wrap", "A plate"],
            correct: "A hollowed-out loaf of bread"
        },
        {
            question: "Which meat is traditionally used in a boerewors roll?",
            answers: ["Chicken", "Fish", "Boerewors sausage", "Lamb chops"],
            correct: "Boerewors sausage"
        },
        {
            question: "What is chakalaka?",
            answers: ["A dessert", "A spicy vegetable relish", "A drink", "A type of bread"],
            correct: "A spicy vegetable relish"
        },
        {
            question: "Which dish is made with dried meat?",
            answers: ["Biltong", "Malva pudding", "Vetkoek", "Koeksisters"],
            correct: "Biltong"
        },
        {
            question: "What is the main ingredient in malva pudding?",
            answers: ["Rice", "Sweet baked sponge", "Maize", "Beans"],
            correct: "Sweet baked sponge"
        },
        {
            question: "Which South African snack is made from fried dough?",
            answers: ["Vetkoek", "Biltong", "Samoosa", "Pap"],
            correct: "Vetkoek"
        },
        {
            question: "What is a traditional South African braai?",
            answers: ["A picnic", "A barbecue", "A stew", "A breakfast"],
            correct: "A barbecue"
        },
        {
            question: "Koeksisters are usually known for being...",
            answers: ["Salty and spicy", "Sweet and syrupy", "Sour", "Smoky"],
            correct: "Sweet and syrupy"
        },
        {
            question: "Which food is traditionally served with pap?",
            answers: ["Chakalaka", "Ice cream", "Pancakes", "Sushi"],
            correct: "Chakalaka"
        }
    ]
};


// 2. GAME SETTINGS

const timers = {
    easy: 45,
    medium: 30,
    hard: 15
};

let difficulty = "medium";
let questions = [];
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let timeLeft = 30;
let timerInterval = null;
let answered = false;
let muted = false;


// 3. GET HTML ELEMENTS

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultsScreen = document.getElementById("resultsScreen");

const categorySelect = document.getElementById("category");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const answersContainer = document.getElementById("answers");
const questionText = document.getElementById("questionText");
const timerDisplay = document.getElementById("timer");
const timerBox = document.getElementById("timerBox");
const scoreDisplay = document.getElementById("scoreDisplay");
const feedback = document.getElementById("feedback");


// 4. HELPER FUNCTIONS

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function showScreen(screen) {
    [startScreen, quizScreen, resultsScreen].forEach(s => {
        s.classList.remove("active");
    });

    screen.classList.add("active");
}

function getHighScore(category) {
    return Number(localStorage.getItem(`rigoHigh_${category}`)) || 0;
}

function updateHighScoreDisplay() {
    const category = categorySelect.value;
    document.getElementById("startHighScore").textContent =
        `${getHighScore(category)}/10`;
}

function beep(frequency = 600, duration = 150) {
    if (muted) return;

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const audio = new AudioContext();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        gain.gain.setValueAtTime(0.08, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + duration / 1000
        );

        oscillator.start();
        oscillator.stop(audio.currentTime + duration / 1000);

        oscillator.onended = () => audio.close();
    } catch (error) {
        console.log("Sound unavailable");
    }
}


// 5. DIFFICULTY SELECTOR

document.querySelectorAll(".difficulty").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".difficulty").forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");
        difficulty = button.dataset.level;
    });
});


// 6. START THE QUIZ

function startQuiz() {
    const category = categorySelect.value;

    // Shuffle the question order and take 10.
    questions = shuffle(questionBank[category]).map(q => ({
        ...q,
        answers: shuffle(q.answers)
    }));

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;

    showScreen(quizScreen);
    document.getElementById("quizCategory").textContent =
        "CATEGORY: " + categorySelect.options[
            categorySelect.selectedIndex
        ].text.toUpperCase();

    displayQuestion();
}

startBtn.addEventListener("click", startQuiz);


// 7. DISPLAY QUESTION

function displayQuestion() {
    clearInterval(timerInterval);

    answered = false;

    const question = questions[currentQuestion];

    const questionNo = currentQuestion + 1;

    document.getElementById("questionNumber").textContent =
        `${questionNo}/10`;

    document.getElementById("questionLabel").textContent =
        `QUESTION ${String(questionNo).padStart(2, "0")}`;

    questionText.textContent = question.question;

    scoreDisplay.textContent = score;

    document.getElementById("progressBar").style.width =
        `${(questionNo / 10) * 100}%`;

    answersContainer.innerHTML = "";
    feedback.textContent = "";
    feedback.className = "feedback";

    nextBtn.classList.add("hidden");

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";

        const letter = ["A", "B", "C", "D"][index];

        const letterSpan = document.createElement("span");
        letterSpan.className = "answer-letter";
        letterSpan.textContent = letter;

        const answerSpan = document.createElement("span");
        answerSpan.textContent = answer;

        button.append(letterSpan, answerSpan);

        button.addEventListener("click", () => {
            selectAnswer(answer, button);
        });

        answersContainer.appendChild(button);
    });

    startTimer();
}


// 8. TIMER

function startTimer() {
    timeLeft = timers[difficulty];

    timerDisplay.textContent = timeLeft;
    timerBox.classList.remove("urgent");

    timerInterval = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerBox.classList.add("urgent");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeExpired();
        }
    }, 1000);
}


// 9. HANDLE ANSWERS

function selectAnswer(selectedAnswer, clickedButton) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const question = questions[currentQuestion];
    const correctAnswer = question.correct;

    const buttons = answersContainer.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;

        const answer = button.lastElementChild.textContent;

        if (answer === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;
        correctAnswers++;

        scoreDisplay.textContent = score;

        feedback.textContent = "✓ Sharp Sharp! Correct answer!";
        feedback.classList.add("good");

        beep(800, 180);

    } else {
        clickedButton.classList.add("wrong");

        feedback.textContent = `✗ Eish! Correct answer: ${correctAnswer}`;
        feedback.classList.add("bad");

        beep(200, 250);
    }

    nextBtn.classList.remove("hidden");
}


// 10. WHEN TIME RUNS OUT

function timeExpired() {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    const buttons = answersContainer.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.lastElementChild.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    feedback.textContent = `⏰ Time's up! Correct answer: ${correctAnswer}`;
    feedback.classList.add("bad");

    beep(200, 250);

    nextBtn.classList.remove("hidden");
}


// 11. NEXT QUESTION

nextBtn.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
});


// 12. RESULTS SCREEN

function showResults() {
    clearInterval(timerInterval);

    const category = categorySelect.value;

    const previousHigh = getHighScore(category);

    if (score > previousHigh) {
        localStorage.setItem(`rigoHigh_${category}`, score);
    }

    const highScore = getHighScore(category);
    const percentage = score * 10;
    const wrongAnswers = 10 - correctAnswers;

    document.getElementById("finalScore").textContent = `${score}/10`;
    document.getElementById("scorePercentage").textContent =
        `${percentage}%`;

    document.getElementById("correctCount").textContent = correctAnswers;
    document.getElementById("wrongCount").textContent = wrongAnswers;
    document.getElementById("bestScore").textContent = `${highScore}/10`;

    let message;
    let description;

    if (score >= 9) {
        message = "Sharp Sharp! You're a genius 🔥";
        description = "You absolutely know your stuff!";
        beep(900, 300);
    } else if (score >= 6) {
        message = "Not bad, almost there 👏";
        description = "You're getting there. Keep pushing!";
    } else {
        message = "Eish, try again 😭";
        description = "Don't give up. Another round awaits!";
    }

    document.getElementById("resultMessage").textContent = message;
    document.getElementById("resultDescription").textContent = description;

    document.getElementById("bestScore").textContent = `${highScore}/10`;

    showScreen(resultsScreen);
}


// 13. PLAY AGAIN AND CHANGE CATEGORY

document.getElementById("playAgainBtn").addEventListener("click", startQuiz);

document.getElementById("changeCategoryBtn").addEventListener("click", () => {
    showScreen(startScreen);
    updateHighScoreDisplay();
});


// 14. MUTE BUTTON

document.getElementById("muteBtn").addEventListener("click", () => {
    muted = !muted;

    document.getElementById("muteBtn").textContent =
        muted ? "🔇" : "🔊";
});


// 15. UPDATE HIGH SCORE WHEN CATEGORY CHANGES

categorySelect.addEventListener("change", updateHighScoreDisplay);


// 16. INITIALISE APP

updateHighScoreDisplay();
