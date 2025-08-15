// ROUTES: MAP URLS TO CONTROLLER HANDLERS

const express = require("express");
const router = express.Router();
const controller = require("../controllers/projectController");

router.get("/", controller.getProjects);         // GET ALL
router.get("/:id", controller.getProject);      // GET BY ID
router.post("/", controller.createProject);     // CREATE
router.put("/:id", controller.updateProject);   // UPDATE
router.delete("/:id", controller.deleteProject);// DELETE

module.exports = router;
