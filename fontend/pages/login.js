document.getElementById("loginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("https://ccl-internship-portal.onrender.com/students");

        const students = await response.json();

        const student = students.find(function (s) {
            return s.email === email && s.password === password;
        });

        if (student) {

            alert("Login successful!");

            localStorage.setItem("student", JSON.stringify(student));
            localStorage.setItem("studentId", student.id || student._id);

            window.location.href = "stdash.html";

        } else {

            alert("Invalid email or password!");

        }

    } catch (error) {

        console.error(error);

        alert("Backend se connection nahi ho raha.");

    }

});