console.log("Portfolio JavaScript is working!");
const projects = [
    {
        title: "Music Recommendation System",
        description: "A system that recommends songs based on user preferences.",
        tags: ["JavaScript"],
        link: "#"
    },

    {
        title: "Train Safety App",
        description: "A mobile application designed to improve railway safety.",
        tags: ["HTML/CSS"],
        link: "#"
    },

    {
        title: "Restaurant Rating Analysis",
        description: "A data analysis project to understand restaurant ratings.",
        tags: ["JavaScript"],
        link: "#"
    },

    {
        title: "Personal Portfolio",
        description: "A personal portfolio website using HTML and CSS.",
        tags: ["HTML/CSS"],
        link: "#"
    }
];

// Display Project Cards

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
            <p><strong>Category:</strong> ${project.tags.join(", ")}</p>
            <a href="${project.link}">View Project</a>
        </div>
    `).join("");
}
document.addEventListener("DOMContentLoaded", function () {
const menuButton = document.querySelector("#menu-toggle");
  const navLinks = document.querySelector("#nav-links");
menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    // Close menu after clicking navigation link

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });
    });

    // Filter Buttons

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            const filter = this.dataset.filter;

            renderProjects(filter);

        });
    });

    // Show all projects initially

    renderProjects();

});
