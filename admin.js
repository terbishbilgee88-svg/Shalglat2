let questions = [];

function addQuestion() {
    questions.push({
        q: "",
        A: "", B: "", C: "", D: "", F: "",
        correct: "A"
    });
    renderQuestions();
}

function renderQuestions() {
    const box = document.getElementById("questionArea");
    box.innerHTML = "";

    questions.forEach((item, i) => {
        box.innerHTML += `
        <div class="question-block">
            <input placeholder="Асуулт" 
                   oninput="questions[${i}].q=this.value">

            <input placeholder="A" 
                   oninput="questions[${i}].A=this.value">
            <input placeholder="B" 
                   oninput="questions[${i}].B=this.value">
            <input placeholder="C" 
                   oninput="questions[${i}].C=this.value">
            <input placeholder="D" 
                   oninput="questions[${i}].D=this.value">
            <input placeholder="F" 
                   oninput="questions[${i}].F=this.value">

            <label>Зөв хариулт:</label>
            <select onchange="questions[${i}].correct=this.value">
                <option>A</option><option>B</option>
                <option>C</option><option>D</option>
                <option>F</option>
            </select>
        </div>
        `;
    });
}

function saveExam() {
    const title = document.getElementById("examTitle").value;
    if (title === "") return alert("Шалгалтын нэр оруул!");

    const exams = getExams();
    exams.push({ title, questions });
    saveExams(exams);

    alert("Амжилттай хадгаллаа!");
    loadExamList();
}

function loadExamList() {
    const list = document.getElementById("examList");
    const exams = getExams();

    list.innerHTML = exams.map(e => `<div>${e.title}</div>`).join("");
}

    function loadResults() {
    const box = document.getElementById("resultList");
    const results = getScores();

    if (results.length === 0) {
        box.innerHTML = "<p>Одоогоор сурагчид шалгалт өгөөгүй байна.</p>";
        return;
    }

    box.innerHTML = `
        <table border="1" class="score-table">
            <tr>
                <th>Сурагч</th>
                <th>Шалгалт</th>
                <th>Оноо</th>
                <th>Огноо</th>
            </tr>

            ${results.map(r => `
                <tr>
                    <td>${r.user}</td>
                    <td>${r.examTitle}</td>
                    <td>${r.score}</td>
                    <td>${r.date}</td>
                </tr>
            `).join("")}
        </table>
    `;
}
    window.onload = function () {
    loadExamList();
    loadResults();     // ← энэ нэмэгдэнэ
};

window.onload = function() {
    loadExamList();   // Бүх хадгалагдсан шалгалтуудыг харуулна
    loadResults();    // Сурагчдын өгсөн оноог харуулна
};

