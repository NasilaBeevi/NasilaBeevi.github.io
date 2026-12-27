// To change a project's repository link, edit it here. The key matches data-repo in index.html.
const REPOS = {
  "aws-webapp-cicd": "https://github.com/NasilaBeevi/aws-webapp-cicd",
  "aws-infrastructure-automation": "https://github.com/NasilaBeevi/aws-infrastructure-automation",
  "kubernetes-webapp-project": "https://github.com/NasilaBeevi/kubernetes-webapp-project",
  "ai-customer-support-automation": "https://github.com/NasilaBeevi/ai-customer-support-automation"
};
document.querySelectorAll("[data-repo]").forEach(a => { if (REPOS[a.dataset.repo]) a.href = REPOS[a.dataset.repo]; });

document.documentElement.classList.add("js");
const menu = document.getElementById("menu"), links = document.getElementById("links"), up = document.getElementById("up");
const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
addEventListener("scroll", () => { up.hidden = scrollY < 600; }, { passive: true });
document.getElementById("year").textContent = new Date().getFullYear();
