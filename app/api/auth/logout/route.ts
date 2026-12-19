import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { APP_URL, SESSION_COOKIE } from "@/lib/config";
import { deleteSession } from "@/lib/users";

// log out
export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (token) {
        await deleteSession(token);
    }
    cookieStore.delete(SESSION_COOKIE);

    return NextResponse.redirect(new URL("/", APP_URL));
}
