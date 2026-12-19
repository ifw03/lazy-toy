import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import getUser from "@/lib/getUser";
import { getEventsByOrganizer } from "@/lib/events";
import { getStats, getTicketsByEvent } from "@/lib/tickets";
import { formatDate, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

// organizer dashboard
export default async function Dashboard() {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }
    if (user.role !== "organizer") {
        redirect("/");
    }

    const events = await getEventsByOrganizer(user.id);

    // tickets for each party
    const allTickets = await Promise.all(events.map((event) => getTicketsByEvent(event.id)));

    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h5">My parties</Typography>
                <Button variant="contained" href="/organizer/new">New party</Button>
            </Box>

            {events.length === 0 && <Typography color="text.secondary">Create your first party</Typography>}

            <Stack spacing={2}>
                {events.map((event, i) => {
                    const stats = getStats(allTickets[i]);
                    return (
                        <Card key={event.id} sx={{ borderRadius: 3 }}>
                            <CardContent>
                                <Typography variant="h6">{event.title}</Typography>
                                <Typography color="text.secondary">{formatDate(event.date)}</Typography>
                                <Typography sx={{ mt: 1 }}>Tickets: {stats.sold} / {event.capacity}</Typography>
                                <Typography>Checked in: {stats.checkedIn}</Typography>
                                <Typography>Revenue: {formatPrice(stats.revenue)}</Typography>
                            </CardContent>
                            <CardActions>
                                <Button href={`/organizer/events/${event.id}`}>Guest list</Button>
                                <Button href={`/events/${event.id}`}>Public page</Button>
                            </CardActions>
                        </Card>
                    );
                })}
            </Stack>
        </>
    );
}
