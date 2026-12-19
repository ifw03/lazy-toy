import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import getUser from "@/lib/getUser";
import { getTicketById } from "@/lib/tickets";
import { formatDate } from "@/lib/format";
import { APP_URL } from "@/lib/config";

export const dynamic = "force-dynamic";

// ticket with qr
export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    const { id } = await params;
    const ticket = await getTicketById(id);
    if (!ticket || ticket.userId !== user.id) {
        notFound();
    }

    // qr links to check in
    const qr = await QRCode.toDataURL(`${APP_URL}/checkin/${ticket.id}`, { width: 320, margin: 1 });

    return (
        <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>{ticket.eventTitle}</Typography>
            <Typography color="text.secondary">{formatDate(ticket.eventDate)}</Typography>
            <Typography sx={{ mt: 1 }}>{ticket.userName}</Typography>

            <Box component="img" src={qr} alt="ticket qr code" sx={{ width: "100%", maxWidth: 320, mt: 2 }} />

            <Box sx={{ mt: 2 }}>
                {ticket.status === "valid"
                    ? <Chip label="Valid" color="success" />
                    : <Chip label="Already used" color="default" />}
            </Box>
        </Paper>
    );
}
