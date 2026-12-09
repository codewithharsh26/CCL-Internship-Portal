/* =====================================================
   API
===================================================== */

const BASE_URL = "https://ccl-internship-portal.onrender.com";
const API_URL = `${BASE_URL}/api/applications`;


/* =====================================================
   FORM ELEMENTS
===================================================== */

const form =
    document.getElementById("applicationForm");

const modal =
    document.getElementById("successModal");

const submitBtn =
    document.getElementById("submitBtn");


/* =====================================================
   LOAD LOGGED-IN STUDENT
===================================================== */

async function loadStudentData() {

    const studentId =
        localStorage.getItem("studentId");

    console.log("Student ID:", studentId);

    if (!studentId) {

        console.log(
            "Student ID not found in localStorage"
        );

        return;
    }

    try {

        const response =
            await fetch(
                `${BASE_URL}/students/${studentId}`
            );

        if (!response.ok) {

            throw new Error(
                "Student not found"
            );
        }

        const student =
            await response.json();

        console.log(
            "Logged-in student:",
            student
        );


        /* =================================================
           HEADER STUDENT NAME
        ================================================= */

        const headerStudentName =
            document.getElementById(
                "headerStudentName"
            );

        if (headerStudentName) {

            headerStudentName.textContent =
                student.name;
        }


        /* =================================================
           SUMMARY STUDENT NAME
        ================================================= */

        const summaryName =
            document.getElementById(
                "summaryName"
            );

        if (summaryName) {

            summaryName.textContent =
                student.name;
        }


        /* =================================================
           FULL NAME INPUT
        ================================================= */

        const fullName =
            document.getElementById(
                "fullName"
            );

        if (fullName) {

            fullName.value =
                student.name;

            /*
- Trigger input event so that
- summaryName also updates
             */
            fullName.dispatchEvent(
                new Event("input")
            );
        }


        /* =================================================
           EMAIL
        ================================================= */

        const email =
            document.getElementById("email");

        if (email) {

            email.value =
                student.email || "";
        }


        /* =================================================
           MOBILE
        ================================================= */

        const mobile =
            document.getElementById("mobile");

        if (mobile) {

            mobile.value =
                student.phone || "";
        }


        /* =================================================
           DATE OF BIRTH
        ================================================= */

        const dob =
            document.getElementById("dob");

        if (dob) {

            dob.value =
                student.dob || "";
        }


        /* =================================================
           GENDER
        ================================================= */

        const gender =
            document.getElementById("gender");

        if (gender) {

            gender.value =
                student.gender || "";
        }


        /* =================================================
           COLLEGE
        ================================================= */

        const college =
            document.getElementById("college");

        if (college) {

            college.value =
                student.college || "";
        }


        /* =================================================
           COLLEGE SUMMARY
        ================================================= */

        const summaryCollege =
            document.getElementById(
                "summaryCollege"
            );

        if (summaryCollege) {

            summaryCollege.textContent =
                student.college ||
                "Not Provided";
        }


        /* =================================================
           BRANCH
        ================================================= */

        const branch =
            document.getElementById("branch");

        if (branch) {

            branch.value =
                student.branch || "";
        }


        /* =================================================
           SEMESTER
        ================================================= */

        const semester =
            document.getElementById("semester");

        if (semester) {

            semester.value =
                student.semester || "";
        }


        /* Update progress after loading data */

        updateProgress();


    } catch (error) {

        console.error(
            "Student loading error:",
            error
        );

    }
}


/* =====================================================
   FILE UPLOAD
===================================================== */

function showFile(input) {

    const fileNameBox =
        input.parentElement.nextElementSibling;

    if (input.files.length > 0) {

        const file =
            input.files[0];


        /* PDF check */

        if (file.type !== "application/pdf") {

            alert(
                "Please upload PDF files only."
            );

            input.value = "";

            fileNameBox.textContent =
                "No file chosen";

            updateProgress();

            return;
        }


        /* 2 MB check */

        if (file.size > 2 * 1024 * 1024) {

            alert(
                "File size must be less than 2 MB."
            );

            input.value = "";

            fileNameBox.textContent =
                "No file chosen";

            updateProgress();

            return;
        }


        fileNameBox.textContent =
            "✓ " + file.name;

        fileNameBox.style.color =
            "#159447";
    }

    updateProgress();
}


/* =====================================================
   FORM SUBMIT
===================================================== */

