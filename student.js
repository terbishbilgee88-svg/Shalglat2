window.onload = function () {
    const exams = getExams();
    const user = localStorage.getItem("currentUser");

    document.getElementById("studentExamList").innerHTML =
        exams.map((e, i) => `
            <div class="question-block">
                <b>${e.title}</b>
                <button onclick="startExam(${i})">Эхлэх</button>
            </div>
        `).join("");

    const scores = getScores().filter(s => s.username === user);

    document.getElementById("scoreHistory").innerHTML =
        scores.map(s => `<div>${s.exam} — <b>${s.score}</b> оноо</div>`).join("");
};

function startExam(index) {
    localStorage.setItem("currentExam", index);
    location.href = "exam.html";
}
