/* =====================================================
   CCL INTERNSHIP CERTIFICATE SYSTEM
===================================================== */


/* =====================================================
   API
===================================================== */

const API_URL =
    "https://ccl-internship-portal.onrender.com/api/applications";


/* =====================================================
   LOGIN STUDENT DATA
===================================================== */

const studentData =
    localStorage.getItem("student");


/* =====================================================
   HTML ELEMENTS
===================================================== */

const statusCard =
    document.getElementById("statusCard");

const statusIcon =
    document.getElementById("statusIcon");

const statusLabel =
    document.getElementById("statusLabel");

const statusTitle =
    document.getElementById("statusTitle");

const statusMessage =
    document.getElementById("statusMessage");

const downloadBtn =
    document.getElementById("downloadBtn");


/* =====================================================
   INTERNSHIP DETAIL ELEMENTS
===================================================== */

const studentName =
    document.getElementById("studentName");

const applicationId =
    document.getElementById("applicationId");

const internshipStartElement =
    document.getElementById("internshipStart");

const internshipEndElement =
    document.getElementById("internshipEnd");

const durationElement =
    document.getElementById("duration");

const departmentElement =
    document.getElementById("department");

const mentorElement =
    document.getElementById("mentor");

const locationElement =
    document.getElementById("location");


/* =====================================================
   CERTIFICATE PREVIEW ELEMENTS
===================================================== */

/*
   Main certificate paragraph name
*/
const certificateStudentName =
    document.getElementById(
        "certificateStudentName"
    );


/*
   IMPORTANT:
   Name of the Student : ______
*/
const certificateStudentNameDetails =
    document.getElementById(
        "certificateStudentNameDetails"
    );


/*
   Department
*/
const certificateDepartment =
    document.getElementById(
        "certificateDepartment"
    );


/*
   Internship Start Date
*/
const certificateStartDate =
    document.getElementById(
        "certificateStartDate"
    );


/*
   Internship End Date
*/
const certificateEndDate =
    document.getElementById(
        "certificateEndDate"
    );


/*
   Closing paragraph name
*/
const certificateStudentNameClosing =
    document.getElementById(
        "certificateStudentNameClosing"
    );


/*
   Certificate issue date
*/
const certificateIssueDate =
    document.getElementById(
        "certificateIssueDate"
    );


/* =====================================================
   GLOBAL APPLICATION DATA
===================================================== */

let currentApplication = null;

let certificateAvailableDate = null;


/* =====================================================
   LOGIN CHECK
===================================================== */

if (!studentData) {

    console.log(
        "No student login data found."
    );

    window.location.href =
        "login.html";

}


/* =====================================================
   LOAD LOGGED-IN STUDENT
===================================================== */

else {

    try {

        const student =
            JSON.parse(
                studentData
            );

        console.log(
            "Logged-in student:",
            student
        );

        loadCertificateData(
            student
        );

    } catch (error) {

        console.error(
            "Invalid student data:",
            error
        );

        localStorage.removeItem(
            "student"
        );

        window.location.href =
            "login.html";
    }
}


/* =====================================================
   LOAD CERTIFICATE DATA
===================================================== */

async function loadCertificateData(
    student
) {

    const studentId =
        student.id;

    console.log(
        "Student ID:",
        studentId
    );


    /* =================================================
       CHECK STUDENT ID
    ================================================= */

    if (!studentId) {

        console.error(
            "Student ID is missing."
        );

        showError(
            "Student ID not found. Please login again."
        );

        return;
    }


    try {

        /* =============================================
           FETCH APPLICATION
        ============================================= */

        const response =
            await fetch(
                `${API_URL}/student/${studentId}`
            );


        console.log(
            "API Status:",
            response.status
        );


        /* =============================================
           APPLICATION NOT FOUND
        ============================================= */

        if (!response.ok) {

            throw new Error(
                "Application not found."
            );
        }


        /* =============================================
           GET JSON
        ============================================= */

        const application =
            await response.json();


        console.log(
            "MongoDB Application:",
            application
        );


        /* =============================================
           SAVE APPLICATION
        ============================================= */

        currentApplication =
            application;


        /* =============================================
           UPDATE CERTIFICATE
        ============================================= */

        updateCertificateData(
            application
        );


        /* =============================================
           CHECK CERTIFICATE STATUS
        ============================================= */

        checkCertificateStatus();


    } catch (error) {

        console.error(
            "Certificate loading error:",
            error
        );

        showError(
            "Unable to load your internship data."
        );
    }
}


