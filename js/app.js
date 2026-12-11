/* ======================================================
   Capacity Connect - Main JavaScript File
   Uses plain JavaScript + localStorage for demo data
   ====================================================== */

// 1. Default Courses Data (used if nothing is saved in localStorage yet)
const defaultCourses = [
    {
        id: 1,
        title: "Introduction to Weather Forecasting",
        category: "Meteorology",
        duration: "3 Hours",
        level: "Beginner",
        description: "Learn the fundamentals of atmospheric pressure, wind patterns, and daily weather prediction."
    },
    {
        id: 2,
        title: "Doppler Weather Radar Operations",
        category: "Instrumentation",
        duration: "5 Hours",
        level: "Intermediate",
        description: "Understand how Doppler radar detects rainfall intensity, storm movement, and wind shear."
    },
    {
        id: 3,
        title: "Cyclone Early Warning & Preparedness",
        category: "Disaster Management",
        duration: "4 Hours",
        level: "Beginner",
        description: "Study cyclone tracking, alert color codes, and coordination protocols for coastal safety."
    },
    {
        id: 4,
        title: "Python Basics for Climate Data",
        category: "Data Science",
        duration: "6 Hours",
        level: "Beginner",
        description: "Analyze temperature and rainfall CSV datasets using simple Python scripts and charts."
    },
    {
        id: 5,
        title: "Automatic Weather Station (AWS) Maintenance",
        category: "Instrumentation",
        duration: "3.5 Hours",
        level: "Beginner",
        description: "Hands-on guide to calibrating rain gauges, anemometers, and temperature sensors."
    },
    {
        id: 6,
        title: "Flood Forecasting & Hydrology Basics",
        category: "Disaster Management",
        duration: "4.5 Hours",
        level: "Intermediate",
        description: "Learn how rainfall-runoff models help issue timely flood advisories."
    }
];

// 2. Quiz Questions Data
const quizQuestions = [
    {
        question: "Which instrument is used to measure atmospheric pressure?",
        options: ["Anemometer", "Barometer", "Hygrometer", "Rain Gauge"],
        answer: 1
    },
    {
        question: "What does IMD stand for in India's weather services?",
        options: [
            "Indian Marine Department",
            "India Meteorological Department",
            "International Monsoon Division",
            "Indian Monitoring Directorate"
        ],
        answer: 1
    },
    {
        question: "Which radar type is commonly used to track storms and rainfall?",
        options: ["Doppler Weather Radar", "Sonar", "Thermal Camera", "Lidar Only"],
        answer: 0
    },
    {
        question: "In the Capacity Connect workflow, what comes right after 'Assess'?",
        options: ["Enroll", "Certify", "Delete", "Reset"],
        answer: 1
    },
    {
        question: "Which weather alert color indicates 'Take Action' (highest warning level)?",
        options: ["Green", "Yellow", "Orange", "Red"],
        answer: 3
    }
];

// Helper functions to read/write localStorage
function getCourses() {
    const saved = localStorage.getItem("cc_courses");
    return saved ? JSON.parse(saved) : defaultCourses;
}

function saveCourses(courses) {
    localStorage.setItem("cc_courses", JSON.stringify(courses));
}

function getEnrolled() {
    const saved = localStorage.getItem("cc_enrolled");
    return saved ? JSON.parse(saved) : [];
}

function saveEnrolled(enrolled) {
    localStorage.setItem("cc_enrolled", JSON.stringify(enrolled));
}

function getCurrentUser() {
    const saved = localStorage.getItem("cc_user");
    return saved ? JSON.parse(saved) : null;
}

// ======================================================
// Run when page finishes loading
// ======================================================
document.addEventListener("DOMContentLoaded", function () {
    updateNavbarAuth();
    initLoginPage();
    initCoursesPage();
    initQuizPage();
    initDashboardPage();
});

// Update Navbar with logged-in user name or Login button
function updateNavbarAuth() {
    const navAuthArea = document.getElementById("navAuthArea");
    if (!navAuthArea) return;

    const user = getCurrentUser();
    if (user) {
        navAuthArea.innerHTML = `
            <span class="text-light small me-2">Hi, <strong>${user.name}</strong> (${user.role})</span>
            <button class="btn btn-outline-light btn-sm" id="logoutBtn">Logout</button>
        `;
        document.getElementById("logoutBtn").addEventListener("click", function () {
            localStorage.removeItem("cc_user");
            window.location.href = "login.html";
        });
    }
}

