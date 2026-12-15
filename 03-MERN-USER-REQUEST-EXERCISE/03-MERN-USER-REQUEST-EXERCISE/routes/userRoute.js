import express from "express";
import {getUsers,getUser,getUserRequests,deleteUser} from "../controller/userController.js";
import {protect,authorizeRoles} from "../middleware/authMiddleware.js";
const r=express.Router();r.use(protect,authorizeRoles("ADMIN"));
r.get("/",getUsers);r.get("/:id/requests",getUserRequests);r.get("/:id",getUser);r.delete("/:id",deleteUser);export default r;
