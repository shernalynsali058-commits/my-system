/* =========================
   LOGIN
========================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value.trim();

        const message =
            document.getElementById("loginMessage");


        if (username === "admin" && password === "1234") {

            localStorage.setItem(
                "elective3LoggedIn",
                "true"
            );

            window.location.href =
                "dashboard.html";

        } else {

            message.textContent =
                "Invalid username or password.";

            message.style.color = "#C62828";

        }

    });

}


/* =========================
   LOGIN CHECK
========================= */

if (
    window.location.pathname.includes("dashboard.html")
) {

    if (
        localStorage.getItem(
            "elective3LoggedIn"
        ) !== "true"
    ) {

        window.location.href =
            "index.html";

    }

}


/* =========================
   DATA
========================= */

let students =
    JSON.parse(
        localStorage.getItem(
            "elective3Students"
        )
    ) || [];


let attendance =
    JSON.parse(
        localStorage.getItem(
            "elective3Attendance"
        )
    ) || [];


/* =========================
   SAVE
========================= */

function saveData() {

    localStorage.setItem(
        "elective3Students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "elective3Attendance",
        JSON.stringify(attendance)
    );

}


/* =========================
   MOBILE SIDEBAR
========================= */

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggle = document.querySelector(".menu-toggle");
    if (!sidebar || !backdrop) return;

    const isOpen = sidebar.classList.toggle("sidebar-open");
    backdrop.classList.toggle("backdrop-visible", isOpen);
    document.body.classList.toggle("sidebar-visible", isOpen);
    if (toggle) toggle.setAttribute("aria-expanded", String(isOpen));
}

function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggle = document.querySelector(".menu-toggle");
    if (sidebar) sidebar.classList.remove("sidebar-open");
    if (backdrop) backdrop.classList.remove("backdrop-visible");
    document.body.classList.remove("sidebar-visible");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
}

/* =========================
   NAVIGATION
========================= */

function showSection(sectionId, button) {

    document
        .querySelectorAll(".page-section")
        .forEach(function(section) {

            section.classList.remove(
                "active-section"
            );

        });


    const section =
        document.getElementById(sectionId);

    if (section) {

        section.classList.add(
            "active-section"
        );

    }


    document
        .querySelectorAll(".nav-btn")
        .forEach(function(btn) {

            btn.classList.remove("active");

        });


    if (button) {

        button.classList.add("active");

    }


    updateTitle(sectionId);
    if (window.matchMedia("(max-width: 760px)").matches) closeSidebar();

}


function showSectionById(sectionId) {

    const buttons =
        document.querySelectorAll(".nav-btn");


    let targetButton = null;


    buttons.forEach(function(button) {

        button.classList.remove("active");

        if (
            button
                .getAttribute("onclick")
                ?.includes(sectionId)
        ) {

            targetButton = button;

        }

    });


    showSection(
        sectionId,
        targetButton
    );

}


/* =========================
   TITLE
========================= */

function updateTitle(sectionId) {

    const title =
        document.getElementById("pageTitle");

    const subtitle =
        document.getElementById("pageSubtitle");


    if (!title) return;


    if (sectionId === "dashboard") {

        title.textContent = "Dashboard";

        subtitle.textContent =
            "Elective 3 Attendance Management System";

    }

    else if (sectionId === "students") {

        title.textContent =
            "Student Information";

        subtitle.textContent =
            "Manage Elective 3 student information.";

    }

    else if (sectionId === "attendance") {

        title.textContent =
            "Attendance Management";

        subtitle.textContent =
            "Record and manage student attendance.";

    }

    else if (sectionId === "summary") {

        title.textContent =
            "Attendance Summary";

        subtitle.textContent =
            "View attendance statistics and records.";

    }

    else if (sectionId === "about") {

        title.textContent =
            "About";

        subtitle.textContent =
            "About the Elective 3 attendance system.";

    }

}


/* =========================
   ADD STUDENT
========================= */

const studentForm =
    document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            const id =
                document
                .getElementById("studentId")
                .value
                .trim();


            const name =
                document
                .getElementById("studentName")
                .value
                .trim();


            const course =
                document
                .getElementById("studentCourse")
                .value
                .trim();


            const year =
                document
                .getElementById("studentYear")
                .value;


            if (
                students.some(
                    student => student.id === id
                )
            ) {

                alert(
                    "Student ID already exists."
                );

                return;

            }


            students.push({

                id: id,
                name: name,
                course: course,
                year: year

            });


            saveData();

            displayStudents();

            updateStudentDropdown();

            updateDashboard();

            studentForm.reset();


            alert(
                "Student added successfully!"
            );

        }
    );

}


