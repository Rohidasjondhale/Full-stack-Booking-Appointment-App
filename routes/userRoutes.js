const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

router.post("/users", controller.addUser);
router.get("/users", controller.getUsers);
router.delete("/users/:id", controller.deleteUser);

module.exports = router;
