import {Request, Response} from "express"; // router papkasidan olyapman
import {T} from "../libs/types/common";
import MemberService  from "../models/Member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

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

restaurantController.processLogin = async (req: Request, res: Response) => {
  try {
    console.log("processLogin");
    console.log("body:", req.body);
    const input: LoginInput = req.body;

    const memberService = new MemberService();
    const result = await memberService.processLogin(input);

    res.send(result);
  } catch (err) {
    console.log("Error, processLogin:", err);
    res.send(err);
  }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup");

    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;

    const memberService = new MemberService();
    const result = await memberService.processSignup(newMember);

    res.send(result);
  } catch (err) {
    console.log("Error, processSignup:", err);
    res.send(err);
  }
};

export default restaurantController;
