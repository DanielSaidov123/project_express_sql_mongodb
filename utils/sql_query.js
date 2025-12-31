const create = async (req, orderdata) => {
  const { productId, quantity, customerName, totalPrice, orderDate } =
    orderdata;
  const [result] = await req.mysqlDBConn.query(
    "INSERT INTO orders (productId, quantity, customerName, totalPrice,orderDate) VALUES (?,?, ?, ?, ?)",
    [productId, quantity, customerName, totalPrice, orderDate]
  );
  return result;
};

const getAll = async (req) => {
  const [orders] = await req.mysqlDBConn.query(
    "SELECT * FROM orders"
  );
  return orders;
};
export default {
  create,
  getAll,
};
