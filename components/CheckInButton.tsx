"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";

// organizer lets the guest in
export default function CheckInButton({ ticketId }: Readonly<{ ticketId: string }>) {
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");

    function handleClick() {
        fetch("/api/checkin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ticketId: ticketId }),
        })
            .then((res) => res.json().then((data) => ({ ok: res.ok, data: data })))
            .then((result) => {
                if (result.ok) {
                    setDone(true);
                } else {
                    setError(result.data.error);
                }
            })
            .catch((e) => {
                console.log(e);
                setError("Could not check in, try again");
            });
    }

    if (done) {
        return <Alert severity="success">Checked in, let them in</Alert>;
    }

    return (
        <>
            <Button variant="contained" color="success" size="large" fullWidth onClick={handleClick} sx={{ py: 2 }}>
                Check in
            </Button>
            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        </>
    );
}
