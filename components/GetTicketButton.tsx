"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { formatPrice } from "@/lib/format";

// get ticket button
export default function GetTicketButton({ eventId, price }: Readonly<{ eventId: string; price: number }>) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleClick() {
        setLoading(true);
        setError("");

        const url = price === 0 ? "/api/tickets" : "/api/checkout";

        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ eventId: eventId }),
        })
            .then((res) => res.json().then((data) => ({ ok: res.ok, data: data })))
            .then((result) => {
                if (!result.ok) {
                    setError(result.data.error);
                    setLoading(false);
                } else if (price === 0) {
                    router.push(`/tickets/${result.data.id}`);
                } else {
                    window.location.href = result.data.url;
                }
            })
            .catch((e) => {
                console.log(e);
                setError("Something went wrong, try again");
                setLoading(false);
            });
    }

    return (
        <>
            <Button variant="contained" size="large" fullWidth onClick={handleClick} disabled={loading} sx={{ py: 1.5 }}>
                {loading ? "Loading..." : price === 0 ? "RSVP for free" : `Buy ticket ${formatPrice(price)}`}
            </Button>
            {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}
        </>
    );
}
