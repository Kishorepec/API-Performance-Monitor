const { saveApiDetails } = require('../services/apiService');

const axios = require('axios');

const registerApi = async (req, res) => {
  const { name, url, method, description } = req.body;

  if (!name || !url || !method) {
    return res.status(400).json({ error: 'Name, URL, and Method are required.' });
  }

  try {

    
    const response = await axios.head(url).catch((err) => {
      throw new Error("Unable to reach the provided endpoint.");
    });

    await saveApiDetails({ name, url, method, description });
    res.status(201).json({ message: 'API registered successfully.' });
  } catch (err) {
    console.error('❌ Error registering API:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = { registerApi };
