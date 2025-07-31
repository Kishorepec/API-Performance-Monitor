const { PutCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = require('../config/dynamoClient');

const saveApiDetails = async ({ name, url, method, description, expectedUptime = 99.0 }) => {
  const params = {
    TableName: 'Registered_APIs',
    Item: {
      id: Date.now().toString(), // or use uuid for uniqueness
      name,
      url,
      method,
      description,
      expectedUptime, // 📌 SLA threshold in percentage
      registeredAt: new Date().toISOString()
    }
  };

  await docClient.send(new PutCommand(params));
};

module.exports = { saveApiDetails };

