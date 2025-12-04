let exam;
let time = 420; // 7 min
let timer;

window.onload = function () {
    const exams = getExams();
    const id = localStorage.getItem("currentExam");

    exam = exams[id];
    document.getElementById("examTitle").innerText = exam.title;

    renderExam();
    startTimer();
};

function startTimer() {
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText =
            "⏳ " + Math.floor(time/60) + " : " + (time%60);

        if (time <= 0) submitExam();
    }, 1000);
}

function renderExam() {
    const area = document.getElementById("examContent");

    exam.questions.forEach((q, i) => {
        area.innerHTML += `
        <div class="question-block">
            <b>${q.q}</b><br>
            <label><input type="radio" name="q${i}" value="A"> A) ${q.A}</label><br>
            <label><input type="radio" name="q${i}" value="B"> B) ${q.B}</label><br>
            <label><input type="radio" name="q${i}" value="C"> C) ${q.C}</label><br>
            <label><input type="radio" name="q${i}" value="D"> D) ${q.D}</label><br>
            <label><input type="radio" name="q${i}" value="F"> F) ${q.F}</label><br>
        </div>`;
    });
}

function submitExam() {
    clearInterval(timer);

    let score = 0;

    exam.questions.forEach((q, i) => {
        const ans = document.querySelector(`input[name="q${i}"]:checked`);
        if (ans && ans.value === q.correct) score++;
    });

    const user = localStorage.getItem("currentUser");
    saveScore(user, exam.title, score);

    alert("Таны оноо: " + score);
    location.href = "student.html";
}

    saveScore(user, exam.title, score);

            window.onload = function () {
    const exams = getExams();
    const id = localStorage.getItem("currentExam");
    exam = exams[id];
    document.getElementById("examTitle").innerText = exam.title;
    renderExam();
    startTimer();
};


