import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

let cachedPromise: Promise<MongoClient> | undefined;

async function connectToDatabase(): Promise<MongoClient | null> {
  if (!uri) {
    return null;
  }

  if (!cachedPromise) {
    const client = new MongoClient(uri);
    cachedPromise = client.connect();
  }

  return cachedPromise;
}

export { connectToDatabase };