/* =====================================================
   UPDATE CERTIFICATE DATA
===================================================== */

function updateCertificateData(
    application
) {


    /* =================================================
       STUDENT NAME
    ================================================= */

    const name =
        application.fullName ||
        "Student";


    /*
       Dashboard / Internship Information
    */

    if (studentName) {

        studentName.textContent =
            name;
    }


    /*
       Certificate main paragraph
    */

    if (certificateStudentName) {

        certificateStudentName.textContent =
            name;
    }


    /*
       IMPORTANT:
       Name of the Student : NAME
    */

    if (certificateStudentNameDetails) {

        certificateStudentNameDetails.textContent =
            name;
    }


    /*
       Certificate closing paragraph
    */

    if (certificateStudentNameClosing) {

        certificateStudentNameClosing.textContent =
            name;
    }


    /* =================================================
       APPLICATION ID
    ================================================= */

    if (applicationId) {

        applicationId.textContent =
            "#" +
            (
                application.id ||
                "Not Generated"
            );
    }


    /* =================================================
       DEPARTMENT
    ================================================= */

    const department =
        application.department ||
        "Not Assigned";


    if (departmentElement) {

        departmentElement.textContent =
            department;
    }


    if (certificateDepartment) {

        certificateDepartment.textContent =
            department;
    }


    /* =================================================
       MENTOR
    ================================================= */

    if (mentorElement) {

        mentorElement.textContent =
            application.mentor ||
            "Not Assigned";
    }


    /* =================================================
       LOCATION
    ================================================= */

    if (locationElement) {

        locationElement.textContent =
            application.internshipLocation ||
            application.preferredLocation ||
            "Not Assigned";
    }


    /* =================================================
       DURATION
    ================================================= */

    if (durationElement) {

        durationElement.textContent =
            application.duration ||
            "Not Available";
    }


    /* =================================================
       START DATE
    ================================================= */

    let startDate = null;


    if (
        application.internshipStartDate
    ) {

        startDate =
            new Date(
                application.internshipStartDate
            );
    }


    if (
        startDate &&
        !isNaN(
            startDate.getTime()
        )
    ) {

        const formattedStart =
            formatDate(
                startDate
            );


        /*
           Internship Information
        */

        if (internshipStartElement) {

            internshipStartElement.textContent =
                formattedStart;
        }


        /*
           Certificate
        */

        if (certificateStartDate) {

            certificateStartDate.textContent =
                formattedStart;
        }


    } else {

        const fallbackStart =
            application.startMonth ||
            "Not Available";


        if (internshipStartElement) {

            internshipStartElement.textContent =
                fallbackStart;
        }


        if (certificateStartDate) {

            certificateStartDate.textContent =
                fallbackStart;
        }
    }


    /* =================================================
       CERTIFICATE AVAILABLE DATE
    ================================================= */

    if (
        application.certificateAvailableDate
    ) {

        certificateAvailableDate =
            new Date(
                application.certificateAvailableDate
            );

    } else {

        certificateAvailableDate =
            null;
    }


    /* =================================================
       END DATE
    ================================================= */

    let endDate = null;


    if (
        certificateAvailableDate &&
        !isNaN(
            certificateAvailableDate.getTime()
        )
    ) {

        endDate =
            new Date(
                certificateAvailableDate
            );
    }


    if (
        endDate &&
        !isNaN(
            endDate.getTime()
        )
    ) {

        const formattedEnd =
            formatDate(
                endDate
            );


        /*
           Internship Information
        */

        if (internshipEndElement) {

            internshipEndElement.textContent =
                formattedEnd;
        }


        /*
           Certificate
        */

        if (certificateEndDate) {

            certificateEndDate.textContent =
                formattedEnd;
        }


    } else {

        if (internshipEndElement) {

            internshipEndElement.textContent =
                "Not Available";
        }


        if (certificateEndDate) {

            certificateEndDate.textContent =
                "Not Available";
        }
    }


    /* =================================================
       CERTIFICATE ISSUE DATE
    ================================================= */

    if (certificateIssueDate) {

        if (
            endDate &&
            !isNaN(
                endDate.getTime()
            )
        ) {

            certificateIssueDate.textContent =
                formatDate(endDate);

        } else {

            certificateIssueDate.textContent =
                new Date().getFullYear();
        }
    }
}


/* =====================================================
   FORMAT DATE
===================================================== */

function formatDate(
    date
) {

    return date.toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );
}


