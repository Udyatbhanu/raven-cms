import {
  CreateTableCommand,
  DescribeTableCommand,
  ResourceNotFoundException,
  waitUntilTableExists,
} from "@aws-sdk/client-dynamodb";
import { dynamoClient, TABLE_NAME } from "../src/db/client.js";
import { putItem, SETTINGS_ID } from "../src/db/repository.js";
import { seedMedia, seedPages, seedPosts, seedSettings } from "./seed-data.js";

const MAX_ATTEMPTS = 15;
const RETRY_DELAY_MS = 2000;

async function tableExists(): Promise<boolean> {
  for (let attempt = 1; ; attempt++) {
    try {
      await dynamoClient.send(new DescribeTableCommand({ TableName: TABLE_NAME }));
      return true;
    } catch (err) {
      if (err instanceof ResourceNotFoundException) return false;
      if (attempt >= MAX_ATTEMPTS) throw err;
      console.log(`DynamoDB not reachable yet (attempt ${attempt}), retrying...`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }
}

async function createTable(): Promise<void> {
  await dynamoClient.send(
    new CreateTableCommand({
      TableName: TABLE_NAME,
      AttributeDefinitions: [
        { AttributeName: "PK", AttributeType: "S" },
        { AttributeName: "SK", AttributeType: "S" },
      ],
      KeySchema: [
        { AttributeName: "PK", KeyType: "HASH" },
        { AttributeName: "SK", KeyType: "RANGE" },
      ],
      BillingMode: "PAY_PER_REQUEST",
    })
  );
  await waitUntilTableExists(
    { client: dynamoClient, maxWaitTime: 60 },
    { TableName: TABLE_NAME }
  );
}

async function seed(): Promise<void> {
  for (const post of seedPosts) {
    await putItem("POST", post.id, post);
  }
  for (const page of seedPages) {
    await putItem("PAGE", page.id, page);
  }
  for (const item of seedMedia) {
    await putItem("MEDIA", item.id, item);
  }
  await putItem("SETTINGS", SETTINGS_ID, seedSettings);
}

if (await tableExists()) {
  console.log(`Table "${TABLE_NAME}" already exists, skipping creation.`);
} else {
  console.log(`Creating table "${TABLE_NAME}"...`);
  await createTable();
  console.log("Seeding sample data...");
  await seed();
}
console.log("Done.");
