import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-02-11-preview' as any,
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const pitch = formData.get('pitch') as string;

    if (!pitch) {
      return NextResponse.json({ error: 'Pitch is required' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Brutal AI Startup Roast',
              description: 'One high-quality, ego-destroying critique of your startup.',
            },
            unit_amount: 299,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/`,
      metadata: {
        pitch,
      },
    });

    return NextResponse.redirect(session.url!, 303);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
