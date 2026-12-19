import React from "react";
import type { Metadata, Viewport } from "next";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import NavBar from "@/components/NavBar";
import getUser from "@/lib/getUser";

// pages use the login cookie
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Lazy Toy",
    description: "Host parties and get tickets from your phone",
    appleWebApp: { capable: true, title: "Lazy Toy", statusBarStyle: "default" },
};

// phone friendly
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#4a148c",
};

export default async function RootLayout(
    {children,}:
        Readonly<{children: React.ReactNode;}>
) {
    const user = await getUser();

    return (
        <html lang="en">
            <body>
                {/* makes mui styles work with server rendering */}
                <AppRouterCacheProvider>
                    <CssBaseline />
                    <NavBar user={user} />
                    <Container maxWidth="sm" sx={{ py: 3 }}>
                        {children}
                    </Container>
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
