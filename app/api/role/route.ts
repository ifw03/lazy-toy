import getUser from "@/lib/getUser";
import { setRole } from "@/lib/users";

// pick organizer or guest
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
        return Response.json({ error: "Invalid role" }, { status: 400 });
    }

    if (body.role !== "organizer" && body.role !== "guest") {
        return Response.json({ error: "Invalid role" }, { status: 400 });
    }

    try {
        await setRole(user.id, body.role);
        return Response.json({ role: body.role });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not save the role" }, { status: 500 });
    }
}
