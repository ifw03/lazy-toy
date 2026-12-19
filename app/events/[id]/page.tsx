import { notFound, redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import getUser from "@/lib/getUser";
import { getEventById } from "@/lib/events";
import { countTickets, getTicketForUser } from "@/lib/tickets";
import { formatDate, formatPrice } from "@/lib/format";
import GetTicketButton from "@/components/GetTicketButton";

export const dynamic = "force-dynamic";

// one party, buy or rsvp here
export default async function EventDetail({ params }: { params: Promise<{ id: string }> }) {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const { id } = await params;
    const event = await getEventById(id);
    if (!event) {
        notFound();
    }

    const sold = await countTickets(event.id);
    const spotsLeft = event.capacity - sold;
    const myTicket = await getTicketForUser(event.id, user.id);

    return (
        <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>{event.title}</Typography>
            <Typography sx={{ mt: 1 }}>{formatDate(event.date)}</Typography>
            <Typography color="text.secondary">{event.location}</Typography>
            <Typography sx={{ mt: 2, whiteSpace: "pre-wrap" }}>{event.description}</Typography>
            <Typography sx={{ mt: 2, fontWeight: "bold" }}>{formatPrice(event.price)}</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>{spotsLeft > 0 ? `${spotsLeft} spots left` : "Sold out"}</Typography>

            {myTicket && <Button variant="contained" fullWidth href={`/tickets/${myTicket.id}`}>See my ticket</Button>}
            {!myTicket && spotsLeft > 0 && <GetTicketButton eventId={event.id} price={event.price} />}
        </Paper>
    );
}
