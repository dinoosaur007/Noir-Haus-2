"use client";

import { useState } from "react";

export default function AdminDashboard() {
  const [adminKey, setAdminKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState([]);

  async function handleFetch(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/bookings", {
        headers: {
          "x-admin-key": adminKey
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch bookings.");
      }

      setBookings(data.bookings || []);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#090909_0%,#111111_100%)] px-6 py-16 text-ivory">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.5em] text-gold/75">Admin</p>
        <h1 className="mt-4 font-serif text-5xl text-white">Booking Dashboard</h1>
        <p className="mt-4 max-w-2xl text-ivory/65">
          Use your admin dashboard key to securely load direct bookings captured from the Noir Haus website.
        </p>

        <form onSubmit={handleFetch} className="mt-10 flex flex-col gap-4 md:flex-row">
          <input
            type="password"
            value={adminKey}
            onChange={(event) => setAdminKey(event.target.value)}
            placeholder="Enter admin key"
            className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 outline-none transition focus:border-gold/30 md:max-w-md"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-full border border-gold/30 bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-noir"
          >
            {loading ? "Loading..." : "View Bookings"}
          </button>
        </form>

        {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

        <div className="mt-10 grid gap-4">
          {bookings.length ? (
            bookings.map((booking) => (
              <div
                key={booking.id || booking.razorpay_payment_id}
                className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6"
              >
                <div className="grid gap-4 md:grid-cols-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold/70">Guest</p>
                    <p className="mt-2 text-white">{booking.guest_name}</p>
                    <p className="mt-1 text-sm text-ivory/60">{booking.guest_email}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold/70">Stay</p>
                    <p className="mt-2 text-white">
                      {booking.check_in} to {booking.check_out}
                    </p>
                    <p className="mt-1 text-sm text-ivory/60">{booking.nights} nights</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold/70">Guests</p>
                    <p className="mt-2 text-white">{booking.guest_count}</p>
                    <p className="mt-1 text-sm text-ivory/60">{booking.guest_phone}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold/70">Payment</p>
                    <p className="mt-2 text-white">INR {booking.total_amount}</p>
                    <p className="mt-1 text-sm text-ivory/60">{booking.razorpay_payment_id}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[1.6rem] border border-dashed border-white/12 bg-white/[0.03] p-10 text-center text-ivory/55">
              No bookings loaded yet.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
