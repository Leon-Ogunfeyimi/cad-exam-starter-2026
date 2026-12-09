/* eslint-disable import/extensions, import/no-absolute-path */
import { SQSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { Order } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SQSHandler = async (event) => {
  for (const record of event.Records) {
    const snsMessage = JSON.parse(record.body);
    const order = JSON.parse(snsMessage.Message) as Order;

    await ddbDocClient.send(new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: { ...order, timeStamp: new Date().toString() },
    }));
  }
};
