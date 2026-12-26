const Product = require("../products/products.model");
const User = require("../users/Users.model");
const Order = require("../orders/Order.model");

const ORDER_STATUS = Order.ORDER_STATUS;
// the soft delete flag your models use, $ne keeps working on models without it
const NOT_DELETED = { isDeleted: false };

// the server time zone, so a day is counted from local midnight
const localOffset = () => {
  const minutes = -new Date().getTimezoneOffset();
  const sign = minutes >= 0 ? "+" : "-";
  const hours = String(Math.floor(Math.abs(minutes) / 60)).padStart(2, "0");
  const rest = String(Math.abs(minutes) % 60).padStart(2, "0");
  return `${sign}${hours}:${rest}`;
};

const formatDay = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const getRevenue = async () => {
  const result = await Order.aggregate([
    { $match: { status: { $ne: "cancelled" } } },
    { $group: { _id: null, total: { $sum: "$total" } } },
  ]);
  return result.length ? result[0].total : 0;
};

const getOrdersByStatus = async () => {
  const rows = await Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  return ORDER_STATUS.map((status) => {
    const row = rows.find((item) => item._id === status);
    return { status, count: row ? row.count : 0 };
  });
};

const getLast7Days = async () => {
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  from.setDate(from.getDate() - 6);
  const rows = await Order.aggregate([
    { $match: { createdAt: { $gte: from }, status: { $ne: "cancelled" } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: localOffset() },
        },
        orders: { $sum: 1 },
        revenue: { $sum: "$total" },
      },
    },
    { $sort: { _id: 1 } },
  ]);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(from);
    day.setDate(from.getDate() + i);
    const key = formatDay(day);
    const row = rows.find((item) => item._id === key);
    days.push({ date: key, orders: row ? row.orders : 0, revenue: row ? row.revenue : 0 });
  }
  return days;
};

exports.getStats = async () => {
  const [products, users, orders, revenue, ordersByStatus, last7Days] = await Promise.all([
    Product.countDocuments(NOT_DELETED),
    User.countDocuments(),
    Order.countDocuments(),
    getRevenue(),
    getOrdersByStatus(),
    getLast7Days(),
  ]);
  return { products, users, orders, revenue, ordersByStatus, last7Days };
};

