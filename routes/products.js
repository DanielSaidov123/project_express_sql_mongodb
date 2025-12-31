import express from "express";
import { CreateProdect, getAllProdect, getAllProdectById } from "../controllers/products.js";

const router = express.Router();

router.route("/").get(getAllProdect).post(CreateProdect)
router.route("/:id").get(getAllProdectById)
export default router;

