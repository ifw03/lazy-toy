import Stripe from "stripe";
import { APP_URL, CURRENCY } from "@/lib/config";
import { getEventById } from "@/lib/events";
import { createTicket, getTicketByStripeSession } from "@/lib/tickets";
import { PartyEvent, User } from "@/types";

let stripe: Stripe | null = null;

// only make it when needed
function getStripe(): Stripe {
    if (!stripe) {
        stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
    }
    return stripe;
}

// stripe checkout for one ticket
export async function createCheckout(event: PartyEvent, user: User): Promise<string> {
    const session = await getStripe().checkout.sessions.create({
        mode: "payment",
        customer_email: user.email,
        line_items: [
            {
                quantity: 1,
                price_data: {
                    currency: CURRENCY,
                    unit_amount: Math.round(event.price * 100),
                    product_data: { name: event.title },
                },
            },
        ],
        metadata: { eventId: event.id, userId: user.id },
        success_url: `${APP_URL}/tickets/confirm?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${APP_URL}/events/${event.id}`,
    });

    return session.url as string;
}

// check the payment and make the ticket
export async function confirmCheckout(sessionId: string, user: User): Promise<string | null> {
    // ticket already made
    const existing = await getTicketByStripeSession(sessionId);
    if (existing) {
        return existing.id;
    }

    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
        return null;
    }

    const eventId = session.metadata?.eventId;
    const userId = session.metadata?.userId;
    if (!eventId || userId !== user.id) {
        return null;
    }

    const event = await getEventById(eventId);
    if (!event) {
        return null;
    }

    const ticket = await createTicket(event, user, session.id);
    return ticket.id;
}
