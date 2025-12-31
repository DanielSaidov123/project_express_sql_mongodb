import express from "express";
import { CreateOrders
    
 } from "../controllers/orders.js";

const router = express.Router();

router.route("/").post(CreateOrders)
 
export default router;

