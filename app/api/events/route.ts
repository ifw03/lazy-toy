import getUser from "@/lib/getUser";
import { createEvent } from "@/lib/events";
import { MIN_PRICE } from "@/lib/config";

// organizer creates a party
export async function POST(request: Request) {
    const user = await getUser();
    if (!user) {
        return Response.json({ error: "Not logged in" }, { status: 401 });
    }
    if (user.role !== "organizer") {
        return Response.json({ error: "Only organizers can create parties" }, { status: 403 });
    }

    let body;
    try {
        body = await request.json();
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const location = String(body.location || "").trim();
    const price = Number(body.price);
    const capacity = Number(body.capacity);

    // save the date as utc
    const date = new Date(`${body.date}:00Z`);

    if (!title || !location || !body.date) {
        return Response.json({ error: "Title, place and date are required" }, { status: 400 });
    }
    if (isNaN(date.getTime())) {
        return Response.json({ error: "Invalid date" }, { status: 400 });
    }
    if (isNaN(price) || price < 0 || (price > 0 && price < MIN_PRICE)) {
        return Response.json({ error: `Price must be 0 (free) or at least S/ ${MIN_PRICE}` }, { status: 400 });
    }
    if (!Number.isInteger(capacity) || capacity < 1) {
        return Response.json({ error: "Capacity must be at least 1" }, { status: 400 });
    }

    try {
        const event = await createEvent(user.id, {
            title: title,
            description: description,
            location: location,
            date: date.toISOString(),
            price: price,
            capacity: capacity,
        });
        return Response.json(event, { status: 201 });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not create the party" }, { status: 500 });
    }
}
