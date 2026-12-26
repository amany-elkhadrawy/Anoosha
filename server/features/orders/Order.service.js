const Order = require("./Order.model");
const AppError = require("../../utils/AppError");

const ORDER_STATUS = Order.ORDER_STATUS;
const ORDER_FIELDS = ["items", "shippingAddress"];

const pickFields = (data, allowedFields) => {
  const picked = {};
  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      picked[field] = data[field];
    }
  }
  return picked;
};

const buildItems = (items) => {
  return items.map((item) => ({
    product: item.product,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    image: item.image || "",
  }));
};

exports.createOrder = async (userId, data) => {
  const fields = pickFields(data, ORDER_FIELDS);
  const items = buildItems(fields.items);
  // the total is calculated here so the client can not send its own price
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({
    user: userId,
    items,
    shippingAddress: fields.shippingAddress,
    total,
  });
  return order;
};

exports.getMyOrders = async (userId) => {
  return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

exports.getAllOrders = async () => {
  return await Order.find().sort({ createdAt: -1 }).populate("user", "name email");
};

exports.getOrderById = async (id, currentUser) => {
  const order = await Order.findById(id).populate("user", "name email");
  if (!order) {
    throw new AppError(404, "order not found");
  }
  const ownerId = order.user && order.user._id ? order.user._id.toString() : String(order.user);
  if (currentUser.role !== "admin" && ownerId !== currentUser._id.toString()) {
    throw new AppError(403, "you are not allowed to see this order");
  }
  return order;
};

exports.updateOrderStatus = async (id, status) => {
  if (!ORDER_STATUS.includes(status)) {
    throw new AppError(400, "invalid order status");
  }
  const order = await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).populate("user", "name email");
  if (!order) {
    throw new AppError(404, "order not found");
  }
  return order;
};

exports.ORDER_STATUS = ORDER_STATUS;
