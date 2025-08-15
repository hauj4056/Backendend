// CONTROLLERS: HANDLE REQUEST/RESPONSE, CALL SERVICES

const projectService = require("../services/projectServices");

// GET /api/projects
function getProjects(req, res) {
  // FETCH ALL PROJECTS FROM SERVICE
  const all = projectService.getAllProjects();
  res.json(all);
}

// GET /api/projects/:id
function getProject(req, res) {
  const id = Number(req.params.id);
  const project = projectService.getProjectById(id);
  if (!project) {
    return res.status(404).json({ message: "PROJECT NOT FOUND" });
  }
  res.json(project);
}

// POST /api/projects
function createProject(req, res) {
  const { name, description, status } = req.body;
  // BASIC VALIDATION
  if (!name || !description || !status || !["ongoing", "completed"].includes(status)) {
    return res.status(400).json({ message: "INVALID PROJECT DATA" });
  }
  const created = projectService.createProject({ name, description, status });
  res.status(201).json(created);
}

// PUT /api/projects/:id
function updateProject(req, res) {
  const id = Number(req.params.id);
  const { name, description, status } = req.body;
  if (!name || !description || !status || !["ongoing", "completed"].includes(status)) {
    return res.status(400).json({ message: "INVALID PROJECT DATA" });
  }
  const updated = projectService.updateProject(id, { name, description, status });
  if (!updated) return res.status(404).json({ message: "PROJECT NOT FOUND" });
  res.json(updated);
}

// DELETE /api/projects/:id
function deleteProject(req, res) {
  const id = Number(req.params.id);
  const ok = projectService.deleteProject(id);
  if (!ok) return res.status(404).json({ message: "PROJECT NOT FOUND" });
  res.status(204).end();
}

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
};
