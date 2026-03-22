import Link from "next/link";

export const metadata = {
  title: "Booking Confirmed | Noir Haus",
  description: "Your Noir Haus booking payment has been received."
};

export default function SuccessPage({ searchParams }) {
  const paymentId = searchParams?.paymentId;
  const bookingId = searchParams?.bookingId;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(196,168,120,0.18),transparent_35%),linear-gradient(180deg,#0a0a0a_0%,#101010_55%,#0a0a0a_100%)] px-6 py-16 text-ivory">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <p className="mb-4 text-xs uppercase tracking-[0.55em] text-gold/80">Noir Haus</p>
        <h1 className="font-serif text-4xl text-white md:text-6xl">Your stay is reserved.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ivory/72 md:text-lg">
          We have received your payment and your booking request has been stored. Our team will reach out shortly
          with check-in details and your stay guide.
        </p>
        <div className="mt-8 grid w-full gap-4 rounded-[1.5rem] border border-gold/20 bg-black/30 p-6 text-left text-sm text-ivory/75 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Payment ID</p>
            <p className="mt-2 break-all text-white">{paymentId || "Will be shared over email"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Booking Reference</p>
            <p className="mt-2 break-all text-white">{bookingId || "Generated after confirmation"}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full border border-gold/40 bg-gold px-6 py-3 text-sm font-medium text-noir transition hover:scale-[1.02] hover:bg-[#e2c28d]"
          >
            Back to Homepage
          </Link>
          <a
            href="https://wa.me/918979732440"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-gold/50 hover:text-gold"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
