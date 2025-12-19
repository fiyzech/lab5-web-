console.log("LAB 5: AJAX loaded");


async function loadData() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Помилка завантаження JSON");
        }

        const data = await response.json();
        console.log("Дані JSON:", data);

        renderUserName(data.firstName, data.lastName);
        renderSkills(data.skills);

    } catch (error) {
        console.error(error);
        alert("Помилка: не вдалося завантажити data.json");
    }
}



function renderUserName(first, last) {
    document.getElementById("firstname").textContent = first;
    document.getElementById("lastname").textContent = last;
}



function renderSkills(skillsArray) {
    const container = document.getElementById("skills-container");
    container.innerHTML = "";

    const grid = document.createElement("div");
    grid.classList.add("skills-grid");

    skillsArray.forEach(skill => {
        const div = document.createElement("div");
        div.classList.add("skill");

        div.innerHTML = `
            <span class="skill-label">${skill.name}</span>
            <div class="bar-track" style="--val:${skill.value};">
                <div class="bar-fill"></div>
                <div class="bar-thumb"></div>
            </div>
        `;
        grid.appendChild(div);
    });

    container.appendChild(grid);
}

// функція копіювання data.json 


function initJobToggle() {
    const jobButtons = document.querySelectorAll(".job-date");

    jobButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const content = btn.nextElementSibling;
            const arrow = btn.querySelector(".arrow");

            content.classList.toggle("hidden");
            arrow.classList.toggle("rotate");
        });
    });
}


// =========================
// 5. Запуск після DOMContentLoaded
// =========================

document.addEventListener("DOMContentLoaded", () => {
    initJobToggle();
    loadData(); // головний запуск AJAX
});
