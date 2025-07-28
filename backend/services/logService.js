// backend/services/logService.js
const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const { QueryCommand } = require('@aws-sdk/client-dynamodb');
const { unmarshall } = require('@aws-sdk/util-dynamodb');
const { marshall } = require('@aws-sdk/util-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

const LOG_TABLE = process.env.LOG_TABLE;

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

exports.queryLogsByApiId = async (apiId) => {
  const command = new QueryCommand({
    TableName: LOG_TABLE,
    KeyConditionExpression: 'apiId = :apiId',
    ExpressionAttributeValues: {
      ':apiId': { S: apiId }
    }
  });

  const response = await client.send(command);
  return response.Items ? response.Items.map(unmarshall) : [];
};


