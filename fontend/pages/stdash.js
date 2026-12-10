/* =====================================================
   CCL STUDENT DASHBOARD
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
   CHECK LOGIN
===================================================== */

if (!studentData) {

    window.location.href =
        "login.html";

} else {

    const student =
        JSON.parse(studentData);

    const studentName =
        student.name || "Student";


    /* =================================================
       STUDENT NAME
    ================================================= */

    const sidebarName =
        document.querySelector(
            ".student-mini h3"
        );

    if (sidebarName) {

        sidebarName.textContent =
            studentName;
    }


    const headerName =
        document.querySelector(
            ".header-user h3"
        );

    if (headerName) {

        headerName.textContent =
            studentName;
    }


    const welcome =
        document.querySelector(
            ".welcome-section h2"
        );

    if (welcome) {

        welcome.innerHTML =
            `Welcome back, ${studentName} 👋`;
    }


    /* =================================================
       LOAD APPLICATION
    ================================================= */

    loadStudentApplication(
        student
    );
}


/* =====================================================
   LOAD STUDENT APPLICATION
===================================================== */

async function loadStudentApplication(student) {

    const studentId =
        student.id;

    const studentEmail =
        student.email;


    console.log(
        "Logged-in Student:",
        student
    );

    console.log(
        "Student ID:",
        studentId
    );

    console.log(
        "Student Email:",
        studentEmail
    );


    try {

        /* =================================================
           FIRST TRY - STUDENT ID
        ================================================= */

        if (studentId) {

            const response =
                await fetch(
                    `${API_URL}/student/${studentId}`
                );


            console.log(
                "Student ID API Status:",
                response.status
            );


            if (response.ok) {

                const application =
                    await response.json();


                console.log(
                    "Application Found By ID:",
                    application
                );


                updateDashboard(
                    application
                );

                return;
            }
        }


        /* =================================================
           SECOND TRY - ALL APPLICATIONS
           EMAIL SE MATCH
        ================================================= */

        console.log(
            "Student ID se application nahi mili."
        );


        const allResponse =
            await fetch(
                API_URL
            );


        console.log(
            "All Applications API Status:",
            allResponse.status
        );


        if (!allResponse.ok) {

            throw new Error(
                "Unable to load applications"
            );
        }


        const applications =
            await allResponse.json();


        console.log(
            "All Applications:",
            applications
        );


        /* =================================================
           FIND APPLICATION BY EMAIL
        ================================================= */

        const application =
            applications.find(
                function(app) {

                    return (
                        studentEmail &&
                        app.email &&
                        app.email.toLowerCase() ===
                        studentEmail.toLowerCase()
                    );

                }
            );


        /* =================================================
           APPLICATION FOUND
        ================================================= */

        if (application) {

            console.log(
                "Application Found By Email:",
                application
            );


            updateDashboard(
                application
            );

            return;
        }


        /* =================================================
           NO APPLICATION
        ================================================= */

        console.log(
            "No application found for this student."
        );


        showNotApplied();


    } catch (error) {

        console.error(
            "Application loading error:",
            error
        );


        showNotApplied();
    }
}


/* =====================================================
   NO APPLICATION
===================================================== */

