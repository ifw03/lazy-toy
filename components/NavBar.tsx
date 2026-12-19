import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { User } from "@/types";

// nav bar
export default function NavBar({ user }: Readonly<{ user: User | null }>) {
    return (
        <AppBar position="sticky" sx={{ bgcolor: "#4a148c" }}>
            <Toolbar sx={{ gap: 1, flexWrap: "wrap", py: 1 }}>
                <Typography component="a" href="/" variant="h6" sx={{ color: "white", textDecoration: "none", flexGrow: 1 }}>
                    Lazy Toy
                </Typography>

                {user && user.role === "organizer" && (
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button color="inherit" size="small" href="/organizer">Dashboard</Button>
                        <Button color="inherit" size="small" href="/organizer/new">New party</Button>
                    </Box>
                )}

                {user && user.role === "guest" && (
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button color="inherit" size="small" href="/events">Parties</Button>
                        <Button color="inherit" size="small" href="/tickets">My tickets</Button>
                    </Box>
                )}

                {user && <Button color="inherit" size="small" href="/choose-role">Switch</Button>}
                {user && <Button color="inherit" size="small" href="/api/auth/logout">Log out</Button>}
            </Toolbar>
        </AppBar>
    );
}