// ======================================================
// LOGIN & REGISTER PAGE LOGIC
// ======================================================
function initLoginPage() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    if (!loginForm) return;

    // If user is already logged in, send them straight to their dashboard
    if (getCurrentUser()) {
        window.location.replace("dashboard.html");
        return;
    }

    function completeAuth(name, email, role, message) {
        const userObj = { name: name, email: email, role: role };
        localStorage.setItem("cc_user", JSON.stringify(userObj));

        const alertBox = document.getElementById("loginAlert");
        alertBox.className = "alert alert-success";
        alertBox.textContent = message;
        alertBox.classList.remove("d-none");

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 800);
    }

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("userNameInput").value.trim();
        const email = document.getElementById("userEmailInput").value.trim();
        const role = document.getElementById("userRoleSelect").value;
        completeAuth(name, email, role, "Login successful! Opening your " + role + " dashboard...");
    });

    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("regNameInput").value.trim();
            const email = document.getElementById("regEmailInput").value.trim();
            const role = document.getElementById("regRoleSelect").value;
            completeAuth(name, email, role, "Account created! Opening your " + role + " dashboard...");
        });
    }
}

// ======================================================
// COURSES PAGE LOGIC
// ======================================================
function initCoursesPage() {
    const container = document.getElementById("coursesContainer");
    if (!container) return;

    const searchInput = document.getElementById("courseSearchInput");
    const categoryFilter = document.getElementById("courseCategoryFilter");
    const resetBtn = document.getElementById("resetFilterBtn");

    function renderCourses() {
        const courses = getCourses();
        const enrolled = getEnrolled();
        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        const filtered = courses.filter(function (course) {
            const matchesSearch = course.title.toLowerCase().includes(searchText) ||
                                  course.description.toLowerCase().includes(searchText);
            const matchesCat = (selectedCategory === "All") || (course.category === selectedCategory);
            return matchesSearch && matchesCat;
        });

        container.innerHTML = "";

        if (filtered.length === 0) {
            container.innerHTML = `<div class="col-12"><div class="alert alert-warning">No courses matched your search.</div></div>`;
            return;
        }

        filtered.forEach(function (course) {
            const isEnrolled = enrolled.some(function (item) { return item.id === course.id; });

            const col = document.createElement("div");
            col.className = "col-md-6 col-lg-4";
            col.innerHTML = `
                <div class="card h-100 border-0 shadow-sm course-card">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-info text-dark">${course.category}</span>
                            <small class="text-muted"><i class="bi bi-clock me-1"></i>${course.duration}</small>
                        </div>
                        <h5 class="card-title fw-bold">${course.title}</h5>
                        <p class="card-text text-muted small flex-grow-1">${course.description}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-primary btn-sm view-detail-btn" data-id="${course.id}">
                                Details
                            </button>
                            <button class="btn ${isEnrolled ? "btn-success" : "btn-primary"} btn-sm enroll-btn"
                                data-id="${course.id}" ${isEnrolled ? "disabled" : ""}>
                                ${isEnrolled ? '<i class="bi bi-check2"></i> Enrolled' : "Enroll Now"}
                            </button>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });

        // Attach Enroll button click handlers
        document.querySelectorAll(".enroll-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const courseId = Number(this.getAttribute("data-id"));
                enrollInCourse(courseId);
                renderCourses();
            });
        });

        // Attach View Details modal handlers
        document.querySelectorAll(".view-detail-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const courseId = Number(this.getAttribute("data-id"));
                openCourseModal(courseId);
            });
        });
    }

    searchInput.addEventListener("input", renderCourses);
    categoryFilter.addEventListener("change", renderCourses);
    resetBtn.addEventListener("click", function () {
        searchInput.value = "";
        categoryFilter.value = "All";
        renderCourses();
    });

    renderCourses();
}

function enrollInCourse(courseId) {
    const enrolled = getEnrolled();
    const alreadyExists = enrolled.some(function (c) { return c.id === courseId; });
    if (!alreadyExists) {
        enrolled.push({ id: courseId, progress: 25 });
        saveEnrolled(enrolled);
    }
}

function openCourseModal(courseId) {
    const course = getCourses().find(function (c) { return c.id === courseId; });
    if (!course) return;

    document.getElementById("modalCourseTitle").textContent = course.title;
    document.getElementById("modalCourseDesc").textContent = course.description;
    document.getElementById("modalCourseCategory").textContent = course.category;
    document.getElementById("modalCourseDuration").textContent = course.duration;
    document.getElementById("modalCourseLevel").textContent = course.level;

    const modal = new bootstrap.Modal(document.getElementById("courseDetailModal"));
    modal.show();
}

// ======================================================
// QUIZ / ASSESSMENT PAGE LOGIC
// ======================================================
function initQuizPage() {
    const quizContainer = document.getElementById("quizContainer");
    const quizForm = document.getElementById("quizForm");
    if (!quizContainer || !quizForm) return;

    function renderQuiz() {
        quizContainer.innerHTML = "";
        quizQuestions.forEach(function (q, qIndex) {
            let optionsHtml = "";
            q.options.forEach(function (opt, optIndex) {
                optionsHtml += `
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="question_${qIndex}" id="q${qIndex}_o${optIndex}" value="${optIndex}" required>
                        <label class="form-check-label" for="q${qIndex}_o${optIndex}">${opt}</label>
                    </div>
                `;
            });

            const block = document.createElement("div");
            block.className = "mb-4 pb-3 border-bottom";
            block.innerHTML = `
                <h6 class="fw-bold mb-3">${qIndex + 1}. ${q.question}</h6>
                ${optionsHtml}
            `;
            quizContainer.appendChild(block);
        });
    }

    quizForm.addEventListener("submit", function (e) {
        e.preventDefault();
        let score = 0;

        quizQuestions.forEach(function (q, qIndex) {
            const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
            if (selected && Number(selected.value) === q.answer) {
                score++;
            }
        });

        const percentage = Math.round((score / quizQuestions.length) * 100);
        const resultBox = document.getElementById("quizResultBox");
        resultBox.classList.remove("d-none");

        // Save best score in localStorage
        const prevBest = Number(localStorage.getItem("cc_best_score") || 0);
        if (percentage > prevBest) {
            localStorage.setItem("cc_best_score", percentage);
        }

        if (percentage >= 60) {
            resultBox.className = "alert alert-success mt-4";
            resultBox.innerHTML = `
                <h5 class="fw-bold">Congratulations! You Passed!</h5>
                <p class="mb-2">Your Score: <strong>${score} / ${quizQuestions.length} (${percentage}%)</strong></p>
                <button type="button" class="btn btn-primary btn-sm" id="viewCertBtn">
                    <i class="bi bi-award me-1"></i> View Certificate
                </button>
            `;

            document.getElementById("viewCertBtn").addEventListener("click", function () {
                const user = getCurrentUser();
                document.getElementById("certUserName").textContent = user ? user.name : "Trainee";
                document.getElementById("certScore").textContent = percentage + "%";
                document.getElementById("certDate").textContent = "Issued on: " + new Date().toLocaleDateString();
                const certModal = new bootstrap.Modal(document.getElementById("certificateModal"));
                certModal.show();
            });
        } else {
            resultBox.className = "alert alert-danger mt-4";
            resultBox.innerHTML = `
                <h5 class="fw-bold">Keep Practicing!</h5>
                <p class="mb-0">Your Score: <strong>${score} / ${quizQuestions.length} (${percentage}%)</strong>. You need at least 60% to earn a certificate.</p>
            `;
        }
    });

    document.getElementById("resetQuizBtn").addEventListener("click", function () {
        quizForm.reset();
        document.getElementById("quizResultBox").classList.add("d-none");
    });

    renderQuiz();
}

// ======================================================
// DASHBOARD PAGE LOGIC
// ======================================================
function initDashboardPage() {
    const enrolledList = document.getElementById("enrolledCoursesList");
    if (!enrolledList) return;

    const user = getCurrentUser();
    if (!user) return;

    document.getElementById("dashboardTitle").textContent = user.role + " Dashboard";
    document.getElementById("dashboardWelcome").textContent = `Welcome back, ${user.name}!`;
    document.getElementById("activeRoleBadge").textContent = user.role + " Account";

    // Show ONLY the dashboard section for the logged-in role
    if (user.role === "Trainee") {
        document.getElementById("traineeView").classList.remove("d-none");
    } else if (user.role === "Trainer") {
        document.getElementById("trainerView").classList.remove("d-none");
    } else if (user.role === "Admin") {
        document.getElementById("adminView").classList.remove("d-none");
    }

    // Render Trainee Stats & Enrolled Courses
    function renderTraineeView() {
        const courses = getCourses();
        const enrolled = getEnrolled();
        const bestScore = localStorage.getItem("cc_best_score");

        document.getElementById("statEnrolledCount").textContent = enrolled.length;
        document.getElementById("statBestScore").textContent = bestScore ? bestScore + "%" : "Not Attempted";

        const statusEl = document.getElementById("statSkillStatus");
        if (bestScore && Number(bestScore) >= 60) {
            statusEl.textContent = "Certified";
            statusEl.className = "fw-bold text-success mb-0";
        } else {
            statusEl.textContent = "In Progress";
            statusEl.className = "fw-bold text-warning mb-0";
        }

        if (enrolled.length === 0) {
            enrolledList.innerHTML = `
                <div class="text-center py-3 text-muted">
                    You have not enrolled in any courses yet. <a href="courses.html">Browse courses</a> to get started!
                </div>
            `;
            return;
        }

        enrolledList.innerHTML = "";
        enrolled.forEach(function (item) {
            const course = courses.find(function (c) { return c.id === item.id; });
            if (!course) return;

            const row = document.createElement("div");
            row.className = "border rounded p-3 mb-3";
            row.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <div>
                        <h6 class="fw-bold mb-0">${course.title}</h6>
                        <small class="text-muted">${course.category} • ${course.duration}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-success progress-btn" data-id="${course.id}" ${item.progress >= 100 ? "disabled" : ""}>
                        ${item.progress >= 100 ? "Completed" : "+25% Progress"}
                    </button>
                </div>
                <div class="progress" style="height: 18px;">
                    <div class="progress-bar ${item.progress >= 100 ? "bg-success" : "bg-primary"}" style="width: ${item.progress}%;">
                        ${item.progress}%
                    </div>
                </div>
            `;
            enrolledList.appendChild(row);
        });

        document.querySelectorAll(".progress-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const cid = Number(this.getAttribute("data-id"));
                const updated = getEnrolled().map(function (item) {
                    if (item.id === cid && item.progress < 100) {
                        item.progress = Math.min(100, item.progress + 25);
                    }
                    return item;
                });
                saveEnrolled(updated);
                renderTraineeView();
            });
        });
    }

    // Render Trainer Courses Table & Handle New Course Form
    function renderTrainerCourses() {
        const courses = getCourses();
        document.getElementById("adminCourseCount").textContent = courses.length;

        let html = `<div class="table-responsive"><table class="table table-sm table-hover align-middle mb-0">
            <thead class="table-light"><tr><th>Title</th><th>Category</th><th>Duration</th></tr></thead><tbody>`;
        courses.forEach(function (c) {
            html += `<tr><td>${c.title}</td><td><span class="badge bg-secondary">${c.category}</span></td><td>${c.duration}</td></tr>`;
        });
        html += `</tbody></table></div>`;
        document.getElementById("trainerCoursesTable").innerHTML = html;
    }

    const addCourseForm = document.getElementById("addCourseForm");
    if (addCourseForm) {
        addCourseForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const courses = getCourses();
            const newCourse = {
                id: Date.now(),
                title: document.getElementById("newCourseTitle").value.trim(),
                category: document.getElementById("newCourseCategory").value,
                duration: document.getElementById("newCourseDuration").value.trim(),
                level: document.getElementById("newCourseLevel").value,
                description: document.getElementById("newCourseDesc").value.trim()
            };
            courses.push(newCourse);
            saveCourses(courses);

            addCourseForm.reset();
            const msg = document.getElementById("trainerMsg");
            msg.textContent = "New course published! It is now visible on the Courses page.";
            msg.classList.remove("d-none");
            renderTrainerCourses();
        });
    }

    renderTraineeView();
    renderTrainerCourses();
    }
