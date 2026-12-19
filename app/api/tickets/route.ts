import getUser from "@/lib/getUser";
import { getEventById } from "@/lib/events";
import { countTickets, createTicket, getTicketForUser } from "@/lib/tickets";

// free rsvp
export async function POST(request: Request) {
    const user = await getUser();
    if (!user) {
        return Response.json({ error: "Not logged in" }, { status: 401 });
    }

    let body;
    try {
        body = await request.json();
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Missing party" }, { status: 400 });
    }

    try {
        const event = await getEventById(String(body.eventId));
        if (!event) {
            return Response.json({ error: "Party not found" }, { status: 404 });
        }
        if (event.price > 0) {
            return Response.json({ error: "This party is not free" }, { status: 400 });
        }

        const existing = await getTicketForUser(event.id, user.id);
        if (existing) {
            return Response.json({ error: "You already have a ticket" }, { status: 409 });
        }

        const sold = await countTickets(event.id);
        if (sold >= event.capacity) {
            return Response.json({ error: "Sold out" }, { status: 409 });
        }

        const ticket = await createTicket(event, user, null);
        return Response.json(ticket, { status: 201 });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not get the ticket" }, { status: 500 });
    }
}
