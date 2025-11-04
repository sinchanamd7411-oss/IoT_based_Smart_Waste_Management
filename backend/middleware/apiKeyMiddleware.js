const User = require('../models/User');

const validateApiKey = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.body.apiKey;

  if (!apiKey) {
    return res.status(401).json({ message: 'API key is required' });
  }

  try {
    const user = await User.findById(apiKey);
    if (!user) {
      return res.status(401).json({ message: 'Invalid API key' });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid API key format' });
  }
};

module.exports = { validateApiKey };
