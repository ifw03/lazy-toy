import { notFound, redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import getUser from "@/lib/getUser";
import { getEventById } from "@/lib/events";
import { getStats, getTicketsByEvent } from "@/lib/tickets";
import { formatDate, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

// guest list for one party
export default async function GuestList({ params }: { params: Promise<{ id: string }> }) {
    const user = await getUser();
    if (!user || user.role !== "organizer") {
        redirect("/");
    }

    const { id } = await params;
    const event = await getEventById(id);
    if (!event || event.organizerId !== user.id) {
        notFound();
    }

    const tickets = await getTicketsByEvent(event.id);
    const stats = getStats(tickets);

    return (
        <>
            <Typography variant="h5">{event.title}</Typography>
            <Typography color="text.secondary">{formatDate(event.date)}</Typography>
            <Typography sx={{ mt: 1 }}>
                {stats.sold} / {event.capacity} tickets, {stats.checkedIn} checked in, {formatPrice(stats.revenue)}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                At the door, scan the guest&apos;s QR with your phone camera
            </Typography>

            <Paper sx={{ borderRadius: 3 }}>
                <List>
                    {tickets.length === 0 && (
                        <ListItem><ListItemText primary="No guests yet" /></ListItem>
                    )}
                    {tickets.map((ticket) => (
                        <ListItem
                            key={ticket.id}
                            secondaryAction={
                                <Chip label={ticket.status === "used" ? "In" : "Not yet"} color={ticket.status === "used" ? "success" : "default"} size="small" />
                            }
                        >
                            <ListItemText primary={ticket.userName} secondary={`${ticket.userEmail} - ${formatPrice(ticket.amount)}`} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </>
    );
}