/* =====================================================
   CHECK CERTIFICATE STATUS
===================================================== */

function checkCertificateStatus() {

    if (!currentApplication) {

        return;
    }


    /* =================================================
       ADMIN 2 APPROVAL CHECK
    ================================================= */

    if (
        currentApplication.admin2Status !==
        "APPROVED"
    ) {

        certificateLocked(
            "Your internship has not received final approval yet."
        );

        return;
    }


    /* =================================================
       CERTIFICATE DATE CHECK
    ================================================= */

    if (
        !certificateAvailableDate ||
        isNaN(
            certificateAvailableDate.getTime()
        )
    ) {

        certificateLocked(
            "Certificate completion date is not available yet."
        );

        return;
    }


    const now =
        new Date();


    /* =================================================
       CERTIFICATE READY
    ================================================= */

    if (
        now >=
        certificateAvailableDate
    ) {

        certificateReady();

        return;
    }


    /* =================================================
       CERTIFICATE NOT READY
    ================================================= */

    const difference =
        certificateAvailableDate -
        now;


    const days =
        Math.floor(
            difference /
            (
                1000 *
                60 *
                60 *
                24
            )
        );


    const hours =
        Math.floor(
            (
                difference /
                (
                    1000 *
                    60 *
                    60
                )
            ) % 24
        );


    const minutes =
        Math.floor(
            (
                difference /
                (
                    1000 *
                    60
                )
            ) % 60
        );


    const seconds =
        Math.floor(
            (
                difference /
                1000
            ) % 60
        );


    certificateLocked(
        `Your certificate will be available after internship completion. ${days} days ${hours} hours ${minutes} seconds remaining.`
    );
}


/* =====================================================
   CERTIFICATE LOCKED
===================================================== */

function certificateLocked(
    message
) {

    if (statusCard) {

        statusCard.classList.remove(
            "completed"
        );
    }


    if (statusIcon) {

        statusIcon.textContent =
            "🔒";
    }


    if (statusLabel) {

        statusLabel.textContent =
            "CERTIFICATE NOT AVAILABLE";
    }


    if (statusTitle) {

        statusTitle.textContent =
            "Your certificate is not ready yet";
    }


    if (statusMessage) {

        statusMessage.textContent =
            message;
    }


    if (downloadBtn) {

        downloadBtn.disabled =
            true;


        downloadBtn.classList.add(
            "locked"
        );


        downloadBtn.classList.remove(
            "ready"
        );


        downloadBtn.textContent =
            "🔒 Certificate Locked";
    }
}


/* =====================================================
   CERTIFICATE READY
===================================================== */

function certificateReady() {

    if (statusCard) {

        statusCard.classList.add(
            "completed"
        );
    }


    if (statusIcon) {

        statusIcon.textContent =
            "✓";
    }


    if (statusLabel) {

        statusLabel.textContent =
            "CERTIFICATE READY";
    }


    if (statusTitle) {

        statusTitle.textContent =
            "Your internship certificate is ready";
    }


    if (statusMessage) {

        statusMessage.textContent =
            "Congratulations! You have successfully completed your internship.";
    }


    if (downloadBtn) {

        downloadBtn.disabled =
            false;


        downloadBtn.classList.remove(
            "locked"
        );


        downloadBtn.classList.add(
            "ready"
        );


        downloadBtn.textContent =
            "⬇ Download Certificate";
    }
}


/* =====================================================
   SHOW ERROR
===================================================== */

function showError(
    message
) {

    if (statusCard) {

        statusCard.classList.remove(
            "completed"
        );
    }


    if (statusIcon) {

        statusIcon.textContent =
            "⚠️";
    }


    if (statusLabel) {

        statusLabel.textContent =
            "ERROR";
    }


    if (statusTitle) {

        statusTitle.textContent =
            "Unable to load certificate";
    }


    if (statusMessage) {

        statusMessage.textContent =
            message;
    }


    if (downloadBtn) {

        downloadBtn.disabled =
            true;


        downloadBtn.textContent =
            "Certificate Unavailable";
    }
}


/* =====================================================
   DOWNLOAD BUTTON
===================================================== */

