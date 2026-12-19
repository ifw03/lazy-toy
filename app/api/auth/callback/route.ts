import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { APP_URL, SESSION_COOKIE, STATE_COOKIE } from "@/lib/config";
import { createSession, findOrCreateUser } from "@/lib/users";

// google login callback
export async function GET(req: Request) {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const returnedState = url.searchParams.get("state");

    const cookieStore = await cookies();
    const storedState = cookieStore.get(STATE_COOKIE)?.value;
    cookieStore.delete(STATE_COOKIE);

    if (!code || !returnedState || returnedState !== storedState) {
        return NextResponse.redirect(new URL("/?error=login", APP_URL));
    }

    try {
        // trade the code for an access token
        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                code: code,
                client_id: process.env.GOOGLE_CLIENT_ID as string,
                client_secret: process.env.GOOGLE_CLIENT_SECRET as string,
                redirect_uri: `${APP_URL}/api/auth/callback`,
                grant_type: "authorization_code",
            }),
        });

        if (!tokenRes.ok) {
            return NextResponse.redirect(new URL("/?error=login", APP_URL));
        }

        const tokenData = await tokenRes.json();

        // get the name, email and picture
        const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
            headers: { Authorization: `Bearer ${tokenData.access_token}` },
        });

        if (!profileRes.ok) {
            return NextResponse.redirect(new URL("/?error=login", APP_URL));
        }

        const profile = await profileRes.json();
        const user = await findOrCreateUser(profile);
        const token = await createSession(user.id);

        cookieStore.set(SESSION_COOKIE, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return NextResponse.redirect(new URL("/", APP_URL));
    } catch (e) {
        console.log(e);
        return NextResponse.redirect(new URL("/?error=login", APP_URL));
    }
}
