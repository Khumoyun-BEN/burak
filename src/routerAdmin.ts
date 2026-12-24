import express from "express";
import restaurantController from "./controllerrs/restaurant.controllers";
const routerAdmin = express.Router();

routerAdmin.get("/", restaurantController.goHome);

routerAdmin.get("/login", restaurantController.getLogin);

routerAdmin.get("/signup", restaurantController.getSignup);

export default routerAdmin;  // routerni export qildik app.ts fayliga import uchun