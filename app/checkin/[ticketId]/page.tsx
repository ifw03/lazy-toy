import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import getUser from "@/lib/getUser";
import { getTicketById } from "@/lib/tickets";
import { getEventById } from "@/lib/events";
import { formatDate } from "@/lib/format";
import CheckInButton from "@/components/CheckInButton";

export const dynamic = "force-dynamic";

// check in page
export default async function CheckIn({ params }: { params: Promise<{ ticketId: string }> }) {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const { ticketId } = await params;
    const ticket = await getTicketById(ticketId);
    if (!ticket) {
        return <Alert severity="error">This ticket does not exist</Alert>;
    }

    const event = await getEventById(ticket.eventId);
    if (!event || event.organizerId !== user.id) {
        return <Alert severity="warning">Only the organizer of this party can check people in</Alert>;
    }

    return (
        <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>{ticket.userName}</Typography>
            <Typography color="text.secondary">{ticket.userEmail}</Typography>
            <Typography sx={{ mt: 1, mb: 3 }}>{event.title} - {formatDate(event.date)}</Typography>

            {ticket.status === "used" && ticket.checkedInAt
                ? <Alert severity="error">Already used at {formatDate(ticket.checkedInAt)}</Alert>
                : <CheckInButton ticketId={ticket.id} />}
        </Paper>
    );
}