form.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        /* Browser validation */

        if (!form.checkValidity()) {

            form.reportValidity();

            return;
        }


        /* Check documents */

        const idCard =
            document.getElementById("idCard");

        const noc =
            document.getElementById("noc");


        if (!idCard.files.length) {

            alert(
                "Please upload your College ID Card."
            );

            return;
        }


        if (!noc.files.length) {

            alert(
                "Please upload your NOC / Recommendation letter."
            );

            return;
        }


        /* Disable button */

        submitBtn.disabled =
            true;

        submitBtn.textContent =
            "Submitting...";


        try {

            /* Create FormData */

            const formData =
                new FormData(form);


            /* Student ID from login */

            const studentId =
                localStorage.getItem(
                    "studentId"
                );


            if (studentId) {

                formData.append(
                    "studentId",
                    studentId
                );
            }


            /* Send data to Spring Boot */

            const response =
                await fetch(
                    API_URL,
                    {
                        method: "POST",
                        body: formData
                    }
                );


            /* Backend response */

            const result =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Application submission failed"
                );
            }


            /* Save application ID */

            localStorage.setItem(
                "applicationId",
                result.applicationId
            );


            /* Save application status */

            localStorage.setItem(
                "applicationStatus",
                "PENDING"
            );


            /* Show application ID */

            const applicationId =
                document.getElementById(
                    "applicationId"
                );


            if (applicationId) {

                applicationId.textContent =
                    result.applicationId;
            }


            /* Show success modal */

            modal.classList.add(
                "show"
            );


        } catch (error) {

            console.error(
                "Application Error:",
                error
            );


            alert(
                "Application submission failed.\n\n" +
                error.message
            );


        } finally {

            /* Enable button */

            submitBtn.disabled =
                false;

            submitBtn.textContent =
                "Submit Application";
        }

    }
);


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal() {

    modal.classList.remove(
        "show"
    );
}


/* =====================================================
   NAME UPDATE
===================================================== */

const fullName =
    document.getElementById(
        "fullName"
    );

const summaryName =
    document.getElementById(
        "summaryName"
    );


fullName.addEventListener(
    "input",
    function() {

        if (
            fullName.value.trim() !== ""
        ) {

            summaryName.textContent =
                fullName.value;

        } else {

            summaryName.textContent =
                "Harsh Kumar";
        }

    }
);


/* =====================================================
   COLLEGE UPDATE
===================================================== */

const college =
    document.getElementById(
        "college"
    );

const summaryCollege =
    document.getElementById(
        "summaryCollege"
    );


college.addEventListener(
    "input",
    function() {

        if (
            college.value.trim() !== ""
        ) {

            summaryCollege.textContent =
                college.value;

        } else {

            summaryCollege.textContent =
                "Not Provided";
        }

    }
);


/* =====================================================
   MOBILE VALIDATION
===================================================== */

const mobile =
    document.getElementById(
        "mobile"
    );


mobile.addEventListener(
    "input",
    function() {

        this.value =
            this.value.replace(
                /[^0-9]/g,
                ""
            );

    }
);


/* =====================================================
   APPLICATION COMPLETION
===================================================== */

const requiredFields =
    form.querySelectorAll(
        "[required]"
    );


const percentage =
    document.getElementById(
        "percentage"
    );

const completionFill =
    document.getElementById(
        "completionFill"
    );


function updateProgress() {

    let completed = 0;


    requiredFields.forEach(
        function(field) {

            if (
                field.type ===
                "checkbox"
            ) {

                if (field.checked) {

                    completed++;
                }

            } else if (
                field.type ===
                "file"
            ) {

                if (
                    field.files.length > 0
                ) {

                    completed++;
                }

            } else {

                if (
                    field.value.trim() !== ""
                ) {

                    completed++;
                }
            }

        }
    );


    let progress = 0;


    if (
        requiredFields.length > 0
    ) {

        progress =
            Math.round(
                (
                    completed /
                    requiredFields.length
                ) * 100
            );
    }


    percentage.textContent =
        progress + "%";


    completionFill.style.width =
        progress + "%";


    /* =================================================
       DOCUMENT COUNT
    ================================================= */

    const files =
        form.querySelectorAll(
            'input[type="file"]'
        );


    let uploaded = 0;


    files.forEach(
        function(fileInput) {

            if (
                fileInput.files.length > 0
            ) {

                uploaded++;
            }

        }
    );


    const documentCount =
        document.getElementById(
            "documentCount"
        );


    if (documentCount) {

        documentCount.textContent =
            uploaded + " / 2 Uploaded";
    }

}


/* =====================================================
   LISTEN FOR CHANGES
===================================================== */

form.addEventListener(
    "input",
    updateProgress
);


form.addEventListener(
    "change",
    updateProgress
);


/* =====================================================
   INITIAL PROGRESS
===================================================== */

updateProgress();


/* =====================================================
   LOAD STUDENT WHEN PAGE OPENS
===================================================== */

loadStudentData();