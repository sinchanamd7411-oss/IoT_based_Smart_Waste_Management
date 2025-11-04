const Transaction = require('../models/Transaction');
const User = require('../models/User');

const calculatePoints = (weight) => {
  return Math.floor(weight / 100);
};

const calculateBalance = (totalPoints) => {
  return (totalPoints / 100) * 5;
};

const receiveData = async (req, res) => {
  try {
    const { userId, wasteType, weight } = req.body;

    if (!userId || !wasteType || !weight) {
      return res.status(400).json({ message: 'Please provide userId, wasteType, and weight' });
    }

    const validWasteTypes = ['dry', 'wet', 'metal'];
    if (!validWasteTypes.includes(wasteType.toLowerCase())) {
      return res.status(400).json({ message: 'Invalid waste type. Must be dry, wet, or metal' });
    }

    const points = calculatePoints(weight);

    const transaction = await Transaction.create({
      userId,
      wasteType: wasteType.toLowerCase(),
      weight,
      points,
    });

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.totalPoints += points;
    user.balance = calculateBalance(user.totalPoints);
    await user.save();

    res.status(201).json({
      message: 'Data received successfully',
      transaction,
      user: {
        totalPoints: user.totalPoints,
        balance: user.balance,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const transactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(5);

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { receiveData, getHistory };
