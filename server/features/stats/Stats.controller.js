const StatsService = require("./Stats.service");

exports.getStats = async (req, res, next) => {
  try {
    const stats = await StatsService.getStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    console.log("STATS ERROR >>>", error && error.message, error && error.stack); next(error);
  }
};

