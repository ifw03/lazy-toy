export type Role = "organizer" | "guest";

// logged in user
export type User = {
    id: string;
    name: string;
    email: string;
    picture: string;
    role: Role | null;
};

// a party
export type PartyEvent = {
    id: string;
    organizerId: string;
    title: string;
    description: string;
    location: string;
    date: string;
    price: number;
    capacity: number;
    createdAt: string;
};

// what the new party form sends
export type EventInput = {
    title: string;
    description: string;
    location: string;
    date: string;
    price: number;
    capacity: number;
};

export type TicketStatus = "valid" | "used";

// a guest's ticket for one party
export type Ticket = {
    id: string;
    eventId: string;
    eventTitle: string;
    eventDate: string;
    userId: string;
    userName: string;
    userEmail: string;
    amount: number;
    status: TicketStatus;
    stripeSessionId: string | null;
    createdAt: string;
    checkedInAt: string | null;
};

// numbers for the organizer dashboard
export type EventStats = {
    sold: number;
    checkedIn: number;
    revenue: number;
};