/* =========================
   DISPLAY STUDENTS
========================= */

function displayStudents(list = students) {

    const table =
        document.getElementById(
            "studentTable"
        );

    if (!table) return;


    table.innerHTML = "";


    if (list.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5"
                    style="text-align:center;">
                    No students found.
                </td>
            </tr>
        `;

        return;

    }


    list.forEach(function(student) {

        const index =
            students.indexOf(student);


        table.innerHTML += `

            <tr>

                <td>
                    ${escapeHTML(student.id)}
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(student.course)}
                </td>

                <td>
                    ${escapeHTML(student.year)}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteStudent(${index})"
                    >
                        Delete
                    </button>

                </td>

            </tr>

        `;

    });

}


/* =========================
   DELETE STUDENT
========================= */

function deleteStudent(index) {

    if (
        !confirm(
            "Delete this student?"
        )
    ) return;


    const studentId =
        students[index].id;


    students.splice(index, 1);


    attendance =
        attendance.filter(function(record) {

            return record.studentId !== studentId;

        });


    saveData();

    displayStudents();

    displayAttendance();

    updateStudentDropdown();

    updateDashboard();

}


/* =========================
   SEARCH STUDENTS
========================= */

function searchStudents() {

    const value =
        document
        .getElementById("studentSearch")
        .value
        .toLowerCase();


    const filtered =
        students.filter(function(student) {

            return (

                student.id
                .toLowerCase()
                .includes(value)

                ||

                student.name
                .toLowerCase()
                .includes(value)

                ||

                student.course
                .toLowerCase()
                .includes(value)

            );

        });


    displayStudents(filtered);

}


/* =========================
   STUDENT DROPDOWN
========================= */

function updateStudentDropdown() {

    const dropdown =
        document.getElementById(
            "attendanceStudent"
        );

    if (!dropdown) return;


    dropdown.innerHTML = `
        <option value="">
            Select Student
        </option>
    `;


    students.forEach(function(student) {

        dropdown.innerHTML += `

            <option value="${escapeHTML(student.id)}">

                ${escapeHTML(student.id)}
                -
                ${escapeHTML(student.name)}

            </option>

        `;

    });

}


/* =========================
   ADD ATTENDANCE
========================= */

const attendanceForm =
    document.getElementById(
        "attendanceForm"
    );


if (attendanceForm) {

    attendanceForm.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();


            const studentId =
                document
                .getElementById(
                    "attendanceStudent"
                )
                .value;


            const date =
                document
                .getElementById(
                    "attendanceDate"
                )
                .value;


            const status =
                document
                .getElementById(
                    "attendanceStatus"
                )
                .value;


            if (!studentId) {

                alert(
                    "Please select a student."
                );

                return;

            }


            const student =
                students.find(
                    student =>
                        student.id === studentId
                );


            attendance.push({

                studentId: student.id,

                studentName: student.name,

                date: date,

                status: status

            });


            saveData();

            displayAttendance();

            updateDashboard();

            updateSummary();

            attendanceForm.reset();

            setToday();


            alert(
                "Attendance saved successfully!"
            );

        }
    );

}


/* =========================
   DISPLAY ATTENDANCE
========================= */

function displayAttendance(
    list = attendance
) {

    const table =
        document.getElementById(
            "attendanceTable"
        );

    if (!table) return;


    table.innerHTML = "";


    if (list.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5"
                    style="text-align:center;">
                    No attendance records found.
                </td>
            </tr>
        `;

        return;

    }


    list.forEach(function(record) {

        const index =
            attendance.indexOf(record);


        let statusClass =
            record.status.toLowerCase();


        table.innerHTML += `

            <tr>

                <td>
                    ${escapeHTML(record.studentId)}
                </td>

                <td>
                    ${escapeHTML(record.studentName)}
                </td>

                <td>
                    ${escapeHTML(record.date)}
                </td>

                <td>

                    <span class="status ${statusClass}">
                        ${escapeHTML(record.status)}
                    </span>

                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteAttendance(${index})"
                    >
                        Delete
                    </button>

                </td>

            </tr>

        `;

    });

}


/* =========================
   DELETE ATTENDANCE
========================= */

