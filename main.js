function login () {
    const role = document.getElementById("role").value;
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (role === "admin") {
        if (pass !== "admin123") {
            alert("Admin нууц үг буруу!");
            return;
        }
        location.href = "admin.html";
    } else {
        if (user === "sdudent") 
            if (pass !== "1234") {
            alert("Nevtreh ner esvel nuuts ug buruu bn!");
            return;
        }
        localStorage.setItem("currentUser", user);
        location.href = "student.html";
    }
}

    function login() {
    const role = document.getElementById("role").value;
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    let students = JSON.parse(localStorage.getItem("students")) || [];

    // ------------------ ADMIN ------------------
    if (role === "admin") {
        if (user === "admin" && pass === "admin123") {
            location.href = "admin.html";
            return;
        }
        return alert("Админ мэдээлэл буруу!");
    }

    // ------------------ STUDENT LOGIN ------------------
    let found = students.find(s => s.username === user && s.password === pass);

    if (!found) {
        return alert("Сурагчийн нэр эсвэл нууц үг буруу!");
    }

    // Сурагчийн нэр хадгална
    localStorage.setItem("currentUser", user);

    // ❗ Автоматаар ЭХНИЙ шалгалт руу орох
    const exams = JSON.parse(localStorage.getItem("exams") || "[]");

    if (exams.length === 0) {
        alert("Одоогоор шалгалт алга!");
        location.href = "student.html";
        return;
    }

    // Эхний шалгалтыг сонгож өгнө
    localStorage.setItem("currentExam", 0);

    // → ШУУД шалгалт руу орно
    location.href = "sdudent.html";
}







            function registerStudent() {
    let name = document.getElementById("regName").value.trim();
    let pass = document.getElementById("regPass").value.trim();

    if (!name || !pass) {
        alert("Бүх талбарыг бөглөнө үү!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (students.some(s => s.username === name)) {
        alert("Энэ нэртэй сурагч бүртгэлтэй байна!");
        return;
    }

    students.push({ username: name, password: pass });
    localStorage.setItem("students", JSON.stringify(students));

    alert("Амжилттай бүртгэгдлээ!");

    // Сурагчийг нэвтэрсэнд тооцно
    localStorage.setItem("currentUser", name);

    // Шалгалт руу автоматаар оруулах
    const exams = JSON.parse(localStorage.getItem("exams") || "[]");

    if (exams.length === 0) {
        alert("Шалгалт байхгүй байна!");
        location.href = "student.html";
        return;
    }

    localStorage.setItem("currentExam", 0);
    location.href = "sdudent.html";
}

