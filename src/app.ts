import express from "express";
import path from "path";
import morgan from "morgan";
import { MORGAN_FORMAT } from "./libs/config";
import router from "./router";  // router faylidan export qilib bu yerga import qildik
import routerAdmin from "./router-admin";

/** 1-ENTRANCE **/
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan(MORGAN_FORMAT));

/** 2-SESSIONS **/

/** 3-VIEWS **/
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4-ROUTERS **/
app.use("/admin", routerAdmin) // ssr - ejs yani adminka
app.use("/", router); // kelayotgan zaproslarni routerga yuborishini korsatdik middleware dizayn pattern ishlatilgan

export default app;