function showNotApplied() {


    /* =================================================
       APPLICATION CARD
    ================================================= */

    const applicationStatus =
        document.querySelector(
            ".stats .stat-card:nth-child(1) .stat-info h3"
        );


    const applicationText =
        document.querySelector(
            ".stats .stat-card:nth-child(1) .stat-info p"
        );


    if (applicationStatus) {

        applicationStatus.textContent =
            "Not Applied";
    }


    if (applicationText) {

        applicationText.textContent =
            "Application not submitted";
    }


    /* =================================================
       STATUS CARD
    ================================================= */

    const status =
        document.querySelector(
            ".stats .stat-card:nth-child(2) .stat-info h3"
        );


    const statusText =
        document.querySelector(
            ".stats .stat-card:nth-child(2) .stat-info p"
        );


    if (status) {

        status.textContent =
            "Not Applied";

        status.className =
            "";
    }


    if (statusText) {

        statusText.textContent =
            "Please apply for internship";
    }


    /* =================================================
       APPLICATION ID
    ================================================= */

    const applicationId =
        document.querySelector(
            ".welcome-date strong"
        );


    if (applicationId) {

        applicationId.textContent =
            "Not Generated";
    }


    /* =================================================
       STATUS BADGE
    ================================================= */

    const badge =
        document.querySelector(
            ".status-badge"
        );


    if (badge) {

        badge.textContent =
            "Not Applied";
    }


    /* =================================================
       TIMELINE
    ================================================= */

    const timelineItems =
        document.querySelectorAll(
            ".timeline-item"
        );


    if (timelineItems.length >= 5) {

        timelineItems.forEach(
            function(item) {

                item.classList.remove(
                    "completed",
                    "active"
                );

                item.classList.add(
                    "upcoming"
                );

            }
        );


        /* STEP 1 */

        setTimelineText(
            timelineItems[0],
            "Application Not Submitted",
            "Please submit your internship application.",
            "Waiting for application"
        );


        timelineItems[0].classList.remove(
            "upcoming"
        );

        timelineItems[0].classList.add(
            "active"
        );


        /* STEP 2 */

        setTimelineText(
            timelineItems[1],
            "GM Office Review",
            "Will start after application submission.",
            "Not Started"
        );


        /* STEP 3 */

        setTimelineText(
            timelineItems[2],
            "Final Approval",
            "Will start after GM Office approval.",
            "Not Started"
        );


        /* STEP 4 */

        setTimelineText(
            timelineItems[3],
            "Internship",
            "Available after final approval.",
            "Not Started"
        );


        /* STEP 5 */

        setTimelineText(
            timelineItems[4],
            "Certificate",
            "Available after successful completion.",
            "Not Available"
        );
    }


    /* =================================================
       MENTOR
    ================================================= */

    const mentorCard =
        document.querySelector(
            ".stats .stat-card:nth-child(3) .stat-info h3"
        );


    const mentorText =
        document.querySelector(
            ".stats .stat-card:nth-child(3) .stat-info p"
        );


    if (mentorCard) {

        mentorCard.textContent =
            "Not Assigned";
    }


    if (mentorText) {

        mentorText.textContent =
            "Available after approval";
    }


    /* =================================================
       INTERNSHIP
    ================================================= */

    const internshipCard =
        document.querySelector(
            ".stats .stat-card:nth-child(4) .stat-info h3"
        );


    const internshipText =
        document.querySelector(
            ".stats .stat-card:nth-child(4) .stat-info p"
        );


    if (internshipCard) {

        internshipCard.textContent =
            "Not Started";
    }


    if (internshipText) {

        internshipText.textContent =
            "Apply first";
    }


    /* =================================================
       INTERNSHIP DETAILS
    ================================================= */

    const detailItems =
        document.querySelectorAll(
            ".details .detail-item h3"
        );


    if (detailItems.length >= 6) {

        detailItems[0].textContent =
            "Not Assigned";

        detailItems[1].textContent =
            "Not Assigned";

        detailItems[2].textContent =
            "Not Assigned";

        detailItems[3].textContent =
            "Not Started";

        detailItems[4].textContent =
            "Not Started";

        detailItems[5].textContent =
            "30 Days";
    }


    /* =================================================
       INTERNSHIP PROGRESS
    ================================================= */

    const progress =
        document.querySelector(
            ".progress-heading strong"
        );


    const progressFill =
        document.querySelector(
            ".progress-fill"
        );


    const progressText =
        document.querySelector(
            ".progress-section p"
        );


    if (progress) {

        progress.textContent =
            "0%";
    }


    if (progressFill) {

        progressFill.style.width =
            "0%";
    }


    if (progressText) {

        progressText.textContent =
            "Internship has not started.";
    }


    /* =================================================
       CERTIFICATE
    ================================================= */

    disableCertificate();


    /* =================================================
       NOTIFICATIONS
    ================================================= */

    const notificationList =
        document.querySelector(
            ".notification-list"
        );


    if (notificationList) {

        notificationList.innerHTML = `

            <div class="notification-item">

                <div class="notification-icon">
                    📝
                </div>

                <div>

                    <h3>
                        Application Not Submitted
                    </h3>

                    <p>
                        Please submit your internship
                        application to begin the process.
                    </p>

                    <span>
                        Waiting for application
                    </span>

                </div>

            </div>

        `;
    }
}


/* =====================================================
   UPDATE DASHBOARD
===================================================== */

