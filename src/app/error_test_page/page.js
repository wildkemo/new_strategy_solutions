export default function ErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">Something went wrong</h1>
        <p className="text-zinc-400 text-lg mb-8">We encountered an unexpected error. Please try again later.</p>
        <button 
          onClick={() => window.location.href = "/"}
          className="rounded-full bg-white px-8 py-3 font-bold text-zinc-950 transition-transform hover:scale-105"
        >
          Return Home
        </button>
      </div>
    </div>
  );
}
