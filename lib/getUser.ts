import { cookies } from "next/headers";
import { getSessionUserId, getUserById } from "@/lib/users";
import { SESSION_COOKIE } from "@/lib/config";
import { User } from "@/types";

// logged in user from the session cookie, or null
export default async function getUser(): Promise<User | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (!token) {
        return null;
    }

    const userId = await getSessionUserId(token);
    if (!userId) {
        return null;
    }

    return getUserById(userId);
}
