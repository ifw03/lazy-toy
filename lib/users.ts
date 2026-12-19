import { ObjectId, WithId, Document } from "mongodb";
import getCollection, { USERS_COLLECTION, SESSIONS_COLLECTION } from "@/lib/db";
import { Role, User } from "@/types";

// the fields google sends back
type GoogleProfile = {
    sub: string;
    name: string;
    email: string;
    picture: string;
};

// mongo doc to user
function toUser(doc: WithId<Document>): User {
    return {
        id: doc._id.toString(),
        name: doc.name,
        email: doc.email,
        picture: doc.picture,
        role: doc.role,
    };
}

// find the user by google id or make a new one
export async function findOrCreateUser(profile: GoogleProfile): Promise<User> {
    const collection = await getCollection(USERS_COLLECTION);
    const existing = await collection.findOne({ googleId: profile.sub });

    if (existing) {
        return toUser(existing);
    }

    const newUser = {
        googleId: profile.sub,
        name: profile.name,
        email: profile.email,
        picture: profile.picture,
        role: null,
        createdAt: new Date().toISOString(),
    };

    const result = await collection.insertOne(newUser);
    return { id: result.insertedId.toString(), name: newUser.name, email: newUser.email, picture: newUser.picture, role: null };
}

export async function getUserById(id: string): Promise<User | null> {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    const collection = await getCollection(USERS_COLLECTION);
    const doc = await collection.findOne({ _id: new ObjectId(id) });
    if (!doc) {
        return null;
    }
    return toUser(doc);
}

export async function setRole(userId: string, role: Role): Promise<void> {
    const collection = await getCollection(USERS_COLLECTION);
    await collection.updateOne({ _id: new ObjectId(userId) }, { $set: { role: role } });
}

// make session
export async function createSession(userId: string): Promise<string> {
    const collection = await getCollection(SESSIONS_COLLECTION);
    const token = crypto.randomUUID();
    await collection.insertOne({ token: token, userId: userId, createdAt: new Date().toISOString() });
    return token;
}

export async function getSessionUserId(token: string): Promise<string | null> {
    const collection = await getCollection(SESSIONS_COLLECTION);
    const session = await collection.findOne({ token: token });
    if (!session) {
        return null;
    }
    return session.userId;
}

export async function deleteSession(token: string): Promise<void> {
    const collection = await getCollection(SESSIONS_COLLECTION);
    await collection.deleteOne({ token: token });
}
