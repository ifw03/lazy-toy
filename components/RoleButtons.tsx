"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

// organizer or guest buttons
export default function RoleButtons() {
    const [error, setError] = useState("");

    function chooseRole(role: string) {
        fetch("/api/role", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role: role }),
        })
            .then((res) => {
                if (res.ok) {
                    window.location.href = role === "organizer" ? "/organizer" : "/events";
                } else {
                    setError("Could not save, try again");
                }
            })
            .catch((e) => {
                console.log(e);
                setError("Could not save, try again");
            });
    }

    return (
        <Stack spacing={2} sx={{ mt: 3 }}>
            <Button variant="contained" size="large" onClick={() => chooseRole("organizer")} sx={{ py: 2 }}>
                I&apos;m hosting parties
            </Button>
            <Button variant="outlined" size="large" onClick={() => chooseRole("guest")} sx={{ py: 2 }}>
                I want to go to parties
            </Button>
            {error && <Typography color="error">{error}</Typography>}
        </Stack>
    );
}
