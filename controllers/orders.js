import { ObjectId } from "mongodb";
import query from "../utils/sql_query.js";
export const CreateOrders = async (req, res) => {
  try {
    const { productId, quantity, customerName } = req.body;

    if (!productId || !quantity || !customerName) {
      res.status(403).join({
        err: "You did not enter one or more of these things.: productId,quantity,customerName ",
      });
    }
    console.log(productId);

    const prodectColection = await req.mongodbCone.collection("products");
    const prodect = await prodectColection.findOne({
      _id: new ObjectId(productId),
    });

    if (!prodect) {
      res.status(400).json({
        err: "id is not good try again",
      });
      return;
    }
    if (prodect.stock < quantity) {
      res.status(400).json({
        err: "id is not good  stock < quantity ",
      });
      return;
    }

    const d = new Date();
    const order = await query.create(req, {
      productId,
      quantity,
      customerName,
      totalPrice: prodect.price * quantity,
      orderDate: d,
    });
    await prodectColection.updateOne(
      { name: prodect.name },
      { $set: { stock: prodect.stock - quantity, updatedAt: d } }
    );
    res.status(201).json({ msg: "created" });
  } catch (err) {
    res.status(500).json({ msg: "error: " + err.message, data: null });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    
    const orders = await query.getAll(req);
    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};


export const getOrdersById =  async (req, res) => {
  try {
    const { id } = req.params;

    const order = await query.getById(req,id)

    if (order.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found`,
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (err) {
    console.error("Error getting task:", err);
    res.status(500).json({
      success: false,
      message: "Error getting task",
      error: err.message,
    });
  }
};
