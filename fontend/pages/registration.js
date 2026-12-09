document.getElementById("registrationForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const student = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        college: document.getElementById("college").value,
        branch: document.getElementById("branch").value,
        semester: document.getElementById("semester").value,
        password: password

    };

    try {

        const response = await fetch("https://ccl-internship-portal.onrender.com/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        if (response.ok) {

            alert("Registration successful!");

            document.getElementById("registrationForm").reset();

        } else {

            alert("Registration failed!");

        }

    } catch (error) {

        console.error(error);

        alert("Backend se connection nahi ho raha.");

    }

});