const tags = document.querySelectorAll(".tag");
const projects = document.querySelectorAll(".project");
const emptyState = document.querySelector("#empty-state");
const projectsHeading = document.querySelector("#projects-heading");
const profileView = document.querySelector("#profile-view");

tags.forEach((tag) => {
  tag.addEventListener("click", () => {
    const category = tag.dataset.category;
    projectsHeading.textContent = category === "about" ? "About Me" : tag.textContent.trim();
    profileView.hidden = category !== "about";
    let visibleProjects = 0;

    projects.forEach((project) => {
      const isVisible = project.dataset.category === category;
      project.hidden = !isVisible;
      visibleProjects += Number(isVisible);
    });

    tags.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === tag));
    });

    emptyState.hidden = visibleProjects > 0 || category === "about";
  });
});
