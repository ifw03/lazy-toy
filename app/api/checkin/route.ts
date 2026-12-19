import getUser from "@/lib/getUser";
import { getEventById } from "@/lib/events";
import { checkInTicket, getTicketById } from "@/lib/tickets";

// check in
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
        return Response.json({ error: "Missing ticket" }, { status: 400 });
    }

    try {
        const ticket = await getTicketById(String(body.ticketId));
        if (!ticket) {
            return Response.json({ error: "Ticket not found" }, { status: 404 });
        }

        // must be this party's organizer
        const event = await getEventById(ticket.eventId);
        if (!event || event.organizerId !== user.id) {
            return Response.json({ error: "Not your party" }, { status: 403 });
        }

        const checkedIn = await checkInTicket(ticket.id);
        if (!checkedIn) {
            return Response.json({ error: "Ticket was already used" }, { status: 409 });
        }

        return Response.json({ checkedIn: true });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not check in" }, { status: 500 });
    }
}
