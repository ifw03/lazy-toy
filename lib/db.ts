import { MongoClient, Db, Collection } from "mongodb";

const MONGO_URI = process.env.MONGO_URI as string;
const DB_NAME = "lazy-toy";

export const USERS_COLLECTION = "users";
export const SESSIONS_COLLECTION = "sessions";
export const EVENTS_COLLECTION = "events";
export const TICKETS_COLLECTION = "tickets";

// one connection reused for every request
let client: MongoClient | null = null;
let db: Db | null = null;

async function connect(): Promise<Db> {
    if (!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

export default async function getCollection(collectionName: string): Promise<Collection> {
    if (!MONGO_URI) {
        throw new Error("MONGO_URI is not set");
    }
    if (!db) {
        db = await connect();
    }
    return db.collection(collectionName);
}
