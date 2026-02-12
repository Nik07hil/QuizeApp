// 1. Data: Array of Question Objects
const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"],
        correct: 1 // Index of the correct answer (0-3)
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which is not a JavaScript Framework?",
        options: ["Python Script", "JQuery", "Django", "NodeJS"],
        correct: 2
    },
    {
        question: "What does PHP stand for?",
        options: ["Hypertext Preprocessor", "Hypertext Programming", "Hypertext Preprogramming", "Hometext Preprocessor"],
        correct: 0
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"],
        correct: 2
    }
];

// 2. Variables (State)
let currentQuestionIndex = 0;
let score = 0;
let timer;
const TIME_LIMIT = 30;

// 3. DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const timerDisplay = document.getElementById("timer-display");
const questionNumberDisplay = document.getElementById("question-number");

const finalScoreDisplay = document.getElementById("final-score");
const percentageDisplay = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");

// 4. Event Listeners
document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);

// 5. Functions

function startQuiz() {
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    
    // Switch screens
    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    
    showQuestion();
}

function showQuestion() {
    // Get current question data
    let currentQuestion = questions[currentQuestionIndex];
    
    // Update UI text
    questionText.innerText = currentQuestion.question;
    questionNumberDisplay.innerText = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Reset and Start Timer
    clearInterval(timer);
    startTimer();
    
    // Clear previous options
    optionsContainer.innerHTML = "";
    
    // Hide next button until an option is selected
    nextBtn.classList.add("hide");

    // Create buttons for options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        // Pass the index to selectAnswer
        button.addEventListener("click", () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, selectedButton) {
    const currentQuestion = questions[currentQuestionIndex];
    const correctIndex = currentQuestion.correct;
    const allOptions = optionsContainer.children;

    // Stop Timer
    clearInterval(timer);

    // Check logic
    if (selectedIndex === correctIndex) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
        // Highlight the correct answer automatically if wrong
        allOptions[correctIndex].classList.add("correct");
    }

    // Disable all buttons so user can't change answer
    for (let btn of allOptions) {
        btn.classList.add("disabled");
    }

    // Show Next Button
    nextBtn.classList.remove("hide");
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    // Calculate Percentage
    const percentage = (score / questions.length) * 100;

    // Update UI
    finalScoreDisplay.innerText = `${score} / ${questions.length}`;
    percentageDisplay.innerText = `${percentage}%`;

    // Logic for Message
    if (percentage >= 80) {
        resultMessage.innerText = "Excellent 🎉";
        resultMessage.style.color = "#28a745";
    } else if (percentage >= 50) {
        resultMessage.innerText = "Good 👍";
        resultMessage.style.color = "#ffc107"; // Amber/Yellow
    } else {
        resultMessage.innerText = "Try Again 😅";
        resultMessage.style.color = "#dc3545";
    }
}

function startTimer() {
    let time = TIME_LIMIT;
    timerDisplay.innerText = `Time: ${time}s`;
    
    timer = setInterval(() => {
        time--;
        timerDisplay.innerText = `Time: ${time}s`;
        
        if (time <= 0) {
            clearInterval(timer);
            // Time's up logic: Highlight correct answer and show next button
            const currentQuestion = questions[currentQuestionIndex];
            const allOptions = optionsContainer.children;
            
            allOptions[currentQuestion.correct].classList.add("correct");
            for (let btn of allOptions) {
                btn.classList.add("disabled");
            }
            nextBtn.classList.remove("hide");
        }
    }, 1000);
}

function restartQuiz() {
    startQuiz();
}
