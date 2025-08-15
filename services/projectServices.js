const projects = require("../data/project");  

function getNextId() {
  const maxId = projects.reduce((max, p) => Math.max(max, p.id), 0);
  return maxId + 1;
}

function getAllProjects() {
  return projects;
}

function getProjectById(id) {
  return projects.find(p => p.id === id);
}

function createProject({ name, description, status }) {
  const newProject = {
    id: getNextId(),
    name,
    description,
    status
  };
  projects.push(newProject);
  return newProject;
}

function updateProject(id, { name, description, status }) {
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], name, description, status };
  return projects[idx];
}

function deleteProject(id) {
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return false;
  projects.splice(idx, 1);
  return true;
}

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};
