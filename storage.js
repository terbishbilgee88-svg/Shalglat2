function getExams() {
    return JSON.parse(localStorage.getItem("exams") || "[]");
}

function saveExams(data) {
    localStorage.setItem("exams", JSON.stringify(data));
}

function saveScore(username, exam, score) {
    const scores = JSON.parse(localStorage.getItem("scores") || "[]");
    scores.push({ username, exam, score });
    localStorage.setItem("scores", JSON.stringify(scores));
}

function getScores() {
    return JSON.parse(localStorage.getItem("scores") || "[]");
}
function saveScore(user, examTitle, score) {
    let results = JSON.parse(localStorage.getItem("examResults") || "[]");

    results.push({
        user,
        examTitle,
        score,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("examResults", JSON.stringify(results));
}

function getScores() {
    return JSON.parse(localStorage.getItem("examResults") || "[]");
}

