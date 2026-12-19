"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

// new party form
export default function EventForm() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [price, setPrice] = useState("0");
    const [capacity, setCapacity] = useState("50");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSaving(true);
        setError("");

        fetch("/api/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title,
                description: description,
                location: location,
                date: date,
                price: Number(price),
                capacity: Number(capacity),
            }),
        })
            .then((res) => res.json().then((data) => ({ ok: res.ok, data: data })))
            .then((result) => {
                if (result.ok) {
                    router.push("/organizer");
                } else {
                    setError(result.data.error);
                    setSaving(false);
                }
            })
            .catch((err) => {
                console.log(err);
                setError("Could not create the party");
                setSaving(false);
            });
    }

    return (
        <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
                <TextField label="Party name" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline minRows={3} />
                <TextField label="Place" value={location} onChange={(e) => setLocation(e.target.value)} required />
                <TextField
                    label="Date and time"
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    slotProps={{ inputLabel: { shrink: true } }}
                    required
                />
                <TextField
                    label="Price in soles (0 = free)"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
                    required
                />
                <TextField
                    label="Capacity"
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    slotProps={{ htmlInput: { min: 1, step: 1 } }}
                    required
                />
                {error && <Typography color="error">{error}</Typography>}
                <Button type="submit" variant="contained" size="large" disabled={saving}>
                    {saving ? "Creating..." : "Create party"}
                </Button>
            </Stack>
        </form>
    );
}
