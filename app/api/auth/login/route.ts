import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { APP_URL, STATE_COOKIE } from "@/lib/config";

// google login
export async function GET() {
    // random state for the callback
    const state = crypto.randomUUID();

    const cookieStore = await cookies();
    cookieStore.set(STATE_COOKIE, state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 10,
    });

    const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    authUrl.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID as string);
    authUrl.searchParams.set("redirect_uri", `${APP_URL}/api/auth/callback`);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", "openid email profile");
    authUrl.searchParams.set("state", state);

    return NextResponse.redirect(authUrl);
}
