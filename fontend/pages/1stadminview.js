const API_URL =
    "https://ccl-internship-portal.onrender.com/api/applications";


/* =====================================================
   DASHBOARD URL
   1stadminview.html aur admindash.html
   same folder me hain
===================================================== */

const DASHBOARD_URL =
    "admindash.html";


/* =====================================================
   GET APPLICATION ID FROM URL
===================================================== */

const params = new URLSearchParams(
    window.location.search
);

const applicationId =
    params.get("id");


console.log(
    "Application ID:",
    applicationId
);


/* =====================================================
   ELEMENTS
===================================================== */

const approveBtn =
    document.getElementById("approveBtn");

const rejectBtn =
    document.getElementById("rejectBtn");


/* =====================================================
   PAGE LOAD
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!applicationId) {

            alert(
                "Application ID not found."
            );

            window.location.href =
                DASHBOARD_URL;

            return;
        }

        loadApplication();

    }
);


/* =====================================================
   LOAD APPLICATION
===================================================== */

async function loadApplication() {

    try {

        const response =
            await fetch(
                `${API_URL}/${encodeURIComponent(applicationId)}`
            );


        if (!response.ok) {

            throw new Error(
                "Application not found"
            );
        }


        const application =
            await response.json();


        console.log(
            "Application:",
            application
        );


        /* =================================================
           STUDENT INFORMATION
        ================================================= */

        setText(
            "fullName",
            application.fullName
        );

        setText(
            "email",
            application.email
        );

        setText(
            "mobile",
            application.mobile
        );

        setText(
            "dob",
            application.dob
        );

        setText(
            "gender",
            application.gender
        );

        setText(
            "college",
            application.college
        );

        setText(
            "branch",
            application.branch
        );

        setText(
            "semester",
            application.semester
        );


        /* =================================================
           ACADEMIC INFORMATION
        ================================================= */

        setText(
            "cgpa",
            application.cgpa
        );

        setText(
            "course",
            application.course
        );

        setText(
            "passingYear",
            application.passingYear
        );

        setText(
            "currentSemester",
            application.currentSemester
        );


        /* =================================================
           INTERNSHIP INFORMATION
        ================================================= */

        setText(
            "department",
            application.department
        );

        setText(
            "preferredMonth",
            application.preferredMonth
        );

        setText(
            "preferredLocation",
            application.preferredLocation
        );

        setText(
            "duration",
            application.duration
        );

        setText(
            "reason",
            application.reason
        );


        /* =================================================
           DOCUMENTS
        ================================================= */

        setText(
            "idCardFile",
            application.idCardFileName
        );

        setText(
            "nocFile",
            application.nocFileName
        );


        /* =================================================
           STATUS
        ================================================= */

        updateStatus(
            application.status
        );


        /* =================================================
           ADMIN 1 BUTTON STATUS
        ================================================= */

        if (
            application.admin1Status ===
            "APPROVED"
        ) {

            if (approveBtn) {

                approveBtn.disabled =
                    true;
            }


            if (rejectBtn) {

                rejectBtn.disabled =
                    true;
            }


            const actionMessage =
                document.getElementById(
                    "actionMessage"
                );


            if (actionMessage) {

                actionMessage.textContent =
                    "This application has already been approved by Admin 1.";
            }
        }


        if (
            application.admin1Status ===
            "REJECTED"
        ) {

            if (approveBtn) {

                approveBtn.disabled =
                    true;
            }


            if (rejectBtn) {

                rejectBtn.disabled =
                    true;
            }


            const actionMessage =
                document.getElementById(
                    "actionMessage"
                );


            if (actionMessage) {

                actionMessage.textContent =
                    "This application has been rejected by Admin 1.";
            }
        }

    }

    catch (error) {

        console.error(
            "Application Error:",
            error
        );


        alert(
            "Application load nahi ho pa rahi hai."
        );
    }
}


/* =====================================================
   SET TEXT
===================================================== */

function setText(
    id,
    value
) {

    const element =
        document.getElementById(id);


    if (element) {

        element.textContent =
            value || "Not Provided";
    }
}


/* =====================================================
   STATUS
===================================================== */

function updateStatus(
    status
) {

    const badge =
        document.getElementById(
            "statusBadge"
        );


    if (!badge) {

        return;
    }


    badge.className =
        "status";


    if (
        status ===
        "APPROVED"
    ) {

        badge.classList.add(
            "approved"
        );

        badge.textContent =
            "Approved";

    }

    else if (
        status ===
        "REJECTED"
    ) {

        badge.classList.add(
            "rejected"
        );

        badge.textContent =
            "Rejected";

    }

    else {

        badge.classList.add(
            "pending"
        );

        badge.textContent =
            "Pending";
    }
}


/* =====================================================
   ADMIN 1 APPROVE
===================================================== */

if (approveBtn) {

    approveBtn.addEventListener(
        "click",
        async function () {

            const confirmApprove =
                confirm(
                    "Are you sure you want to approve this application?"
                );


            if (!confirmApprove) {

                return;
            }


            approveBtn.disabled =
                true;

            rejectBtn.disabled =
                true;


            try {

                const response =
                    await fetch(
                        `${API_URL}/${encodeURIComponent(applicationId)}/admin1/approve`,
                        {
                            method: "PUT"
                        }
                    );


                if (!response.ok) {

                    throw new Error(
                        "Approval failed"
                    );
                }


                alert(
                    "Application approved by Admin 1."
                );


                /* =========================================
                   RETURN TO ADMIN DASHBOARD
                ========================================= */

                window.history.back();

            }

            catch (error) {

                console.error(
                    "Approve Error:",
                    error
                );


                alert(
                    "Application approve nahi ho paayi."
                );


                approveBtn.disabled =
                    false;

                rejectBtn.disabled =
                    false;
            }
        }
    );
}


/* =====================================================
   ADMIN 1 REJECT
===================================================== */

if (rejectBtn) {

    rejectBtn.addEventListener(
        "click",
        async function () {

            const reason =
                prompt(
                    "Enter rejection reason:"
                );


            if (
                !reason ||
                reason.trim() === ""
            ) {

                alert(
                    "Rejection reason required."
                );

                return;
            }


            const confirmReject =
                confirm(
                    "Are you sure you want to reject this application?"
                );


            if (!confirmReject) {

                return;
            }


            approveBtn.disabled =
                true;

            rejectBtn.disabled =
                true;


            try {

                const response =
                    await fetch(
                        `${API_URL}/${encodeURIComponent(applicationId)}/admin1/reject?reason=${encodeURIComponent(reason)}`,
                        {
                            method: "PUT"
                        }
                    );


                if (!response.ok) {

                    throw new Error(
                        "Rejection failed"
                    );
                }


                alert(
                    "Application rejected by Admin 1."
                );


                /* =========================================
                   RETURN TO ADMIN DASHBOARD
                ========================================= */

                window.history.back();

            }

            catch (error) {

                console.error(
                    "Reject Error:",
                    error
                );


                alert(
                    "Application reject nahi ho paayi."
                );


                approveBtn.disabled =
                    false;

                rejectBtn.disabled =
                    false;
            }
        }
    );
}