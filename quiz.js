let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

function startQuiz() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    isAnswered = false;
    const currentQuestion = quizData[currentQuestionIndex];

    // Update Text
    document.getElementById('question-text').textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    document.getElementById('question-counter').textContent = `คำถามข้อที่ ${currentQuestionIndex + 1} / ${quizData.length}`;
    document.getElementById('current-score').textContent = score;

    // Update Progress Bar
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    // Generate Options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index, button);
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, button) {
    if (isAnswered) return;
    isAnswered = true;

    const currentQuestion = quizData[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const buttons = document.querySelectorAll('.option-btn');

    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        score++;
        document.getElementById('current-score').textContent = score;
    } else {
        button.classList.add('incorrect');
        // Show correct answer
        buttons[correctIndex].classList.add('correct');
    }

    // Move to next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500); // 1.5s delay to see feedback
}

function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('final-score').textContent = `${score} / ${quizData.length}`;

    // Feedback
    const percentage = (score / quizData.length) * 100;
    const feedbackText = document.getElementById('feedback-text');

    if (percentage >= 80) {
        feedbackText.textContent = "สุดยอด! คุณคือผู้เชี่ยวชาญการคิดเชิงคำนวณ";
        feedbackText.style.color = "#22c55e";
    } else if (percentage >= 50) {
        feedbackText.textContent = "เยี่ยมมาก! คุณมีความเข้าใจที่ดี";
        feedbackText.style.color = "#fbbf24";
    } else {
        feedbackText.textContent = "พยายามอีกนิด! ลองทบทวนเนื้อหาแล้วมาเล่นใหม่นะ";
        feedbackText.style.color = "#ef4444";
    }
}
