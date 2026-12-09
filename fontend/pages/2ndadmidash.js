/* =====================================================
   CCL SECOND ADMIN DASHBOARD
===================================================== */

const API_URL =
    "https://ccl-internship-portal.onrender.com/api/applications";


/* =====================================================
   PAGE LOAD
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadApplications();

    }
);


/* =====================================================
   LOAD APPLICATIONS
===================================================== */

async function loadApplications() {

    try {

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "Failed to load applications"
            );

        }


        const applications =
            await response.json();


        console.log(
            "All Applications:",
            applications
        );


        /*
         * ADMIN 2 KO SIRF ADMIN 1
         * SE APPROVED APPLICATIONS
         * DIKHANI HAIN
         */

        const gmApprovedApplications =
            applications.filter(
                function (application) {

                    return (
                        application.admin1Status ===
                        "APPROVED"
                    );

                }
            );


        console.log(
            "GM Approved Applications:",
            gmApprovedApplications
        );


        updateStats(
            gmApprovedApplications
        );


        updateApplicationsTable(
            gmApprovedApplications
        );


        updateAllocationList(
            gmApprovedApplications
        );


    } catch (error) {

        console.error(
            "Error:",
            error
        );


        document.getElementById(
            "applicationTable"
        ).innerHTML = `

            <tr>

                <td
                    colspan="6"
                    style="
                        text-align:center;
                        padding:30px;
                    "
                >

                    Applications load nahi ho pa rahi hain.

                </td>

            </tr>

        `;

    }

}


/* =====================================================
   UPDATE STATISTICS
===================================================== */

function updateStats(
    applications
) {

    const total =
        applications.length;


    const pending =
        applications.filter(
            function (application) {

                return (
                    !application.admin2Status ||
                    application.admin2Status ===
                    "PENDING"
                );

            }
        ).length;


    const approved =
        applications.filter(
            function (application) {

                return (
                    application.admin2Status ===
                    "APPROVED"
                );

            }
        ).length;


    const rejected =
        applications.filter(
            function (application) {

                return (
                    application.admin2Status ===
                    "REJECTED"
                );

            }
        ).length;


    document.getElementById(
        "totalApplications"
    ).textContent =
        total;


    document.getElementById(
        "pendingApplications"
    ).textContent =
        pending;


    document.getElementById(
        "approvedApplications"
    ).textContent =
        approved;


    document.getElementById(
        "rejectedApplications"
    ).textContent =
        rejected;


    document.getElementById(
        "menuCount"
    ).textContent =
        pending;

}


/* =====================================================
   APPLICATION TABLE
===================================================== */

