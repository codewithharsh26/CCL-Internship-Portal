
/* =====================================================
   API
===================================================== */

const API_URL = "https://ccl-internship-portal.onrender.com/api/applications";


/* =====================================================
   FORM ELEMENTS
===================================================== */

const form = document.getElementById("applicationForm");

const modal = document.getElementById("successModal");

const submitBtn = document.getElementById("submitBtn");


/* =====================================================
   PAGE MESSAGE SYSTEM
===================================================== */

let formMessageTimer = null;

function showFormMessage(message, type, duration = 0) {

    let messageBox = document.getElementById("formMessage");

    if (!messageBox) {

        messageBox = document.createElement("div");

        messageBox.id = "formMessage";

        messageBox.setAttribute("role", "status");

        messageBox.setAttribute("aria-live", "polite");

        form.prepend(messageBox);
    }

    messageBox.textContent = message;

    Object.assign(messageBox.style, {

        display: "block",

        padding: "16px 20px",

        marginBottom: "20px",

        borderRadius: "10px",

        fontWeight: "600",

        fontSize: "14px",

        lineHeight: "1.6",

        textAlign: "center",

        border: "1px solid",

        background:
            type === "success" ? "#e8f7ee" : "#fdecec",

        color:
            type === "success" ? "#16834a" : "#c43232",

        borderColor:
            type === "success" ? "#b8e5c8" : "#f2c0c0"

    });

    messageBox.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    clearTimeout(formMessageTimer);

    // Remove message automatically after given duration
    if (duration > 0) {

        formMessageTimer = setTimeout(function() {

            messageBox.remove();

        }, duration);
    }
}


/* =====================================================
   LOAD LOGGED-IN STUDENT DATA
===================================================== */

const storedStudent = localStorage.getItem("student");

let loggedInStudent = null;

if (storedStudent) {

    try {

        loggedInStudent = JSON.parse(storedStudent);

    } catch (error) {

        console.error("Student data error:", error);
    }
}


if (loggedInStudent) {

    const studentName = loggedInStudent.name || "";


    // Header Student Name

    const headerStudentName =
        document.getElementById("headerStudentName");

    if (headerStudentName) {

        headerStudentName.textContent = studentName;
    }


    // Full Name

    const fullNameInput =
        document.getElementById("fullName");

    if (fullNameInput) {

        fullNameInput.value = studentName;
    }


    // Summary Name

    const summaryNameElement =
        document.getElementById("summaryName");

    if (summaryNameElement) {

        summaryNameElement.textContent = studentName;
    }


    // Email

    const emailInput =
        document.getElementById("email");

    if (emailInput) {

        emailInput.value = loggedInStudent.email || "";
    }


    // Mobile

    const mobileInput =
        document.getElementById("mobile");

    if (mobileInput) {

        mobileInput.value = loggedInStudent.phone || "";
    }


    // DOB

    const dobInput =
        document.getElementById("dob");

    if (dobInput) {

        dobInput.value = loggedInStudent.dob || "";
    }


    // Gender

    const genderInput =
        document.getElementById("gender");

    if (genderInput) {

        genderInput.value = loggedInStudent.gender || "";
    }


    // College

    const collegeInput =
        document.getElementById("college");

    if (collegeInput) {

        collegeInput.value = loggedInStudent.college || "";
    }


    // Summary College

    const summaryCollegeElement =
        document.getElementById("summaryCollege");

    if (summaryCollegeElement) {

        summaryCollegeElement.textContent =
            loggedInStudent.college || "Not Provided";
    }


    // Branch

    const branchInput =
        document.getElementById("branch");

    if (branchInput) {

        branchInput.value = loggedInStudent.branch || "";
    }


    // Semester

    const semesterInput =
        document.getElementById("semester");

    if (semesterInput) {

        semesterInput.value = loggedInStudent.semester || "";
    }

}


/* =====================================================
   FILE UPLOAD
===================================================== */

function showFile(input) {

    const fileNameBox =
        input.parentElement.nextElementSibling;


    if (input.files.length > 0) {

        const file = input.files[0];


        // PDF CHECK

        if (file.type !== "application/pdf") {

            showFormMessage(
                "Please upload PDF files only.",
                "error"
            );

            input.value = "";

            fileNameBox.textContent = "No file chosen";

            updateProgress();

            return;
        }


        // 2 MB CHECK

        if (file.size > 2 * 1024 * 1024) {

            showFormMessage(
                "File size must be less than 2 MB.",
                "error"
            );

            input.value = "";

            fileNameBox.textContent = "No file chosen";

            updateProgress();

            return;
        }


        fileNameBox.textContent = "✓ " + file.name;

        fileNameBox.style.color = "#159447";
    }

    updateProgress();
}


/* =====================================================
   FORM SUBMIT
===================================================== */

