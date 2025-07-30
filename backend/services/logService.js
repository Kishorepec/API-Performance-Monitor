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

const docClient = require('../config/dynamoClient');


exports.queryLogsByApiIdWithRange = async (apiId, startDate, endDate) => {
  const rawParams = {
    TableName: process.env.LOG_TABLE,
    KeyConditionExpression: 'apiId = :apiId AND #ts BETWEEN :start AND :end',
    ExpressionAttributeNames: {
      '#ts': 'timestamp',
    },
    ExpressionAttributeValues: marshall({
      ':apiId': apiId,
      ':start': startDate,
      ':end': endDate,
    }),
  };

  try {
    console.log('[SLA Query Params]', JSON.stringify(rawParams, null, 2));
    const result = await docClient.send(new QueryCommand(rawParams));
    return result.Items || [];
  } catch (err) {
    console.error('[DynamoDB Query Error]', err);
    return [];
  }
};