if (downloadBtn) {

    downloadBtn.addEventListener(
        "click",
        function () {

            /* =========================================
               APPLICATION CHECK
            ========================================= */

            if (!currentApplication) {

                alert(
                    "Certificate data is still loading."
                );

                return;
            }


            /* =========================================
               APPROVAL CHECK
            ========================================= */

            if (
                currentApplication.admin2Status !==
                "APPROVED"
            ) {

                alert(
                    "Your internship has not received final approval yet."
                );

                return;
            }


            /* =========================================
               DATE CHECK
            ========================================= */

            if (
                !certificateAvailableDate
            ) {

                alert(
                    "Certificate completion date is not available."
                );

                return;
            }


            const now =
                new Date();


            if (
                now <
                certificateAvailableDate
            ) {

                alert(
                    "Your internship is still ongoing. The certificate will be available after completion."
                );

                return;
            }


            /* =========================================
               GENERATE PDF
            ========================================= */

            generateCertificate();

        }
    );
}


/* =====================================================
   GENERATE CERTIFICATE PDF
===================================================== */

async function generateCertificate() {

    /* =================================================
       IMPORTANT:
       HTML mein class = official-certificate
    ================================================= */

    const certificate =
        document.querySelector(
            ".official-certificate"
        );


    if (!certificate) {

        alert(
            "Certificate preview not found."
        );

        console.error(
            "Element .official-certificate not found."
        );

        return;
    }


    /* =================================================
       HTML2CANVAS CHECK
    ================================================= */

    if (!window.html2canvas) {

        alert(
            "Certificate PDF library is not loaded."
        );

        return;
    }


    /* =================================================
       JSPDF CHECK
    ================================================= */

    if (
        !window.jspdf ||
        !window.jspdf.jsPDF
    ) {

        alert(
            "PDF library is not loaded."
        );

        return;
    }


    /* =================================================
       BUTTON LOADING
    ================================================= */

    downloadBtn.textContent =
        "Generating Certificate...";


    downloadBtn.disabled =
        true;


    try {

        /* =================================================
           CREATE CANVAS
        ================================================= */

        const canvas =
            await html2canvas(
                certificate,
                {
                    scale: 2,

                    useCORS: true,

                    backgroundColor:
                        "#ffffff"
                }
            );


        /* =================================================
           CONVERT CANVAS TO IMAGE
        ================================================= */

        const imageData =
            canvas.toDataURL(
                "image/png"
            );


        /* =================================================
           CREATE PDF
        ================================================= */

        const {
            jsPDF
        } =
            window.jspdf;


        const pdf =
            new jsPDF(
                "landscape",
                "mm",
                "a4"
            );


        /* =================================================
           PAGE SIZE
        ================================================= */

        const pageWidth =
            pdf.internal.pageSize.getWidth();


        const pageHeight =
            pdf.internal.pageSize.getHeight();


        /* =================================================
           MARGIN
        ================================================= */

        const margin =
            10;


        const availableWidth =
            pageWidth -
            (
                margin * 2
            );


        const availableHeight =
            pageHeight -
            (
                margin * 2
            );


        /* =================================================
           IMAGE RATIO
        ================================================= */

        const imageRatio =
            canvas.width /
            canvas.height;


        let imageWidth =
            availableWidth;


        let imageHeight =
            imageWidth /
            imageRatio;


        /* =================================================
           FIT IMAGE
        ================================================= */

        if (
            imageHeight >
            availableHeight
        ) {

            imageHeight =
                availableHeight;


            imageWidth =
                imageHeight *
                imageRatio;
        }


        /* =================================================
           CENTER IMAGE
        ================================================= */

        const x =
            (
                pageWidth -
                imageWidth
            ) / 2;


        const y =
            (
                pageHeight -
                imageHeight
            ) / 2;


        /* =================================================
           ADD CERTIFICATE
        ================================================= */

        pdf.addImage(
            imageData,
            "PNG",
            x,
            y,
            imageWidth,
            imageHeight
        );


        /* =================================================
           FILE NAME
        ================================================= */

        const name =
            currentApplication.fullName ||
            "Student";


        const safeName =
            name
                .replace(
                    /[^a-z0-9]/gi,
                    "_"
                );


        pdf.save(
            `CCL_Internship_Certificate_${safeName}.pdf`
        );


    } catch (error) {

        console.error(
            "Certificate generation error:",
            error
        );


        alert(
            "Unable to generate certificate. Please try again."
        );


    } finally {

        /* =================================================
           RESET BUTTON
        ================================================= */

        downloadBtn.textContent =
            "⬇ Download Certificate";


        downloadBtn.disabled =
            false;
    }
}


/* =====================================================
   AUTO STATUS REFRESH
===================================================== */

setInterval(
    function () {

        checkCertificateStatus();

    },
    1000
);