form.addEventListener("submit", async function(event) {

    event.preventDefault();


    // Browser Validation

    if (!form.checkValidity()) {

        form.reportValidity();

        return;
    }


    // Check Documents

    const idCard =
        document.getElementById("idCard");

    const noc =
        document.getElementById("noc");


    if (!idCard.files.length) {

        showFormMessage(
            "Please upload your College ID Card.",
            "error"
        );

        return;
    }


    if (!noc.files.length) {

        showFormMessage(
            "Please upload your NOC / Recommendation letter.",
            "error"
        );

        return;
    }


    // Check Logged-in Student

    if (!loggedInStudent || !loggedInStudent.id) {

        showFormMessage(
            "Student ID not found. Please login again.",
            "error"
        );

        return;
    }


    // Disable Submit Button

    submitBtn.disabled = true;

    submitBtn.textContent = "Submitting...";


    try {

        /* =============================================
           CREATE FORMDATA
        ============================================= */

        const formData = new FormData(form);


        // Student ID

        formData.set(
            "studentId",
            loggedInStudent.id
        );


        // Student Name

        if (loggedInStudent.name) {

            formData.set(
                "studentName",
                loggedInStudent.name
            );
        }


        /* =============================================
           SEND DATA TO SPRING BOOT
        ============================================= */

        const response = await fetch(API_URL, {

            method: "POST",

            body: formData

        });


        /* =============================================
           READ BACKEND RESPONSE
        ============================================= */

        const responseText = await response.text();

        let result = {};

        try {

            result = responseText
                ? JSON.parse(responseText)
                : {};

        } catch (error) {

            // Backend can also send plain text

            result = {

                message: responseText

            };
        }


        /* =============================================
           HANDLE DUPLICATE APPLICATION
        ============================================= */

        if (response.status === 409) {

            showFormMessage(

                "You have already submitted an application. You can apply again after 30 days.",

                "error"

            );

            return;
        }


        /* =============================================
           HANDLE OTHER ERRORS
        ============================================= */

        if (!response.ok) {

            throw new Error(

                result.message ||

                result.error ||

                "Application submission failed."

            );
        }


        /* =============================================
           SAVE APPLICATION ID
        ============================================= */

        if (!result.applicationId) {

            throw new Error(

                result.message ||

                "Application ID was not received."

            );
        }


        localStorage.setItem(

            "applicationId",

            result.applicationId

        );


        /* =============================================
           SAVE APPLICATION STATUS
        ============================================= */

        localStorage.setItem(

            "applicationStatus",

            "PENDING"

        );


        /* =============================================
           SHOW SUCCESS MESSAGE
        ============================================= */

        showFormMessage(

            "✓ Application submitted successfully!",

            "success",

            3000

        );


    }


    catch (error) {

        console.error(

            "Application Error:",

            error

        );


        showFormMessage(

            error.message ||

            "Application submission failed.",

            "error"

        );

    }


    finally {

        // Enable Button Again

        submitBtn.disabled = false;

        submitBtn.innerHTML =
            'Submit Application <span>→</span>';

    }

});


/* =====================================================
   CLOSE SUCCESS MODAL
===================================================== */

function closeModal() {

    if (modal) {

        modal.classList.remove("show");
    }
}


/* =====================================================
   NAME UPDATE
===================================================== */

const fullName =
    document.getElementById("fullName");

const summaryName =
    document.getElementById("summaryName");


fullName.addEventListener("input", function() {

    if (fullName.value.trim() !== "") {

        summaryName.textContent = fullName.value;

    } else {

        summaryName.textContent =
            loggedInStudent?.name || "";
    }

});


/* =====================================================
   COLLEGE UPDATE
===================================================== */

const college =
    document.getElementById("college");

const summaryCollege =
    document.getElementById("summaryCollege");


college.addEventListener("input", function() {

    if (college.value.trim() !== "") {

        summaryCollege.textContent = college.value;

    } else {

        summaryCollege.textContent = "Not Provided";
    }

});


/* =====================================================
   MOBILE VALIDATION
===================================================== */

const mobile =
    document.getElementById("mobile");


mobile.addEventListener("input", function() {

    this.value = this.value.replace(/[^0-9]/g, "");

});


/* =====================================================
   APPLICATION COMPLETION
===================================================== */

const requiredFields =
    form.querySelectorAll("[required]");


const percentage =
    document.getElementById("percentage");


const completionFill =
    document.getElementById("completionFill");


function updateProgress() {

    let completed = 0;


    requiredFields.forEach(function(field) {

        // Checkbox

        if (field.type === "checkbox") {

            if (field.checked) {

                completed++;
            }
        }


        // File

        else if (field.type === "file") {

            if (field.files.length > 0) {

                completed++;
            }
        }


        // Other Fields

        else {

            if (field.value.trim() !== "") {

                completed++;
            }
        }

    });


    let progress = 0;


    if (requiredFields.length > 0) {

        progress = Math.round(

            (completed / requiredFields.length) * 100

        );
    }


    // Percentage

    if (percentage) {

        percentage.textContent = progress + "%";
    }


    // Progress Bar

    if (completionFill) {

        completionFill.style.width = progress + "%";
    }


    // DOCUMENT COUNT

    const files =
        form.querySelectorAll('input[type="file"]');


    let uploaded = 0;


    files.forEach(function(fileInput) {

        if (fileInput.files.length > 0) {

            uploaded++;
        }

    });


    const documentCount =
        document.getElementById("documentCount");


    if (documentCount) {

        documentCount.textContent =
            uploaded + " / 2 Uploaded";
    }

}


/* =====================================================
   LISTEN FOR CHANGES
===================================================== */

form.addEventListener("input", updateProgress);

form.addEventListener("change", updateProgress);


/* =====================================================
   INITIAL PROGRESS
===================================================== */

updateProgress();