function updateDashboard(application) {


    console.log(
        "Updating dashboard:",
        application
    );


    /* =================================================
       APPLICATION ID
    ================================================= */

    const applicationId =
        document.querySelector(
            ".welcome-date strong"
        );


    if (applicationId) {

        applicationId.textContent =
            "#" + application.id;
    }


    /* =================================================
       APPLICATION CARD
    ================================================= */

    const applicationCard =
        document.querySelector(
            ".stats .stat-card:nth-child(1) .stat-info h3"
        );


    const applicationText =
        document.querySelector(
            ".stats .stat-card:nth-child(1) .stat-info p"
        );


    if (applicationCard) {

        applicationCard.textContent =
            "Submitted";
    }


    if (applicationText) {

        applicationText.textContent =
            "Application submitted successfully";
    }


    /* =================================================
       STATUS
    ================================================= */

    const status =
        application.status ||
        "PENDING";


    const admin1Status =
        application.admin1Status ||
        "PENDING";


    const admin2Status =
        application.admin2Status ||
        "PENDING";


    console.log(
        "Main Status:",
        status
    );


    console.log(
        "GM Status:",
        admin1Status
    );


    console.log(
        "Final Admin Status:",
        admin2Status
    );


    /* =================================================
       STATUS CARD
    ================================================= */

    const statusElement =
        document.querySelector(
            ".stats .stat-card:nth-child(2) .stat-info h3"
        );


    const statusText =
        document.querySelector(
            ".stats .stat-card:nth-child(2) .stat-info p"
        );


    if (
        statusElement &&
        statusText
    ) {


        if (
            status === "REJECTED"
        ) {

            statusElement.textContent =
                "Rejected";

            statusElement.className =
                "rejected";

            statusText.textContent =
                application.rejectionReason ||
                "Application rejected";
        }


        else if (
            admin1Status === "PENDING"
        ) {

            statusElement.textContent =
                "Pending";

            statusElement.className =
                "pending";

            statusText.textContent =
                "Waiting for GM Office review";
        }


        else if (
            admin1Status === "APPROVED" &&
            admin2Status === "PENDING"
        ) {

            statusElement.textContent =
                "GM Approved";

            statusElement.className =
                "approved";

            statusText.textContent =
                "Waiting for final approval";
        }


        else if (
            admin1Status === "APPROVED" &&
            admin2Status === "APPROVED"
        ) {

            statusElement.textContent =
                "Approved";

            statusElement.className =
                "approved";

            statusText.textContent =
                "Final approval completed";
        }

    }


    /* =================================================
       STATUS BADGE
    ================================================= */

    const badge =
        document.querySelector(
            ".status-badge"
        );


    if (badge) {

        if (
            status === "REJECTED"
        ) {

            badge.textContent =
                "Rejected";
        }


        else if (
            admin1Status === "PENDING"
        ) {

            badge.textContent =
                "Pending";
        }


        else if (
            admin1Status === "APPROVED" &&
            admin2Status === "PENDING"
        ) {

            badge.textContent =
                "GM Approved";
        }


        else {

            badge.textContent =
                "Approved";
        }
    }


    /* =================================================
       MENTOR
       ADMIN 2 SE ASSIGNED MENTOR
    ================================================= */

    const mentorCard =
        document.querySelector(
            ".stats .stat-card:nth-child(3) .stat-info h3"
        );


    const mentorText =
        document.querySelector(
            ".stats .stat-card:nth-child(3) .stat-info p"
        );


    if (mentorCard) {

        mentorCard.textContent =
            application.mentor ||
            "Not Assigned";
    }


    if (mentorText) {

        mentorText.textContent =
            application.mentor
                ? "Mentor assigned"
                : "Available after final approval";
    }


    /* =================================================
       INTERNSHIP
    ================================================= */

    const internshipCard =
        document.querySelector(
            ".stats .stat-card:nth-child(4) .stat-info h3"
        );


    const internshipText =
        document.querySelector(
            ".stats .stat-card:nth-child(4) .stat-info p"
        );


    if (internshipCard) {

        internshipCard.textContent =
            "Not Started";
    }


    if (internshipText) {

        internshipText.textContent =
            application.startMonth
                ? `Starts in ${application.startMonth}`
                : "Available after final approval";
    }


    /* =================================================
       INTERNSHIP DETAILS
    ================================================= */

    const detailItems =
        document.querySelectorAll(
            ".details .detail-item h3"
        );


    if (detailItems.length >= 6) {

        /* MENTOR */

        detailItems[0].textContent =
            application.mentor ||
            "Not Assigned";


        /* DEPARTMENT */

        detailItems[1].textContent =
            application.department ||
            "Not Assigned";


        /* LOCATION */

        detailItems[2].textContent =
            application.internshipLocation ||
            application.preferredLocation ||
            "Not Assigned";


        /* START DATE / MONTH */

        detailItems[3].textContent =
            application.startMonth ||
            "Not Started";


        /* END DATE */

        detailItems[4].textContent =
            admin2Status === "APPROVED"
                ? "Internship Pending"
                : "Not Started";


        /* DURATION */

        detailItems[5].textContent =
            application.duration ||
            "30 Days";
    }


    /* =================================================
       INTERNSHIP PROGRESS
    ================================================= */

    const progress =
        document.querySelector(
            ".progress-heading strong"
        );


    const progressFill =
        document.querySelector(
            ".progress-fill"
        );


    const progressText =
        document.querySelector(
            ".progress-section p"
        );


    if (progress) {

        progress.textContent =
            "0%";
    }


    if (progressFill) {

        progressFill.style.width =
            "0%";
    }


    if (progressText) {

        if (
            admin2Status === "APPROVED"
        ) {

            progressText.textContent =
                "Internship is ready to begin.";

        } else {

            progressText.textContent =
                "Internship has not started.";
        }
    }


    /* =================================================
       NOTIFICATIONS
    ================================================= */

    const notificationList =
        document.querySelector(
            ".notification-list"
        );


    if (notificationList) {


        if (
            status === "REJECTED"
        ) {

            notificationList.innerHTML = `

                <div class="notification-item">

                    <div class="notification-icon">
                        ❌
                    </div>

                    <div>

                        <h3>
                            Application Rejected
                        </h3>

                        <p>
                            ${application.rejectionReason ||
                            "Your application has been rejected."}
                        </p>

                        <span>
                            Application status
                        </span>

                    </div>

                </div>

            `;
        }


        else if (
            admin1Status === "APPROVED" &&
            admin2Status === "PENDING"
        ) {

            notificationList.innerHTML = `

                <div class="notification-item">

                    <div class="notification-icon">
                        ✅
                    </div>

                    <div>

                        <h3>
                            GM Approval Completed
                        </h3>

                        <p>
                            Your application has been approved
                            by the GM Office and is waiting for
                            final approval.
                        </p>

                        <span>
                            GM Approved
                        </span>

                    </div>

                </div>

            `;
        }


        else if (
            admin1Status === "PENDING"
        ) {

            notificationList.innerHTML = `

                <div class="notification-item">

                    <div class="notification-icon">
                        ⏳
                    </div>

                    <div>

                        <h3>
                            Application Under Review
                        </h3>

                        <p>
                            Your application is waiting for
                            GM Office review.
                        </p>

                        <span>
                            Pending
                        </span>

                    </div>

                </div>

            `;
        }


        else if (
            admin2Status === "APPROVED"
        ) {

            notificationList.innerHTML = `

                <div class="notification-item">

                    <div class="notification-icon">
                        🎉
                    </div>

                    <div>

                        <h3>
                            Final Approval Completed
                        </h3>

                        <p>
                            Your internship application has
                            received final approval.
                        </p>

                        <span>
                            Approved
                        </span>

                    </div>

                </div>

            `;
        }

    }


    /* =================================================
       TIMELINE
    ================================================= */

    updateTimeline(
        application
    );


    /* =================================================
       CERTIFICATE
    ================================================= */

    updateCertificate(
        application
    );
}


