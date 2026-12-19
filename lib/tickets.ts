import { ObjectId, WithId, Document } from "mongodb";
import getCollection, { TICKETS_COLLECTION } from "@/lib/db";
import { EventStats, PartyEvent, Ticket, User } from "@/types";

function toTicket(doc: WithId<Document>): Ticket {
    return {
        id: doc._id.toString(),
        eventId: doc.eventId,
        eventTitle: doc.eventTitle,
        eventDate: doc.eventDate,
        userId: doc.userId,
        userName: doc.userName,
        userEmail: doc.userEmail,
        amount: doc.amount,
        status: doc.status,
        stripeSessionId: doc.stripeSessionId,
        createdAt: doc.createdAt,
        checkedInAt: doc.checkedInAt,
    };
}

// stripeSessionId is null for free rsvps
export async function createTicket(event: PartyEvent, user: User, stripeSessionId: string | null): Promise<Ticket> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const newTicket = {
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        amount: stripeSessionId ? event.price : 0,
        status: "valid" as const,
        stripeSessionId: stripeSessionId,
        createdAt: new Date().toISOString(),
        checkedInAt: null,
    };

    const result = await collection.insertOne(newTicket);
    return { id: result.insertedId.toString(), ...newTicket };
}

export async function getTicketById(id: string): Promise<Ticket | null> {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    const collection = await getCollection(TICKETS_COLLECTION);
    const doc = await collection.findOne({ _id: new ObjectId(id) });
    if (!doc) {
        return null;
    }
    return toTicket(doc);
}

export async function getTicketForUser(eventId: string, userId: string): Promise<Ticket | null> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const doc = await collection.findOne({ eventId: eventId, userId: userId });
    if (!doc) {
        return null;
    }
    return toTicket(doc);
}

export async function getTicketByStripeSession(stripeSessionId: string): Promise<Ticket | null> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const doc = await collection.findOne({ stripeSessionId: stripeSessionId });
    if (!doc) {
        return null;
    }
    return toTicket(doc);
}

export async function getTicketsByUser(userId: string): Promise<Ticket[]> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const docs = await collection.find({ userId: userId }).sort({ eventDate: 1 }).toArray();
    return docs.map(toTicket);
}

export async function getTicketsByEvent(eventId: string): Promise<Ticket[]> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const docs = await collection.find({ eventId: eventId }).sort({ createdAt: 1 }).toArray();
    return docs.map(toTicket);
}

export async function countTickets(eventId: string): Promise<number> {
    const collection = await getCollection(TICKETS_COLLECTION);
    return collection.countDocuments({ eventId: eventId });
}

// check in ticket
export async function checkInTicket(id: string): Promise<boolean> {
    const collection = await getCollection(TICKETS_COLLECTION);
    const result = await collection.updateOne(
        { _id: new ObjectId(id), status: "valid" },
        { $set: { status: "used", checkedInAt: new Date().toISOString() } },
    );
    return result.modifiedCount === 1;
}

export function getStats(tickets: Ticket[]): EventStats {
    let checkedIn = 0;
    let revenue = 0;

    for (let i = 0; i < tickets.length; i++) {
        if (tickets[i].status === "used") {
            checkedIn = checkedIn + 1;
        }
        revenue = revenue + tickets[i].amount;
    }

    return { sold: tickets.length, checkedIn: checkedIn, revenue: revenue };
}
