//Last Modified Footer
const currentYear = document.querySelector('#currentyear');

const lastModified = document.querySelector('#lastModified');

const today = new Date();

currentYear.textContent = today.getFullYear();

lastModified.textContent = document.lastModified;


//Hamburger Menu Button
const mainnav = document.querySelector('.navigation');

const hambutton = document.querySelector('#menu');

hambutton.addEventListener('click', () => {
    mainnav.classList.toggle('show');
    hambutton.classList.toggle('show');
});


//Tracker Pomodoro

document.addEventListener('DOMContentLoaded', () => {

    //Update Sliders input real time
    const sliders = [
        { input: document.getElementById("study-interval"), display: document.getElementById("study-value") },
        { input: document.getElementById("short-break"), display: document.getElementById("short-value") },
        { input: document.getElementById("long-break"), display: document.getElementById("long-value") },
    ];

    sliders.forEach(({ input, display }) => {
        display.textContent = `${input.value}m`;

        input.addEventListener("input", () => {
            display.textContent = `${input.value}m`;
        });
    });

    //LocalStorage

    const form = document.getElementById("pomodoro-form");
    const activeSession = document.getElementById("active-session");

    if (!form || !activeSession) return;

    let sessionsQueue = JSON.parse(localStorage.getItem("pomodoroSessionsQueue")) || [];

    function renderSessionsList() {
        const itemsHTML = sessionsQueue
            .map((session, index) => `
                <li class="session-item">
                    <strong>#${index + 1} - ${session.task}</strong>
                    <span>${session.cycles} cycles (${session.studyMinutes}m study / ${session.shortBreakMinutes}m short / ${session.longBreakMinutes}m long)</span>
                </li>
            `)
            .join("");

        const latest = sessionsQueue[sessionsQueue.length - 1];

        activeSession.innerHTML = `
            <h2>Session Ready!</h2>
            ${latest ? `
                <p><strong>Current Task:</strong> ${latest.task}</p>
                <p><strong>Goal:</strong> ${latest.cycles} cycles (${latest.studyMinutes}m study / ${latest.shortBreakMinutes}m break / ${latest.longBreakMinutes}m long break)</p>
            ` : ""}

            <div class="sessions-queue">
                <h3>Planned Sessions (${sessionsQueue.length})</h3>
                <ul id="sessions-list">${itemsHTML}</ul>
            </div>

            <div class="session-actions">
                <button type="button" id="reset-btn" class="start-btn">Plan Another Session</button>
                <button type="button" id="clear-queue-btn" class="secondary-btn">Clear List</button>
            </div>
        `;
    }

    activeSession.addEventListener("click", (event) => {
        if (event.target.closest("#reset-btn")) {
            form.reset();
            document.getElementById("study-interval").value = 25;
            document.getElementById("short-break").value = 5;
            document.getElementById("long-break").value = 15;
            document.getElementById("study-value").textContent = "25m";
            document.getElementById("short-value").textContent = "5m";
            document.getElementById("long-value").textContent = "15m";

            activeSession.classList.add("hidden");
            form.classList.remove("hidden");
            document.getElementById("task-desc").focus();
        }

        if (event.target.closest("#clear-queue-btn")) {
            sessionsQueue = [];
            localStorage.removeItem("pomodoroSessionsQueue");
            localStorage.removeItem("currentPomodoroSession");
            activeSession.innerHTML = "";
            activeSession.classList.add("hidden");
            form.reset();
            document.getElementById("study-interval").value = 25;
            document.getElementById("short-break").value = 5;
            document.getElementById("long-break").value = 15;
            document.getElementById("study-value").textContent = "25m";
            document.getElementById("short-value").textContent = "5m";
            document.getElementById("long-value").textContent = "15m";
            form.classList.remove("hidden");
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const sessionData = {
            id: Date.now(),
            task: document.getElementById("task-desc").value.trim(),
            cycles: Number(document.getElementById("cycles-goal").value),
            studyMinutes: Number(document.getElementById("study-interval").value),
            shortBreakMinutes: Number(document.getElementById("short-break").value),
            longBreakMinutes: Number(document.getElementById("long-break").value),
        };

        sessionsQueue.push(sessionData);
        localStorage.setItem("currentPomodoroSession", JSON.stringify(sessionData));
        localStorage.setItem("pomodoroSessionsQueue", JSON.stringify(sessionsQueue));

        form.classList.add("hidden");
        activeSession.classList.remove("hidden");
        renderSessionsList();
    });
});