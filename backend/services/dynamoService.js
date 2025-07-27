// backend/services/dynamoService.js
const { DynamoDBClient, PutItemCommand, GetItemCommand } = require('@aws-sdk/client-dynamodb');
const { marshall, unmarshall } = require('@aws-sdk/util-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

exports.saveApi = async (apiData) => {
  const params = {
    TableName: process.env.API_TABLE,
    Item: marshall({
      id: `api_${Date.now()}`,
      ...apiData
    })
  };

  console.log("Saving API:", params.Item);
  await client.send(new PutItemCommand(params));
};

exports.getApiById = async (apiId) => {
  const params = {
    TableName: process.env.API_TABLE,
    Key: marshall({ id: apiId })
  };

  const response = await client.send(new GetItemCommand(params));
  if (!response.Item) return null;

  const api = unmarshall(response.Item);
  console.log("Fetched API:", api);
  return api;
};
