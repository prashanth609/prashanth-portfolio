(() => {
  const $ = (sel, root = document) => root.querySelector(sel);

  // Year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav
  const navToggle = $("#navToggle");
  const navMenu = $("#navMenu");
  const navLinks = document.querySelectorAll(".nav__link");

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((a) => a.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target) return;
      const clickedInside = navMenu.contains(target) || navToggle.contains(target);
      if (!clickedInside) closeMenu();
    });
  }


  // Skill chip icons
  const chipItems = document.querySelectorAll(".chips li");
  const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;
  const lucide = (name) => `https://unpkg.com/lucide-static@latest/icons/${name}.svg`;

  const ICONS = new Map([
    // Backend
    ["java (8/14+)", devicon("java/java-original.svg")],
    ["java", devicon("java/java-original.svg")],
    ["spring", devicon("spring/spring-original.svg")],
    ["spring boot", devicon("spring/spring-original.svg")],
    ["jpa / hibernate", devicon("hibernate/hibernate-original.svg")],
    ["microservices", lucide("layers.svg")],
    ["rest apis", lucide("link.svg")],
    ["vert.x", lucide("zap.svg")],
    ["spring security", lucide("shield.svg")],

    // Data & Messaging
    ["mysql", devicon("mysql/mysql-original.svg")],
    ["postgresql", devicon("postgresql/postgresql-original.svg")],
    ["couchbase", devicon("couchbase/couchbase-original.svg")],
    ["sql", devicon("mysql/mysql-original.svg")],
    ["apache kafka", devicon("apachekafka/apachekafka-original.svg")],

    // Build/Deploy/Observe
    ["maven", devicon("maven/maven-original.svg")],
    ["gradle", devicon("gradle/gradle-original.svg")],
    ["docker", devicon("docker/docker-original.svg")],
    ["kubernetes", devicon("kubernetes/kubernetes-plain.svg")],
    ["openshift", devicon("redhat/redhat-original.svg")],
    ["swagger/openapi", lucide("file-text.svg")],
    ["postman", devicon("postman/postman-original.svg")],
    ["splunk", lucide("activity.svg")],
    ["kibana", devicon("kibana/kibana-original.svg")],
    ["grafana", devicon("grafana/grafana-original.svg")],

    // Tools
    ["git", devicon("git/git-original.svg")],
    ["github", devicon("github/github-original.svg")],
    ["gitlab", devicon("gitlab/gitlab-original.svg")],
    ["svn", lucide("git-branch.svg")],
    ["jira", devicon("jira/jira-original.svg")],
    ["rally", lucide("flag.svg")],
    ["servicenow", lucide("life-buoy.svg")],
    ["confluence", lucide("book-open.svg")],

    // Frontend
    ["angular", devicon("angularjs/angularjs-original.svg")],
    ["typescript", devicon("typescript/typescript-original.svg")],
    ["javascript", devicon("javascript/javascript-original.svg")],
    ["html", devicon("html5/html5-original.svg")],
    ["css", devicon("css3/css3-original.svg")],
    ["jsf", lucide("layout-template.svg")],
    ["primefaces", lucide("layout-grid.svg")],

    // Design
    ["oop", lucide("shapes.svg")],
    ["design patterns", lucide("puzzle.svg")],
    ["data structures", lucide("network.svg")],
    ["code reviews", lucide("scan-text.svg")],
    ["system design", lucide("workflow.svg")],
  ]);

  function normalize(label) {
    return label.trim().toLowerCase().replace(/\s+/g, " ");
  }

  chipItems.forEach((li) => {
    // Avoid double-injecting if already present
    if (li.querySelector("img.chip__icon")) return;

    const label = normalize(li.textContent);
    const src = ICONS.get(label) || lucide("code-2.svg");

    const img = document.createElement("img");
    img.className = "chip__icon";
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.setAttribute("aria-hidden", "true");

    // If icon fails to load, hide it so chip still looks clean
    img.addEventListener("error", () => {
      img.style.display = "none";
    });

    li.prepend(img);
  });

  // Theme toggle
  const themeToggle = $("#themeToggle");
  const themeIcon = $("#themeIcon");
  const KEY = "pa_portfolio_theme";

  function setTheme(theme) {
    const root = document.documentElement;
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (themeIcon) themeIcon.textContent = "☀";
    } else {
      root.removeAttribute("data-theme");
      if (themeIcon) themeIcon.textContent = "☾";
    }
    localStorage.setItem(KEY, theme);
  }

  const saved = localStorage.getItem(KEY);
  if (saved === "light" || saved === "dark") setTheme(saved);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      setTheme(isLight ? "dark" : "light");
    });
  }
})();