function deleteAttendance(index) {

    if (
        !confirm(
            "Delete this attendance record?"
        )
    ) return;


    attendance.splice(index, 1);

    saveData();

    displayAttendance();

    updateDashboard();

    updateSummary();

}


/* =========================
   SEARCH ATTENDANCE
========================= */

function searchAttendance() {

    const value =
        document
        .getElementById(
            "attendanceSearch"
        )
        .value
        .toLowerCase();


    const filtered =
        attendance.filter(function(record) {

            return (

                record.studentId
                .toLowerCase()
                .includes(value)

                ||

                record.studentName
                .toLowerCase()
                .includes(value)

                ||

                record.status
                .toLowerCase()
                .includes(value)

                ||

                record.date
                .includes(value)

            );

        });


    displayAttendance(filtered);

}


/* =========================
   DASHBOARD
========================= */

function updateDashboard() {

    const totalStudents =
        document.getElementById(
            "totalStudents"
        );

    const totalPresent =
        document.getElementById(
            "totalPresent"
        );

    const totalAbsent =
        document.getElementById(
            "totalAbsent"
        );

    const totalLate =
        document.getElementById(
            "totalLate"
        );


    const present =
        attendance.filter(
            record =>
                record.status === "Present"
        ).length;


    const absent =
        attendance.filter(
            record =>
                record.status === "Absent"
        ).length;


    const late =
        attendance.filter(
            record =>
                record.status === "Late"
        ).length;


    if (totalStudents)
        totalStudents.textContent =
            students.length;


    if (totalPresent)
        totalPresent.textContent =
            present;


    if (totalAbsent)
        totalAbsent.textContent =
            absent;


    if (totalLate)
        totalLate.textContent =
            late;

}


/* =========================
   SUMMARY
========================= */

function updateSummary() {

    const present =
        attendance.filter(
            r => r.status === "Present"
        ).length;


    const absent =
        attendance.filter(
            r => r.status === "Absent"
        ).length;


    const late =
        attendance.filter(
            r => r.status === "Late"
        ).length;


    const total =
        attendance.length;


    document.getElementById(
        "summaryPresent"
    ).textContent = present;


    document.getElementById(
        "summaryAbsent"
    ).textContent = absent;


    document.getElementById(
        "summaryLate"
    ).textContent = late;


    document.getElementById(
        "summaryTotal"
    ).textContent = total;


    const table =
        document.getElementById(
            "summaryTable"
        );


    if (!table) return;


    table.innerHTML = "";


    students.forEach(function(student) {

        const records =
            attendance.filter(
                r =>
                    r.studentId === student.id
            );


        const presentCount =
            records.filter(
                r => r.status === "Present"
            ).length;


        const absentCount =
            records.filter(
                r => r.status === "Absent"
            ).length;


        const lateCount =
            records.filter(
                r => r.status === "Late"
            ).length;


        table.innerHTML += `

            <tr>

                <td>${escapeHTML(student.id)}</td>

                <td>${escapeHTML(student.name)}</td>

                <td>${presentCount}</td>

                <td>${absentCount}</td>

                <td>${lateCount}</td>

                <td>${records.length}</td>

            </tr>

        `;

    });

}


/* =========================
   TODAY
========================= */

function setToday() {

    const date =
        document.getElementById(
            "attendanceDate"
        );


    if (date) {

        const today =
            new Date()
            .toISOString()
            .split("T")[0];


        date.value = today;

    }

}


/* =========================
   PRINT
========================= */

function printSection(sectionName) {
    document.body.classList.remove("print-students", "print-attendance", "print-summary");
    document.body.classList.add("print-" + sectionName);
    window.print();
}

function printStudents() {
    printSection("students");
}

function printAttendance() {
    printSection("attendance");
}

function printSummary() {
    printSection("summary");
}

window.addEventListener("afterprint", function () {
    document.body.classList.remove("print-students", "print-attendance", "print-summary");
});


/* =========================
   LOGOUT
========================= */

function logout() {

    if (
        confirm(
            "Are you sure you want to logout?"
        )
    ) {

        localStorage.removeItem(
            "elective3LoggedIn"
        );

        window.location.href =
            "index.html";

    }

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHTML(value) {

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


/* =========================
   INITIALIZE
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayStudents();

        displayAttendance();

        updateStudentDropdown();

        updateDashboard();

        updateSummary();

        setToday();

    }
);