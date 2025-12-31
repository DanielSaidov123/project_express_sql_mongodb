import { ObjectId } from "mongodb";

export const CreateProdect = async (req, res) => {
  try {
    if (
      !req.body.name ||
      !req.body.description ||
      !req.body.price ||
      !req.body.category
    ) {
      res.status(400).json({
        msg: "You didn't include some or all of these things: name, description , price, category",
      });
    }
    const prodectColection = req.mongodbCone.collection("products");
    console.log(prodectColection);

    const creatP = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      stock: req.body.stock || 0,
      totalOrdersCount: req.body.totalOrdersCount || 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const result = await prodectColection.insertOne(creatP);
    const prodect = await prodectColection.findOne({ _id: result.insertedId });
    res.status(201).json({ msg: "success", data: prodect });
  } catch (err) {
    console.error(err);
    // Handle duplicate key error (unique index violation)
    if (err.code === 11000) {
      return res.status(409).json({
        msg: "error",
        data: null,
        message: "A prodect with this name already exists",
      });
    }
    res.status(500).json({ msg: "error: " + err.message, data: null });
  }
};



export const getAllProdect = async (req, res) => {
  try {
    const prodectColection = req.mongodbCone.collection("products");

    const prodects = await prodectColection.find().toArray();
    res.status(201).json({ msg: "success", data: prodects });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "error: " + err.message, data: null });
  }
};



export const getAllProdectById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const prodectColection = req.mongodbCone.collection("products");
    if (!ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, data: {}, message: "Invalid id format" });
    }
    const objectId = ObjectId.createFromHexString(id);
    const prodact = await prodectColection.findOne({ _id: objectId });

    res.status(201).json({ msg: "success", data: prodact });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "error: " + err.message, data: null });
  }
};
