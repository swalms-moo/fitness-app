let activeFilter = "all";

function difficultyBadge(level) {
  const map = {
    beginner:     { label: "Beginner",     cls: "badge-beginner" },
    intermediate: { label: "Intermediate", cls: "badge-intermediate" },
    advanced:     { label: "Advanced",     cls: "badge-advanced" },
  };
  const d = map[level] || map.beginner;
  return `<span class="badge ${d.cls}">${d.label}</span>`;
}

function areaTag(areaId) {
  const area = AREAS.find(a => a.id === areaId);
  if (!area) return "";
  return `<span class="area-tag">${area.icon} ${area.label}</span>`;
}

function spotsLabel(spots) {
  if (spots === 0) return `<span class="spots spots-full">Full</span>`;
  if (spots <= 3)  return `<span class="spots spots-low">${spots} spot${spots > 1 ? "s" : ""} left</span>`;
  return `<span class="spots spots-open">${spots} spots open</span>`;
}

function renderCard(cls) {
  return `
    <article class="class-card" style="--accent:${cls.color}">
      <div class="card-accent"></div>
      <div class="card-body">
        <div class="card-header">
          <h3 class="class-name">${cls.name}</h3>
          ${difficultyBadge(cls.difficulty)}
        </div>
        <p class="instructor">with ${cls.instructor}</p>
        <p class="description">${cls.description}</p>
        <div class="area-tags">
          ${cls.areas.map(areaTag).join("")}
        </div>
        <div class="card-meta">
          <div class="meta-row">
            <span class="meta-icon">🕐</span>
            <span>${cls.duration} min</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">📅</span>
            <span>${cls.schedule}</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">👥</span>
            ${spotsLabel(cls.spots)}
          </div>
        </div>
        <button class="enroll-btn" ${cls.spots === 0 ? "disabled" : ""}>
          ${cls.spots === 0 ? "Join Waitlist" : "Enroll Now"}
        </button>
      </div>
    </article>
  `;
}

function getFiltered() {
  if (activeFilter === "all") return CLASSES;
  return CLASSES.filter(c => c.areas.includes(activeFilter));
}

function render() {
  const filtered = getFiltered();
  const grid = document.getElementById("classGrid");
  const count = document.getElementById("resultsCount");

  count.textContent = `${filtered.length} class${filtered.length !== 1 ? "es" : ""} found`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty">No classes found for this area. Check back soon!</div>`;
    return;
  }

  grid.innerHTML = filtered.map(renderCard).join("");

  grid.querySelectorAll(".enroll-btn:not([disabled])").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Enrolled ✓";
      btn.classList.add("enrolled");
      btn.disabled = true;
    });
  });
}

function renderFilters() {
  const container = document.getElementById("filterChips");
  container.innerHTML = AREAS.map(area => `
    <button
      class="chip ${area.id === activeFilter ? "chip-active" : ""}"
      data-area="${area.id}"
    >
      ${area.icon} ${area.label}
    </button>
  `).join("");

  container.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.area;
      renderFilters();
      render();
    });
  });
}

renderFilters();
render();
