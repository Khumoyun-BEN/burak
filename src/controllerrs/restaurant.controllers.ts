import {Request, Response} from "express"; // router papkasidan olyapman
import {T} from "../libs/types/common";
import MemberService  from "../models/Member.service";

const restaurantController: T = {};
// member controller objectini yaratdik endi ichida bir qator methodlarni qurishga navbat
// router papkasidan import qilib olamiz barcha mantiqlarni res respond larni

restaurantController.goHome = (req : Request, res: Response) => {
   try {
    res.send("Home Page");
   } catch (err) {
    console.log("Error, goHome", err)
   }

}

restaurantController.getLogin = (req : Request, res: Response) => {
   try {
    res.send("Login Page");
   } catch (err) {
    console.log("Error, goLogin", err)
   }

}
restaurantController.getSignup = (req : Request, res: Response) => {
   try {
    res.send("Signup page");
   } catch (err) {
    console.log("Error, goSignup", err)
   }

}

restaurantController.processLogin = (req : Request, res: Response) => {
   try {
    console.log("processLogin");
    res.send("DONE");
   } catch (err) {
    console.log("Error, processLogin:", err)
   }

}

restaurantController.processSignup = (req : Request, res: Response) => {
   try {
    console.log("processSignup");
    res.send("DONE");
   } catch (err) {
    console.log("Error, processSignup:", err)
   }

}

export default restaurantController;
