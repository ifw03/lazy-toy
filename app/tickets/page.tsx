import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import getUser from "@/lib/getUser";
import { getTicketsByUser } from "@/lib/tickets";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

// guest's tickets
export default async function MyTickets() {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const tickets = await getTicketsByUser(user.id);

    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>My tickets</Typography>
            {tickets.length === 0 && <Typography color="text.secondary">No tickets yet</Typography>}
            <Stack spacing={2}>
                {tickets.map((ticket) => (
                    <Card key={ticket.id} sx={{ borderRadius: 3 }}>
                        <CardActionArea href={`/tickets/${ticket.id}`}>
                            <CardContent>
                                <Typography variant="h6">{ticket.eventTitle}</Typography>
                                <Typography color="text.secondary">{formatDate(ticket.eventDate)}</Typography>
                                <Typography>{ticket.status === "used" ? "Used" : "Tap to show QR"}</Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                ))}
            </Stack>
        </>
    );
}
