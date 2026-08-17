import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  aws: {
    region: process.env.AWS_REGION ?? "us-east-1",
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "PLACEHOLDERACCESSKEYID",
    secretAccessKey:
      process.env.AWS_SECRET_ACCESS_KEY ?? "PLACEHOLDERSECRETACCESSKEY",
  },
  dynamodb: {
    endpoint: process.env.DYNAMODB_ENDPOINT || undefined,
    tableName: process.env.DYNAMODB_TABLE_NAME ?? "raven-cms",
  },
};
