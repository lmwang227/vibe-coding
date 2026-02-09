let correctCount = 0;
let wrongCount = 0;
let currentAnswer = 0;
let currentN1 = 0;
let currentN2 = 0;
let timerWidth = 100;
let gameActive = false;
let timerInterval;

const num1El = document.getElementById('num1');
const num2El = document.getElementById('num2');
const optionsContainer = document.getElementById('options-container');
const scoreCorrectEl = document.getElementById('score-correct');
const scoreWrongEl = document.getElementById('score-wrong');
const feedbackEl = document.getElementById('feedback');
const timerBar = document.getElementById('timer-bar');
const startOverlay = document.getElementById('start-overlay');
const questionBox = document.getElementById('question-box');
const historyList = document.getElementById('history-list');
const emptyHistory = document.getElementById('empty-history');

function addToHistory(n1, n2, selected, correct) {
    if (emptyHistory) emptyHistory.remove();
    
    const item = document.createElement('div');
    const isCorrect = selected === correct;
    
    item.className = `flex justify-between items-center p-3 border-4 border-black font-black uppercase italic ${isCorrect ? 'bg-green-500' : 'bg-red-600 text-white'}`;
    
    item.innerHTML = `
        <div class="text-xl">
            ${n1} × ${n2} = ${correct}
        </div>
        <div class="text-sm bg-black text-white px-2 py-1">
            YOUR PICK: ${selected} ${isCorrect ? '✓' : '✗'}
        </div>
    `;
    
    historyList.prepend(item);
}

function generateQuestion() {
    currentN1 = Math.floor(Math.random() * 9) + 2;
    currentN2 = Math.floor(Math.random() * 9) + 2;
    currentAnswer = currentN1 * currentN2;

    num1El.textContent = currentN1;
    num2El.textContent = currentN2;

    let choices = [currentAnswer];
    while (choices.length < 4) {
        let wrong = (Math.floor(Math.random() * 9) + 2) * (Math.floor(Math.random() * 9) + 2);
        if (!choices.includes(wrong)) choices.push(wrong);
    }
    
    choices.sort(() => Math.random() - 0.5);

    optionsContainer.innerHTML = '';
    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'bg-yellow-400 border-4 border-black text-6xl big-font py-8 rounded-none btn-heavy hover:bg-black hover:text-white transition-all';
        btn.textContent = choice;
        btn.onclick = () => checkAnswer(choice, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected, btn) {
    if (!gameActive) return;

    // Record to history before changing question state
    addToHistory(currentN1, currentN2, selected, currentAnswer);

    if (selected === currentAnswer) {
        correctCount++;
        scoreCorrectEl.textContent = correctCount;
        feedbackEl.textContent = "CORRECTO!";
        feedbackEl.className = "mt-8 text-4xl font-black uppercase italic text-green-600";
        questionBox.classList.add('correct-flash');
        timerWidth = Math.min(timerWidth + 12, 100);
        setTimeout(() => questionBox.classList.remove('correct-flash'), 400);
    } else {
        wrongCount++;
        scoreWrongEl.textContent = wrongCount;
        feedbackEl.textContent = "WRONG!";
        feedbackEl.className = "mt-8 text-4xl font-black uppercase italic text-red-600";
        questionBox.classList.add('wrong-shake');
        timerWidth -= 20;
        setTimeout(() => questionBox.classList.remove('wrong-shake'), 300);
    }
    generateQuestion();
}

function startGame() {
    correctCount = 0;
    wrongCount = 0;
    timerWidth = 100;
    scoreCorrectEl.textContent = '0';
    scoreWrongEl.textContent = '0';
    gameActive = true;
    feedbackEl.textContent = "";
    historyList.innerHTML = ''; // Reset history on start
    startOverlay.classList.add('hidden');
    
    generateQuestion();

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timerWidth -= 0.8;
        timerBar.style.width = timerWidth + '%';

        if (timerWidth <= 30) timerBar.className = 'h-full bg-red-600';
        else timerBar.className = 'h-full bg-green-500';

        if (timerWidth <= 0) endGame();
    }, 100);
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    startOverlay.classList.remove('hidden');
    startOverlay.querySelector('h2').innerHTML = `TIME UP!<br><span class="text-4xl text-black">SCORE: ${correctCount}</span>`;
    startOverlay.querySelector('button').textContent = "RETRY";
}
