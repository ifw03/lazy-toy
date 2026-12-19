import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import getUser from "@/lib/getUser";

export const dynamic = "force-dynamic";

// home page
export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
    const user = await getUser();

    if (user && !user.role) {
        redirect("/choose-role");
    }
    if (user && user.role === "organizer") {
        redirect("/organizer");
    }
    if (user && user.role === "guest") {
        redirect("/events");
    }

    const { error } = await searchParams;

    return (
        <Box sx={{ textAlign: "center", mt: 6 }}>
            <Typography variant="h3" sx={{ fontWeight: "bold" }}>Lazy Toy</Typography>
            <Typography sx={{ mt: 2, mb: 4 }} color="text.secondary">
                Host a party or get your ticket, all from your phone
            </Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>Login failed, try again</Alert>}
            <Button variant="contained" size="large" href="/api/auth/login" sx={{ py: 1.5, px: 4 }}>
                Sign in with Google
            </Button>
        </Box>
    );
}
