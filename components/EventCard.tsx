import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { PartyEvent } from "@/types";
import { formatDate, formatPrice } from "@/lib/format";

// one party in the list
export default function EventCard({ event }: Readonly<{ event: PartyEvent }>) {
    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardActionArea href={`/events/${event.id}`}>
                <CardContent>
                    <Typography variant="h6">{event.title}</Typography>
                    <Typography color="text.secondary">{formatDate(event.date)}</Typography>
                    <Typography color="text.secondary">{event.location}</Typography>
                    <Typography sx={{ mt: 1, fontWeight: "bold" }}>{formatPrice(event.price)}</Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}
