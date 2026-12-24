import {Request, Response} from "express"; // router papkasidan olyapman
import {T} from "../libs/types/common";

const memberController: T = {};
// member controller objectini yaratdik endi ichida bir qator methodlarni qurishga navbat
// router papkasidan import qilib olamiz barcha mantiqlarni res respond larni

/*
REACT uchun shu sabab yaratdik darsda ammo ochirib tashladik
memberController.goHome = (req : Request, res: Response) => {
   try {
    res.send("Home Page");
   } catch (err) {
    console.log("Error, goHome", err)
   }
    
}

memberController.getLogin = (req : Request, res: Response) => {
   try {
    res.send("Login Page");
   } catch (err) {
    console.log("Error, goLogin", err)
   }
    
}
memberController.getSignup = (req : Request, res: Response) => {
   try {
    res.send("Signup page");
   } catch (err) {
    console.log("Error, goSignup", err)
   }
    
}
   */

export default memberController;
