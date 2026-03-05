import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-6xl font-black tracking-tighter bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
          ROAST MY STARTUP
        </h1>
        <p className="text-xl text-zinc-400 font-medium">
          Stop lying to yourself. Pay $2.99 to get a brutally honest AI roast of your "world-changing" idea.
        </p>
        
        <form action="/api/checkout" method="POST" className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-bold text-zinc-500 mb-2 uppercase tracking-widest">
              Your Startup URL or Pitch
            </label>
            <textarea
              name="pitch"
              required
              rows={4}
              placeholder="e.g. Uber for hamsters, or https://hamster-uber.com"
              className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl p-4 focus:border-orange-500 focus:outline-none transition-colors text-white placeholder-zinc-700"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-xl text-xl transition-transform active:scale-95 shadow-[0_0_20px_rgba(234,88,12,0.3)]"
          >
            ROAST ME ($2.99)
          </button>
        </form>
        
        <div className="pt-8 text-zinc-600 text-sm">
          No refunds. If you can't handle the heat, stay out of the kitchen.
        </div>
      </div>
    </main>
  );
}
