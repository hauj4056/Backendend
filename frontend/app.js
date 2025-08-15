// FRONTEND JAVASCRIPT: FETCH PROJECTS, RENDER, AND HANDLE FORM SUBMISSION

const API_BASE = "http://localhost:5000/api/projects"; // Backend API URL

// QUICK SELECTORS
const projectsList = document.getElementById("projects-list");
const form = document.getElementById("project-form");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const statusInput = document.getElementById("status");

// UTILITY: CREATE DOM ELEMENTS FOR A PROJECT CARD
function createProjectCard(project) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${escapeHtml(project.name)}</h3>
    <p>${escapeHtml(project.description)}</p>
    <div class="meta">
      <span>Status: ${escapeHtml(project.status)}</span>
      <div>
        <button class="small-btn" data-id="${project.id}" data-action="edit">Edit</button>
        <button class="small-btn" data-id="${project.id}" data-action="delete">Delete</button>
      </div>
    </div>
  `;
  return card;
}

// ESCAPE HTML TO AVOID XSS WHEN RENDERING USER DATA
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// FETCH AND RENDER PROJECTS
async function loadProjects() {
  projectsList.innerHTML = "Loading...";
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("FAILED TO FETCH PROJECTS");
    const data = await res.json();
    projectsList.innerHTML = "";
    if (data.length === 0) {
      projectsList.innerHTML = "<p>No projects yet.</p>";
      return;
    }
    data.forEach(proj => {
      const card = createProjectCard(proj);
      projectsList.appendChild(card);
    });
  } catch (err) {
    projectsList.innerHTML = `<p>Unable to load projects: ${err.message}</p>`;
  }
}

// HANDLE FORM SUBMIT TO CREATE NEW PROJECT
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    name: nameInput.value.trim(),
    description: descriptionInput.value.trim(),
    status: statusInput.value.trim()
  };

  if (!payload.name || !payload.description) {
    alert("Please provide name and description.");
    return;
  }

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "ERROR CREATING PROJECT");
    }
    form.reset();
    await loadProjects();
  } catch (err) {
    alert("Could not create project: " + err.message);
  }
});

// DELEGATED CLICK HANDLER FOR EDIT / DELETE BUTTONS
projectsList.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;

  if (action === "delete") {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (res.status === 204) {
        await loadProjects();
      } else {
        const err = await res.json();
        throw new Error(err.message || "DELETE FAILED");
      }
    } catch (err) {
      alert("Could not delete: " + err.message);
    }
  } else if (action === "edit") {
    try {
      const res = await fetch(`${API_BASE}/${id}`);
      if (!res.ok) throw new Error("PROJECT NOT FOUND");
      const proj = await res.json();

      const newName = prompt("Project name:", proj.name);
      if (newName === null) return;

      const newDesc = prompt("Description:", proj.description);
      if (newDesc === null) return;

      const newStatus = prompt("Status (ongoing/completed):", proj.status);
      if (newStatus === null) return;

      const payload = {
        name: newName.trim(),
        description: newDesc.trim(),
        status: newStatus.trim()
      };

      const updateRes = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!updateRes.ok) {
        const err = await updateRes.json();
        throw new Error(err.message || "UPDATE FAILED");
      }

      await loadProjects();
    } catch (err) {
      alert("Edit failed: " + err.message);
    }
  }
});

// INITIAL LOAD
loadProjects();