function updateApplicationsTable(
    applications
) {

    const tableBody =
        document.getElementById(
            "applicationTable"
        );


    tableBody.innerHTML = "";


    if (
        applications.length === 0
    ) {

        tableBody.innerHTML = `

            <tr>

                <td
                    colspan="6"
                    style="
                        text-align:center;
                        padding:30px;
                    "
                >

                    No GM approved applications found.

                </td>

            </tr>

        `;

        return;

    }


    applications.forEach(
        function (application) {


            const name =
                application.fullName ||
                "N/A";


            const initial =
                name
                    .charAt(0)
                    .toUpperCase();


            let statusHTML;


            if (
                application.admin2Status ===
                "APPROVED"
            ) {

                statusHTML = `

                    <span class="status approved-status">

                        Approved

                    </span>

                `;

            }

            else if (
                application.admin2Status ===
                "REJECTED"
            ) {

                statusHTML = `

                    <span class="status rejected-status">

                        Rejected

                    </span>

                `;

            }

            else {

                statusHTML = `

                    <span class="status pending-status">

                        Pending

                    </span>

                `;

            }


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>

                    <div class="student-info">

                        <div class="student-avatar-small">

                            ${initial}

                        </div>


                        <div>

                            <strong>

                                ${escapeHTML(
                                    name
                                )}

                            </strong>


                            <small>

                                ${escapeHTML(
                                    application.email ||
                                    ""
                                )}

                            </small>

                        </div>

                    </div>

                </td>


                <td>

                    ${escapeHTML(
                        application.college ||
                        "N/A"
                    )}

                </td>


                <td>

                    ${escapeHTML(
                        application.branch ||
                        "N/A"
                    )}

                </td>


                <td>

                    ${formatDate(
                        application.appliedAt
                    )}

                </td>


                <td>

                    ${statusHTML}

                </td>


                <td>

                    <button
                        class="view-btn"
                        onclick="scrollToAllocation(
                            '${application.id}'
                        )"
                    >

                        Allocate

                    </button>

                </td>

            `;


            tableBody.appendChild(
                row
            );

        }
    );

}


/* =====================================================
   ALLOCATION LIST
===================================================== */

function updateAllocationList(
    applications
) {

    const allocationList =
        document.getElementById(
            "allocationList"
        );


    const pendingApplications =
        applications.filter(
            function (application) {

                return (
                    !application.admin2Status ||
                    application.admin2Status ===
                    "PENDING"
                );

            }
        );


    document.getElementById(
        "pendingCount"
    ).textContent =
        pendingApplications.length +
        " Pending";


    allocationList.innerHTML = "";


    if (
        pendingApplications.length === 0
    ) {

        allocationList.innerHTML = `

            <div class="empty-message">

                No pending internship allocations.

            </div>

        `;

        return;

    }


    pendingApplications.forEach(
        function (application) {

            const name =
                application.fullName ||
                "N/A";


            const initial =
                name
                    .charAt(0)
                    .toUpperCase();


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "allocation-item";


            item.id =
                "allocation-" +
                application.id;


            item.innerHTML = `

                <!-- STUDENT -->

                <div class="allocation-student">

                    <div class="student-avatar-small">

                        ${initial}

                    </div>


                    <div>

                        <h3>

                            ${escapeHTML(
                                name
                            )}

                        </h3>


                        <p>

                            ${escapeHTML(
                                application.college ||
                                "N/A"
                            )}

                            ·

                            ${escapeHTML(
                                application.branch ||
                                "N/A"
                            )}

                        </p>

                    </div>

                </div>


                <!-- ALLOCATION FORM -->

                <div class="allocation-form">


                    <!-- MENTOR -->

                    <div class="form-group">

                        <label>

                            MENTOR

                        </label>


                        <select
                            id="mentor-${application.id}"
                        >

                            <option value="">

                                Select Mentor

                            </option>


                            <option value="Mentor 1">

                                Mentor 1

                            </option>


                            <option value="Mentor 2">

                                Mentor 2

                            </option>


                            <option value="Mentor 3">

                                Mentor 3

                            </option>


                            <option value="Mentor 4">

                                Mentor 4

                            </option>

                        </select>

                    </div>



                    <!-- LOCATION -->

                    <div class="form-group">

                        <label>

                            INTERNSHIP LOCATION

                        </label>


                        <select
                            id="location-${application.id}"
                        >

                            <option value="">

                                Select Location

                            </option>


                            <option value="Ranchi">

                                Ranchi

                            </option>


                            <option value="Bokaro">

                                Bokaro

                            </option>


                            <option value="Dhanbad">

                                Dhanbad

                            </option>


                            <option value="Hazaribagh">

                                Hazaribagh

                            </option>


                            <option value="Ramgarh">

                                Ramgarh

                            </option>

                        </select>

                    </div>



                    <!-- START MONTH -->

                    <div class="form-group">

                        <label>

                            START MONTH

                        </label>


                        <select
                            id="month-${application.id}"
                        >

                            <option value="">

                                Select Month

                            </option>


                            <option value="January 2027">

                                January 2027

                            </option>


                            <option value="February 2027">

                                February 2027

                            </option>


                            <option value="March 2027">

                                March 2027

                            </option>


                            <option value="April 2027">

                                April 2027

                            </option>


                            <option value="May 2027">

                                May 2027

                            </option>


                            <option value="June 2027">

                                June 2027

                            </option>

                        </select>

                    </div>



                    <!-- DURATION -->

                    <div class="form-group">

                        <label>

                            DURATION

                        </label>


                        <select
                            id="duration-${application.id}"
                        >

                            <option value="">

                                Select Duration

                            </option>


                            <option value="30 Days">

                                30 Days

                            </option>


                            <option value="45 Days">

                                45 Days

                            </option>


                            <option value="60 Days">

                                60 Days

                            </option>


                            <option value="90 Days">

                                90 Days

                            </option>

                        </select>

                    </div>

                </div>


                <!-- BUTTONS -->

                <div class="allocation-buttons">


                    <button
                        class="final-approve"
                        onclick="finalApprove(
                            '${application.id}'
                        )"
                    >

                        ✓ Final Approve & Allocate

                    </button>


                    <button
                        class="final-reject"
                        onclick="finalReject(
                            '${application.id}'
                        )"
                    >

                        ✕ Reject

                    </button>

                </div>

            `;


            allocationList.appendChild(
                item
            );

        }
    );

}


/* =====================================================
   SCROLL TO ALLOCATION
===================================================== */

function scrollToAllocation(
    id
) {

    const element =
        document.getElementById(
            "allocation-" +
            id
        );


    if (element) {

        element.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}


/* =====================================================
   FINAL APPROVE
===================================================== */

async function finalApprove(
    id
) {

    const mentor =
        document.getElementById(
            "mentor-" +
            id
        ).value;


    const location =
        document.getElementById(
            "location-" +
            id
        ).value;


    const month =
        document.getElementById(
            "month-" +
            id
        ).value;


    const duration =
        document.getElementById(
            "duration-" +
            id
        ).value;


    /* ================= VALIDATION ================= */


    if (!mentor) {

        alert(
            "Please select a mentor."
        );

        return;

    }


    if (!location) {

        alert(
            "Please select internship location."
        );

        return;

    }


    if (!month) {

        alert(
            "Please select internship start month."
        );

        return;

    }


    if (!duration) {

        alert(
            "Please select internship duration."
        );

        return;

    }


    const confirmApproval =
        confirm(
            "Are you sure you want to give final approval and allocate this internship?"
        );


    if (!confirmApproval) {

        return;

    }


    /* =================================================
       SEND DATA TO BACKEND
    ================================================= */

    try {

        const response =
            await fetch(
                `${API_URL}/${id}/admin2/approve`,
                {

                    method: "PUT",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        mentor:
                            mentor,

                        location:
                            location,

                        startMonth:
                            month,

                        duration:
                            duration

                    })

                }
            );


        if (!response.ok) {

            throw new Error(
                "Final approval failed"
            );

        }


        alert(
            "Final approval and internship allocation completed."
        );


        loadApplications();


    } catch (error) {

        console.error(
            "Final approval error:",
            error
        );


        alert(
            "Final approval nahi ho paayi. Backend check karo."
        );

    }

}


/* =====================================================
   FINAL REJECT
===================================================== */

async function finalReject(
    id
) {

    const reason =
        prompt(
            "Enter final rejection reason:"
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


    try {

        const response =
            await fetch(
                `${API_URL}/${id}/admin2/reject?reason=${
                    encodeURIComponent(reason)
                }`,
                {

                    method: "PUT"

                }

            );


        if (!response.ok) {

            throw new Error(
                "Final rejection failed"
            );

        }


        alert(
            "Application rejected by Final Administrator."
        );


        loadApplications();


    } catch (error) {

        console.error(
            "Final rejection error:",
            error
        );


        alert(
            "Application reject nahi ho paayi."
        );

    }

}


/* =====================================================
   FORMAT DATE
===================================================== */

function formatDate(
    dateValue
) {

    if (!dateValue) {

        return "N/A";

    }


    const date =
        new Date(
            dateValue
        );


    if (
        isNaN(
            date.getTime()
        )
    ) {

        return "N/A";

    }


    return date.toLocaleDateString(
        "en-IN",
        {

            day: "2-digit",

            month: "short",

            year: "numeric"

        }
    );

}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(
    value
) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}