/* =====================================================
   SAFE TIMELINE TEXT FUNCTION
===================================================== */

function setTimelineText(
    item,
    title,
    description,
    statusText
) {

    if (!item) {

        return;
    }


    const titleElement =
        item.querySelector(
            "h3"
        );


    const descriptionElement =
        item.querySelector(
            "p"
        );


    const statusElement =
        item.querySelector(
            "span"
        );


    if (titleElement) {

        titleElement.textContent =
            title;
    }


    if (descriptionElement) {

        descriptionElement.textContent =
            description;
    }


    if (statusElement) {

        statusElement.textContent =
            statusText;
    }
}


/* =====================================================
   UPDATE TIMELINE
===================================================== */

function updateTimeline(
    application
) {


    const items =
        document.querySelectorAll(
            ".timeline-item"
        );


    if (items.length < 5) {

        console.log(
            "Timeline items not found."
        );

        return;
    }


    const status =
        application.status ||
        "PENDING";


    const admin1Status =
        application.admin1Status ||
        "PENDING";


    const admin2Status =
        application.admin2Status ||
        "PENDING";


    console.log(
        "Timeline Status:",
        status
    );


    console.log(
        "Timeline GM Status:",
        admin1Status
    );


    console.log(
        "Timeline Final Status:",
        admin2Status
    );


    /* =================================================
       RESET
    ================================================= */

    items.forEach(
        function(item) {

            item.classList.remove(
                "completed",
                "active"
            );

            item.classList.add(
                "upcoming"
            );

        }
    );


    /* =================================================
       STEP 1
       APPLICATION SUBMITTED
    ================================================= */

    setStep(
        items[0],
        "completed"
    );


    setTimelineText(
        items[0],
        "Application Submitted",
        "Your application was successfully submitted.",
        "Submitted"
    );


    /* =================================================
       STEP 2
       GM OFFICE REVIEW
    ================================================= */

    if (
        admin1Status === "APPROVED"
    ) {

        setStep(
            items[1],
            "completed"
        );


        setTimelineText(
            items[1],
            "GM Office Review",
            "Application verified and approved by the GM Office.",
            "Approved"
        );

    }


    else if (
        admin1Status === "REJECTED"
    ) {

        setStep(
            items[1],
            "active"
        );


        setTimelineText(
            items[1],
            "GM Office Review",
            "Application was rejected by the GM Office.",
            "Rejected"
        );

    }


    else {

        setStep(
            items[1],
            "active"
        );


        setTimelineText(
            items[1],
            "GM Office Review",
            "Application is waiting for GM Office review.",
            "Pending"
        );
    }


    /* =================================================
       STEP 3
       FINAL APPROVAL
    ================================================= */

    if (
        admin2Status === "APPROVED"
    ) {

        setStep(
            items[2],
            "completed"
        );


        setTimelineText(
            items[2],
            "Final Approval",
            "Application approved by the final administrator.",
            "Approved"
        );

    }


    else if (
        admin1Status === "APPROVED"
    ) {

        setStep(
            items[2],
            "active"
        );


        setTimelineText(
            items[2],
            "Final Approval",
            "Waiting for final administrator approval.",
            "Pending"
        );

    }


    else {

        setStep(
            items[2],
            "upcoming"
        );


        setTimelineText(
            items[2],
            "Final Approval",
            "Will start after GM Office approval.",
            "Not Started"
        );
    }


    /* =================================================
       STEP 4
       INTERNSHIP
    ================================================= */

    if (
        admin2Status === "APPROVED"
    ) {

        setStep(
            items[3],
            "active"
        );


        setTimelineText(
            items[3],
            "Internship",
            "Your internship is ready to begin.",
            "Not Started"
        );

    }


    else {

        setStep(
            items[3],
            "upcoming"
        );


        setTimelineText(
            items[3],
            "Internship",
            "Available after final approval.",
            "Not Started"
        );
    }


    /* =================================================
       STEP 5
       CERTIFICATE
    ================================================= */

    if (
        isCertificateAvailable(
            application
        )
    ) {

        setStep(
            items[4],
            "completed"
        );


        setTimelineText(
            items[4],
            "Certificate",
            "Your internship certificate is ready.",
            "Available"
        );

    }


    else {

        setStep(
            items[4],
            "upcoming"
        );


        setTimelineText(
            items[4],
            "Certificate",
            "Available after successful completion.",
            "Not Available"
        );
    }


    /* =================================================
       REJECTED
    ================================================= */

    if (
        status === "REJECTED"
    ) {

        setStep(
            items[0],
            "completed"
        );


        setTimelineText(
            items[0],
            "Application Rejected",
            application.rejectionReason ||
            "Your application was rejected.",
            "Rejected"
        );


        setStep(
            items[1],
            "upcoming"
        );


        setStep(
            items[2],
            "upcoming"
        );


        setStep(
            items[3],
            "upcoming"
        );


        setStep(
            items[4],
            "upcoming"
        );
    }
}


