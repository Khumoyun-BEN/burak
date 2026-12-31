import express from "express";
const router = express.Router();
import memberController from "./controllerrs/member.controllers";

router.post("/login", memberController.login);
router.post("/signup", memberController.signup);

export default router; // routerni export qildik app.ts fayliga import uchun
