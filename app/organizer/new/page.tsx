import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import getUser from "@/lib/getUser";
import EventForm from "@/components/EventForm";

export const dynamic = "force-dynamic";

// create a party
export default async function NewParty() {
    const user = await getUser();
    if (!user || user.role !== "organizer") {
        redirect("/");
    }

    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>New party</Typography>
            <EventForm />
        </>
    );
}
