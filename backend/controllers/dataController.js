const Transaction = require('../models/Transaction');
const User = require('../models/User');

const calculatePoints = (weight) => {
  return weight / 100;
};

const calculateBalance = (totalPoints) => {
  return (totalPoints / 100) * 5;
};

const receiveData = async (req, res) => {
  try {
    const { userId, wasteType, weight } = req.body;

    if (!wasteType || !weight) {
      return res.status(400).json({ message: 'Please provide wasteType and weight' });
    }

    const user = req.user || await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const validWasteTypes = ['dry', 'wet', 'metal'];
    if (!validWasteTypes.includes(wasteType.toLowerCase())) {
      return res.status(400).json({ message: 'Invalid waste type. Must be dry, wet, or metal' });
    }

    const points = calculatePoints(weight);

    const transaction = await Transaction.create({
      userId: user._id,
      wasteType: wasteType.toLowerCase(),
      weight,
      points,
    });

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

    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ message: 'Access denied. You can only view your own history.' });
    }

    const transactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(5);

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { receiveData, getHistory };
