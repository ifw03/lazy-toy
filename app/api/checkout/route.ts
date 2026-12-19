import getUser from "@/lib/getUser";
import { getEventById } from "@/lib/events";
import { countTickets, getTicketForUser } from "@/lib/tickets";
import { createCheckout } from "@/lib/stripe";

// paid ticket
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
        if (event.price === 0) {
            return Response.json({ error: "This party is free" }, { status: 400 });
        }

        const existing = await getTicketForUser(event.id, user.id);
        if (existing) {
            return Response.json({ error: "You already have a ticket" }, { status: 409 });
        }

        const sold = await countTickets(event.id);
        if (sold >= event.capacity) {
            return Response.json({ error: "Sold out" }, { status: 409 });
        }

        const url = await createCheckout(event, user);
        return Response.json({ url: url });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not start the payment" }, { status: 500 });
    }
}
