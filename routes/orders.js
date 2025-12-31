import express from "express";
import { CreateOrders, getAllOrders, getOrdersById} from "../controllers/orders.js";

const router = express.Router();

router.route("/").post(CreateOrders).get(getAllOrders)
router.route("/:id").get(getOrdersById)


 
export default router;

