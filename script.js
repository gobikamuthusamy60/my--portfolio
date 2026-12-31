console.log("Portfolio JavaScript is working!");

const projects = [
    {
        title: "Personal Portfolio",
        description: "A responsive personal portfolio website.",
        tags: ["HTML/CSS"],
        link: "#"
    },
    {
        title: "Restaurant Rating Analysis",
        description: "Analyzing restaurant ratings using data visualization.",
        tags: ["JavaScript"],
        link: "#"
    },
    {
        title: "Music Recommendation System",
        description: "A project for recommending music to users.",
        tags: ["JavaScript"],
        link: "#"
    }
];

function renderProjects(filter = "All") {
    const container = document.querySelector("#project-container");

    if (!container) return;

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project => project.tags.includes(filter));

    container.innerHTML = filteredProjects.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p>${project.tags.join(", ")}</p>
            <a href="${project.link}">View Project</a>
        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", function () {
    renderProjects();
});
