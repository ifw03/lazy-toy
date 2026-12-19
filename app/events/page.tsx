import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import getUser from "@/lib/getUser";
import { getUpcomingEvents } from "@/lib/events";
import EventCard from "@/components/EventCard";

export const dynamic = "force-dynamic";

// all upcoming parties
export default async function Events() {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const events = await getUpcomingEvents();

    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>Upcoming parties</Typography>
            {events.length === 0 && <Typography color="text.secondary">No parties yet</Typography>}
            <Stack spacing={2}>
                {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </Stack>
        </>
    );
}
