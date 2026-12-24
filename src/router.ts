import express from "express";
import memberController from './controllerrs/member.controllers';
const router = express.Router();

/*
bular yaratib keyin ochirib tashladik sababi REACT uchun ekan bular

router.get("/", memberController.goHome);

router.get("/login", memberController.getLogin);

router.get("/signup", memberController.getSignup);
*/
export default router;  // routerni export qildik app.ts fayliga import uchun