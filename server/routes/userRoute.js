const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../Middleware/authMiddleware");

const route = express.Router();

route.post("/register", userController.register);
route.post("/login", userController.login);
route.get("/users", authMiddleware, userController.getAllUsers);
route.get("/users/me", authMiddleware, userController.getProfile);
route.get("/users/:id", userController.getProfile);
route.put("/users/:id", authMiddleware, userController.updateUser);
route.delete("/users/:id", authMiddleware, userController.deleteUser);

module.exports = route;
