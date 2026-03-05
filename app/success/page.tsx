import React from 'react';
import Stripe from 'stripe';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const dynamic = 'force-dynamic';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-02-11-preview' as any,
});

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

async function getRoast(pitch: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `You are a cynical, brilliant, and brutally honest startup VC who has seen 10,000 failed pitches. 
  Roast this startup pitch or URL. Be funny, be mean, and be insightful. Use a bulleted list for key failures.
  Pitch: ${pitch}`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id: string }>;
}) {
  const { session_id } = await searchParams;
  
  if (!session_id) {
    return <div>Missing session ID. Go back and pay up.</div>;
  }

  const session = await stripe.checkout.sessions.retrieve(session_id);
  const pitch = session.metadata?.pitch || "Unknown startup";
  const roast = await getRoast(pitch);

  return (
    <main className="min-h-screen bg-black text-white p-8 flex flex-col items-center">
      <div className="max-w-3xl w-full space-y-12">
        <div className="text-center">
          <h2 className="text-orange-500 font-bold tracking-tighter uppercase mb-2">Payment Confirmed</h2>
          <h1 className="text-5xl font-black italic">YOUR DOOM HAS ARRIVED</h1>
        </div>

        <div className="bg-zinc-900 border-l-4 border-orange-600 p-6 rounded-r-xl">
          <h3 className="text-zinc-500 text-xs font-bold uppercase mb-2">Your Pitch</h3>
          <p className="text-zinc-300 italic">"{pitch}"</p>
        </div>

        <div className="prose prose-invert prose-orange max-w-none bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 shadow-2xl">
          <div className="text-lg whitespace-pre-wrap leading-relaxed text-zinc-300">
            {roast}
          </div>
        </div>

        <div className="text-center pt-8">
          <a 
            href="/"
            className="text-zinc-500 hover:text-white transition-colors underline underline-offset-4"
          >
            Roast another one?
          </a>
        </div>
      </div>
    </main>
  );
}