/* =====================================================
   SET TIMELINE STEP
===================================================== */

function setStep(
    item,
    type
) {

    if (!item) {

        return;
    }


    item.classList.remove(
        "completed",
        "active",
        "upcoming"
    );


    item.classList.add(
        type
    );
}


/* =====================================================
   CERTIFICATE SYSTEM
===================================================== */


/* =====================================================
   CERTIFICATE ELEMENTS
===================================================== */

const certificateLink =
    document.getElementById(
        "certificateLink"
    );


const certificateQuickLink =
    document.getElementById(
        "certificateQuickLink"
    );


const certificatePage =
    "../certificate/cerificate.html";


/* =====================================================
   UPDATE CERTIFICATE
===================================================== */

function updateCertificate(
    application
) {

    console.log(
        "Certificate data:",
        application.certificateAvailableDate
    );


    /*
     * Admin 2 approval compulsory
     */

    if (
        application.admin2Status !==
        "APPROVED"
    ) {

        disableCertificate();

        return;
    }


    /*
     * Backend se date nahi aayi
     */

    if (
        !application.certificateAvailableDate
    ) {

        disableCertificate();

        return;
    }


    const availableDate =
        new Date(
            application.certificateAvailableDate
        );


    /*
     * Invalid date
     */

    if (
        isNaN(
            availableDate.getTime()
        )
    ) {

        console.error(
            "Invalid certificate date:",
            application.certificateAvailableDate
        );

        disableCertificate();

        return;
    }


    const now =
        new Date();


    console.log(
        "Certificate Available At:",
        availableDate
    );


    console.log(
        "Current Time:",
        now
    );


    if (
        now >= availableDate
    ) {

        enableCertificate();

    } else {

        disableCertificate();
    }
}


