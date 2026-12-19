import { ObjectId, WithId, Document } from "mongodb";
import getCollection, { EVENTS_COLLECTION } from "@/lib/db";
import { EventInput, PartyEvent } from "@/types";

function toEvent(doc: WithId<Document>): PartyEvent {
    return {
        id: doc._id.toString(),
        organizerId: doc.organizerId,
        title: doc.title,
        description: doc.description,
        location: doc.location,
        date: doc.date,
        price: doc.price,
        capacity: doc.capacity,
        createdAt: doc.createdAt,
    };
}

export async function createEvent(organizerId: string, input: EventInput): Promise<PartyEvent> {
    const collection = await getCollection(EVENTS_COLLECTION);
    const newEvent = {
        organizerId: organizerId,
        title: input.title,
        description: input.description,
        location: input.location,
        date: input.date,
        price: input.price,
        capacity: input.capacity,
        createdAt: new Date().toISOString(),
    };

    const result = await collection.insertOne(newEvent);
    return { id: result.insertedId.toString(), ...newEvent };
}

// parties that have not happened yet, soonest first
export async function getUpcomingEvents(): Promise<PartyEvent[]> {
    const collection = await getCollection(EVENTS_COLLECTION);
    const docs = await collection.find({ date: { $gte: new Date().toISOString() } }).sort({ date: 1 }).toArray();
    return docs.map(toEvent);
}

export async function getEventById(id: string): Promise<PartyEvent | null> {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    const collection = await getCollection(EVENTS_COLLECTION);
    const doc = await collection.findOne({ _id: new ObjectId(id) });
    if (!doc) {
        return null;
    }
    return toEvent(doc);
}

export async function getEventsByOrganizer(organizerId: string): Promise<PartyEvent[]> {
    const collection = await getCollection(EVENTS_COLLECTION);
    const docs = await collection.find({ organizerId: organizerId }).sort({ date: 1 }).toArray();
    return docs.map(toEvent);
}
