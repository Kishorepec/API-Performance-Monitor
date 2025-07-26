const { PutCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = require('../config/dynamoClient');

const saveApiDetails = async ({ name, url, method, description }) => {
  const params = {
    TableName: 'Registered_APIs',
    Item: {
      id: Date.now().toString(), // or uuid if needed
      name,
      url,
      method,
      description,
      registeredAt: new Date().toISOString()
    }
  };

  await docClient.send(new PutCommand(params));
};

module.exports = { saveApiDetails };
