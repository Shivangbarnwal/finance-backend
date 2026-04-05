const Transaction = require("../models/Transaction");

exports.getDashboard = async (req, res) => {
  try {
    const matchStage = { isDeleted: false };

    const summary = await Transaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    summary.forEach(item => {
      if (item._id === "income") totalIncome = item.total;
      if (item._id === "expense") totalExpense = item.total;
    });

    const categories = await Transaction.aggregate([
      { $match: { ...matchStage, type: "expense" } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const categoryBreakdown = {};
    categories.forEach(c => {
      categoryBreakdown[c._id] = c.total;
    });

    const trends = await Transaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            year: { $year: "$date" },
            type: "$type"
          },
          total: { $sum: "$amount" }
        }
      }
    ]);

    const trendMap = {};

    trends.forEach(item => {
      const key = `${item._id.year}-${item._id.month}`;

      if (!trendMap[key]) {
        trendMap[key] = {
          month: key,
          income: 0,
          expense: 0
        };
      }

      if (item._id.type === "income") {
        trendMap[key].income = item.total;
      } else {
        trendMap[key].expense = item.total;
      }
    });

    const trendData = Object.values(trendMap);

    const recent = await Transaction.find(matchStage)
      .sort({ date: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        summary: {
          totalIncome,
          totalExpense,
          netBalance: totalIncome - totalExpense
        },
        categoryBreakdown,
        trends: trendData,
        recent
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};