/* =====================================================
   CHECK CERTIFICATE AVAILABILITY
===================================================== */

function isCertificateAvailable(
    application
) {

    if (
        application.admin2Status !==
        "APPROVED"
    ) {

        return false;
    }


    if (
        !application.certificateAvailableDate
    ) {

        return false;
    }


    const availableDate =
        new Date(
            application.certificateAvailableDate
        );


    if (
        isNaN(
            availableDate.getTime()
        )
    ) {

        return false;
    }


    return (
        new Date() >=
        availableDate
    );
}


/* =====================================================
   DISABLE CERTIFICATE
===================================================== */

function disableCertificate() {

    if (certificateLink) {

        certificateLink.href =
            "#";

        certificateLink.classList.add(
            "certificate-locked"
        );

        certificateLink.title =
            "Certificate will be available after internship completion";
    }


    if (certificateQuickLink) {

        certificateQuickLink.href =
            "#";

        certificateQuickLink.classList.add(
            "certificate-locked"
        );

        certificateQuickLink.title =
            "Certificate will be available after internship completion";
    }
}


/* =====================================================
   ENABLE CERTIFICATE
===================================================== */

function enableCertificate() {

    if (certificateLink) {

        certificateLink.href =
            certificatePage;

        certificateLink.classList.remove(
            "certificate-locked"
        );

        certificateLink.title =
            "Download your internship certificate";
    }


    if (certificateQuickLink) {

        certificateQuickLink.href =
            certificatePage;

        certificateQuickLink.classList.remove(
            "certificate-locked"
        );

        certificateQuickLink.title =
            "Download your internship certificate";
    }
}


/* =====================================================
   CERTIFICATE CLICK PROTECTION
===================================================== */

function certificateClick(
    event
) {

    if (
        event.currentTarget.classList.contains(
            "certificate-locked"
        )
    ) {

        event.preventDefault();


        alert(
            "🔒 Certificate Locked\n\n" +
            "Your certificate will be available after successful completion of your internship."
        );
    }
}


/* =====================================================
   SIDEBAR CERTIFICATE CLICK
===================================================== */

if (certificateLink) {

    certificateLink.addEventListener(
        "click",
        certificateClick
    );
}


/* =====================================================
   QUICK CERTIFICATE CLICK
===================================================== */

if (certificateQuickLink) {

    certificateQuickLink.addEventListener(
        "click",
        certificateClick
    );
}


/* =====================================================
   CERTIFICATE REFRESH CHECK
===================================================== */

setInterval(
    function() {

        /*
         * Page par jo application loaded hai
         * uska certificate automatically
         * next refresh mein update hoga.
         */

        if (
            window.currentApplication
        ) {

            updateCertificate(
                window.currentApplication
            );
        }

    },
    10000
);