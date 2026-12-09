/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event  } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

};

export const handler: SNSHandler = async (event) => {
  const snsRecord = event.Records[0].Sns;
  const eventData = JSON.parse(snsRecord.Message) as Event;
  const venueType = snsRecord.MessageAttributes.venue_type.Value as VenueType;
  const eventType = snsRecord.MessageAttributes.event_type.Value as EventType;

  if (eventType === "Sport" && venueType === "Theatre") {
    throw new Error("Sport events can't be held in a Theatre");
  }

  const item: DBEventItem = {...eventData, venueType, eventType};

  await ddbDocClient.send(new PutCommand({
    TableName: process.env.TABLE_NAME,
    Item: item,
  }));
};