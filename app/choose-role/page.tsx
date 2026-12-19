import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import getUser from "@/lib/getUser";
import RoleButtons from "@/components/RoleButtons";

export const dynamic = "force-dynamic";

// pick a role
export default async function ChooseRole() {
    const user = await getUser();
    if (!user) {
        redirect("/");
    }

    return (
        <>
            <Typography variant="h5">Hi {user.name}</Typography>
            <Typography color="text.secondary">How are you using Lazy Toy?</Typography>
            <RoleButtons />
        </>
    );
}
