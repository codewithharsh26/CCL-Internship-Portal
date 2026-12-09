const API_URL =
    "https://ccl-internship-portal.onrender.com/api/applications";


/* =====================================================
   PAGE LOAD
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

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
            "Applications:",
            applications
        );


        updateStats(
            applications
        );


        updateApplicationsTable(
            applications
        );


        updatePendingApplications(
            applications
        );


    } catch (error) {

        console.error(
            "Error:",
            error
        );


        alert(
            "Applications load nahi ho pa rahi hain. Backend check karo."
        );
    }
}


/* =====================================================
   UPDATE DASHBOARD STATS
===================================================== */

function updateStats(
    applications
) {

    const total =
        applications.length;


    const pending =
        applications.filter(
            app =>
                app.status === "PENDING"
        ).length;


    const approved =
        applications.filter(
            app =>
                app.status === "APPROVED"
        ).length;


    const rejected =
        applications.filter(
            app =>
                app.status === "REJECTED"
        ).length;


    const statCards =
        document.querySelectorAll(
            ".stat-card h3"
        );


    if (
        statCards.length >= 4
    ) {

        statCards[0].textContent =
            total;


        statCards[1].textContent =
            pending;


        statCards[2].textContent =
            approved;


        statCards[3].textContent =
            rejected;
    }
}


/* =====================================================
   APPLICATION TABLE
===================================================== */

function updateApplicationsTable(
    applications
) {

    const tableBody =
        document.querySelector(
            ".applications-card tbody"
        );


    if (!tableBody) {

        console.error(
            "Application table not found"
        );

        return;
    }


    tableBody.innerHTML =
        "";


    if (
        applications.length === 0
    ) {

        tableBody.innerHTML = `

            <tr>

                <td
                    colspan="6"
                    style="text-align:center; padding:30px;"
                >
                    No applications found
                </td>

            </tr>

        `;

        return;
    }


    applications.forEach(
        application => {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>

                    <div class="student-info">

                        <strong>
                            ${escapeHTML(
                                application.fullName ||
                                "N/A"
                            )}
                        </strong>

                        <small>
                            ${escapeHTML(
                                application.email ||
                                ""
                            )}
                        </small>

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
                    ${getStatusBadge(
                        application.status
                    )}
                </td>


                <td>

                    <button
                        class="view-btn"
                        onclick="viewApplication('${application.id}')"
                    >
                        View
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
   PENDING APPLICATIONS
===================================================== */

function updatePendingApplications(
    applications
) {

    const pendingList =
        document.querySelector(
            ".pending-list"
        );


    if (!pendingList) {

        return;
    }


    const pendingApplications =
        applications.filter(
            app =>
                app.status === "PENDING"
        );


    pendingList.innerHTML =
        "";


    if (
        pendingApplications.length === 0
    ) {

        pendingList.innerHTML = `

            <div
                style="padding:20px; text-align:center;"
            >
                No pending applications
            </div>

        `;

        return;
    }


    pendingApplications
        .slice(0, 5)
        .forEach(
            application => {

                const item =
                    document.createElement(
                        "div"
                    );


                item.className =
                    "pending-item";


                item.innerHTML = `

                    <div class="pending-info">

                        <strong>
                            ${escapeHTML(
                                application.fullName ||
                                "N/A"
                            )}
                        </strong>

                        <span>

                            ${escapeHTML(
                                application.college ||
                                "N/A"
                            )}

                            ·

                            ${escapeHTML(
                                application.branch ||
                                "N/A"
                            )}

                        </span>

                    </div>


                    <button
                        class="review-btn"
                        onclick="viewApplication('${application.id}')"
                    >
                        Review
                    </button>

                `;


                pendingList.appendChild(
                    item
                );

            }
        );
}


/* =====================================================
   VIEW APPLICATION
===================================================== */

function viewApplication(
    id
) {

    console.log(
        "Opening Application ID:",
        id
    );


    if (!id) {

        alert(
            "Application ID missing."
        );

        return;
    }


    const applicationUrl =
        `1stadminview.html?id=${encodeURIComponent(id)}`;


    console.log(
        "Opening URL:",
        applicationUrl
    );


    window.location.href =
        applicationUrl;
}


/* =====================================================
   STATUS BADGE
===================================================== */

function getStatusBadge(
    status
) {

    if (!status) {

        return `
            <span class="status pending">
                Pending
            </span>
        `;
    }


    switch (
        status.toUpperCase()
    ) {

        case "APPROVED":

            return `
                <span class="status approved">
                    Approved
                </span>
            `;


        case "REJECTED":

            return `
                <span class="status rejected">
                    Rejected
                </span>
            `;


        case "PENDING":

            return `
                <span class="status pending">
                    Pending
                </span>
            `;


        default:

            return `
                <span class="status pending">
                    ${escapeHTML(status)}
                </span>
            `;
    }
}


/* =====================================================
   DATE FORMAT
===================================================== */

function formatDate(
    dateValue
) {

    if (!dateValue) {

        return "N/A";
    }


    try {

        const date =
            new Date(dateValue);


        return date.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );


    } catch (error) {

        return dateValue;
    }
}


/* =====================================================
   SECURITY
===================================================== */

function escapeHTML(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value;


    return div.innerHTML;
}