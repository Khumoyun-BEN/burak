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

export default restaurantController;
