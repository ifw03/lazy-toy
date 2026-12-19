import { redirect } from "next/navigation";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import getUser from "@/lib/getUser";
import { confirmCheckout } from "@/lib/stripe";

export const dynamic = "force-dynamic";

// stripe sends the guest here after paying
export default async function ConfirmPayment({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const { session_id } = await searchParams;

    let ticketId: string | null = null;
    if (session_id) {
        try {
            ticketId = await confirmCheckout(session_id, user);
        } catch (e) {
            console.log(e);
        }
    }

    if (ticketId) {
        redirect(`/tickets/${ticketId}`);
    }

    return (
        <>
            <Alert severity="error" sx={{ mb: 2 }}>We could not confirm your payment</Alert>
            <Button variant="outlined" href="/events">Back to parties</Button>
        </>
    );
}
