// backend/services/logService.js
const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const { marshall } = require('@aws-sdk/util-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

exports.saveLog = async (log) => {
  const params = {
    TableName: process.env.LOG_TABLE,
    Item: marshall({
      logId: `log_${Date.now()}`,
      ...log
    })
  };

  console.log("Saving log:", params.Item);
  await client.send(new PutItemCommand(params));
};


