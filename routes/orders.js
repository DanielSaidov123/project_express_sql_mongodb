import express from "express";
import { CreateOrders, getAllOrders} from "../controllers/orders.js";

const router = express.Router();

router.route("/").post(CreateOrders).get(getAllOrders)
 
export default router;

