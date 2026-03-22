"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  AirVent,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  DoorOpen,
  HeartHandshake,
  MapPinned,
  MoveDown,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Tv,
  Wifi
} from "lucide-react";
import { galleryImages, heroImages, reviews } from "@/lib/site-data";

const sectionFade = {
  hidden: { opacity: 0, y: 44 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Tv, label: "Smart TV" },
  { icon: AirVent, label: "Air Conditioning" },
  { icon: CookingPot, label: "Equipped Kitchen" },
  { icon: BriefcaseBusiness, label: "Workspace" },
  { icon: DoorOpen, label: "Self Check-in" },
  { icon: CarFront, label: "Parking" },
  { icon: ShieldCheck, label: "Security" }
];

const highlights = [
  "Boutique-hotel ambience with private-home comfort",
  "Ideal for couples, content creators, and refined workcations",
  "Soft lighting, textured interiors, and elevated details throughout"
];

const nightlyRate = 13500;
const cleaningFee = 1800;
const taxRate = 0.18;

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end.getTime() - start.getTime();
  return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
}

function LuxuryCursor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 18, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 18, mass: 0.2 });
  const glowX = useTransform(springX, (value) => value - 120);
  const glowY = useTransform(springY, (value) => value - 120);

  useEffect(() => {
    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(196,168,120,0.18),rgba(196,168,120,0))] blur-3xl md:block"
      style={{ x: glowX, y: glowY }}
    />
  );
}

function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-[0.65em] text-gold/70">Private luxury stay</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-6xl">Noir Haus</h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="mx-auto mt-8 h-px w-40 origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Navbar() {
  const links = [
    ["About", "#about"],
    ["Gallery", "#gallery"],
    ["Amenities", "#amenities"],
    ["Experience", "#experience"],
    ["Location", "#location"],
    ["Reviews", "#reviews"],
    ["Book", "#booking"]
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/35 px-5 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <Link href="/" className="font-serif text-xl tracking-[0.28em] text-white">
          NOIR HAUS
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-ivory/68 lg:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-gold">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#booking"
          className="rounded-full border border-gold/30 bg-gold px-5 py-2 text-sm font-medium text-noir transition hover:scale-[1.02] hover:bg-[#e4c78f]"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroImages.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={heroImages[index].src}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image src={heroImages[index].src} alt={heroImages[index].alt} fill priority className="object-cover object-center" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.38),rgba(0,0,0,0.7)),radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.6))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,168,120,0.28),transparent_28%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-14 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="max-w-4xl"
        >
          <p className="text-xs uppercase tracking-[0.7em] text-gold/80">Boutique luxury stay</p>
          <h1 className="mt-6 font-serif text-6xl leading-none text-white sm:text-7xl md:text-[8.5rem]">
            NOIR
            <br />
            HAUS
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ivory/74 md:text-2xl">
            A Private Luxury Stay in Gurugram, designed with cinematic warmth, intimate privacy, and elevated comfort.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-noir transition hover:scale-[1.02]"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#gallery"
              className="rounded-full border border-white/12 bg-white/8 px-7 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-gold/30 hover:text-gold"
            >
              View Property
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ opacity: { delay: 1.1 }, y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" } }}
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-xs uppercase tracking-[0.35em] text-ivory/60"
        >
          <span>Scroll</span>
          <MoveDown className="mt-2 h-4 w-4" />
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, body, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs uppercase tracking-[0.55em] text-gold/80">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-7 text-ivory/68 md:text-lg">{body}</p>
    </div>
  );
}

function AboutSection() {
  const cards = [
    { title: "Privacy First", text: "Discreet, self-paced stays with seamless self check-in." },
    { title: "Aesthetic Interiors", text: "Moody textures, soft tones, and high-design moments throughout." },
    { title: "Premium Feel", text: "Comfort-forward amenities wrapped in a polished, elevated brand experience." }
  ];

  return (
    <motion.section
      id="about"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1.1fr_0.9fr]"
    >
      <div>
        <SectionHeading
          eyebrow="Brand Story"
          title="A luxury home that feels intentionally curated."
          body="Noir Haus blends private-stay ease with boutique-hotel atmosphere. Every corner is designed to feel warm, cinematic, and quietly indulgent, giving guests a more personal alternative to generic rental inventory."
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
        {cards.map((item) => (
          <div
            key={item.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-md transition hover:-translate-y-1 hover:border-gold/25"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">{item.title}</p>
            <p className="mt-4 text-sm leading-7 text-ivory/72">{item.text}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

function GallerySection() {
  const [activeImage, setActiveImage] = useState(null);
  const images = useMemo(() => galleryImages.filter((item) => !item.src.endsWith(".heic")), []);

  return (
    <>
      <motion.section
        id="gallery"
        variants={sectionFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.12 }}
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <SectionHeading
          eyebrow="Property Gallery"
          title="A visual narrative built to convert curiosity into stays."
          body="Explore the flow of Noir Haus across the living room, bedroom, kitchen, bathroom, and inviting corners designed for slow mornings and polished evenings."
          align="center"
        />

        <div className="mt-14 columns-1 gap-5 md:columns-2 xl:columns-3">
          {images.map((image, imageIndex) => (
            <motion.button
              key={image.src}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: imageIndex * 0.04 }}
              onClick={() => setActiveImage(image)}
              className="group relative mb-5 block w-full overflow-hidden rounded-[1.8rem] border border-white/8 bg-white/5 text-left"
            >
              <div className="relative min-h-[18rem]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] uppercase tracking-[0.35em] text-gold/75">{image.category}</p>
                  <p className="mt-2 text-lg text-white">{image.caption}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.section>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5 backdrop-blur-xl"
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#101010]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[16/10]">
                <Image src={activeImage.src} alt={activeImage.alt} fill className="object-contain" />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-gold/70">{activeImage.category}</p>
                  <p className="mt-2 text-lg text-white">{activeImage.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="rounded-full border border-white/12 px-4 py-2 text-sm text-white transition hover:border-gold/40 hover:text-gold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function AmenitiesSection() {
  return (
    <motion.section
      id="amenities"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <SectionHeading
        eyebrow="Amenities"
        title="The comfort layer behind the visual story."
        body="Every stay is supported by practical, polished essentials, so the experience feels both luxurious and effortlessly livable."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {amenities.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="group rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-6 transition duration-500 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_25px_80px_rgba(196,168,120,0.12)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold transition group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-lg text-white">{item.label}</p>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

function ExperienceSection() {
  return (
    <motion.section
      id="experience"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-[0.95fr_1.05fr]"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
        <Image src="/images/hero/hero-2.jpeg" alt="Noir Haus bedroom" width={1200} height={1400} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      </div>
      <div>
        <SectionHeading
          eyebrow="Experience"
          title="Soft luxury for intimate escapes and inspired city stays."
          body="Noir Haus is built for guests who care about atmosphere as much as convenience. The home works beautifully for romantic stays, polished weekend resets, and workcations that still feel elevated."
        />
        <div className="mt-8 grid gap-4">
          {highlights.map((item) => (
            <div
              key={item}
              className="flex items-start gap-4 rounded-[1.4rem] border border-white/10 bg-white/5 px-5 py-4"
            >
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <Check className="h-4 w-4" />
              </div>
              <p className="text-sm leading-7 text-ivory/75">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function LocationSection() {
  const spots = [
    ["Cyber Hub", "Dining, nightlife, and premium social spots within easy reach."],
    ["Golf Course Road", "Fast access to upscale offices, lounges, and arterial routes."],
    ["Metro Connectivity", "Convenient links for business meetings and city exploration."]
  ];

  return (
    <motion.section
      id="location"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <SectionHeading
        eyebrow="Location"
        title="Connected to Gurugram’s most desirable business and lifestyle pockets."
        body="Stay near the city’s fast-moving core while returning to a private, composed retreat each evening."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/30">
          <iframe
            title="Noir Haus Gurugram map"
            src="https://www.google.com/maps?q=Gurugram%2C%20Haryana&z=13&output=embed"
            className="h-[420px] w-full border-0 grayscale contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="grid gap-4">
          {spots.map(([title, text]) => (
            <div key={title} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-3 text-gold">
                <MapPinned className="h-5 w-5" />
                <p className="text-lg text-white">{title}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-ivory/72">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ReviewsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.section
      id="reviews"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <SectionHeading
        eyebrow="Guest Reviews"
        title="Social proof, styled with the same polish as the stay itself."
        body="These sample reviews mirror the kind of premium, high-satisfaction experience Noir Haus is designed to deliver."
        align="center"
      />

      <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_90px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star key={starIndex} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIndex((current) => (current - 1 + reviews.length) % reviews.length)}
              className="rounded-full border border-white/10 p-2 text-white transition hover:border-gold/30 hover:text-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((current) => (current + 1) % reviews.length)}
              className="rounded-full border border-white/10 p-2 text-white transition hover:border-gold/30 hover:text-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={reviews[index].name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <p className="max-w-4xl font-serif text-3xl leading-[1.35] text-white md:text-4xl">
              “{reviews[index].quote}”
            </p>
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-lg text-white">{reviews[index].name}</p>
                <p className="mt-1 text-sm text-ivory/60">{reviews[index].meta}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.35em] text-gold/80">Airbnb style review</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function BookingSection() {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    name: "",
    email: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const nights = calculateNights(form.checkIn, form.checkOut);
  const subtotal = nights * nightlyRate + (nights > 0 ? cleaningFee : 0);
  const taxes = Math.round(subtotal * taxRate);
  const total = subtotal + taxes;

  async function handleBooking(event) {
    event.preventDefault();
    setError("");

    if (!nights) {
      setError("Please choose valid check-in and check-out dates.");
      return;
    }

    if (!form.name || !form.email || !form.phone) {
      setError("Please complete your guest details before confirming.");
      return;
    }

    if (!window.Razorpay) {
      setError("Razorpay checkout is not available yet. Add your public key and reload.");
      return;
    }

    try {
      setLoading(true);
      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: total * 100,
          notes: {
            property: "Noir Haus",
            guests: form.guests,
            checkIn: form.checkIn,
            checkOut: form.checkOut
          }
        })
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "Unable to initiate your booking.");
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Noir Haus",
        description: "Luxury stay booking",
        order_id: orderData.order.id,
        image: "/images/hero/hero-1.jpeg",
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone
        },
        theme: {
          color: "#c4a878"
        },
        handler: async function handlePaymentSuccess(response) {
          const verifyResponse = await fetch("/api/verify-payment", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              ...response,
              booking: {
                ...form,
                nights,
                subtotal,
                taxes,
                total
              }
            })
          });

          const verifyData = await verifyResponse.json();

          if (!verifyResponse.ok) {
            throw new Error(verifyData.error || "Payment succeeded, but booking confirmation failed.");
          }

          window.location.href = `/success?paymentId=${response.razorpay_payment_id}&bookingId=${verifyData.bookingId}`;
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on("payment.failed", function onPaymentFailed(failure) {
        setError(failure.error?.description || "Payment failed. Please try again.");
      });
      paymentObject.open();
    } catch (bookingError) {
      setError(bookingError.message || "Unable to complete your booking.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.section
      id="booking"
      variants={sectionFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-gold/20 bg-[linear-gradient(180deg,rgba(196,168,120,0.16),rgba(196,168,120,0.03))] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.28)]">
          <p className="text-xs uppercase tracking-[0.5em] text-gold/80">Direct Booking</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">Reserve Noir Haus directly.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-ivory/72">
            Reduce platform fees, unlock faster communication, and secure your stay in a smoother, more premium way.
          </p>
          <div className="mt-10 space-y-4">
            {[
              { icon: CalendarDays, text: "Flexible date selection with live price calculation" },
              { icon: Smartphone, text: "Razorpay checkout ready for test mode and live mode" },
              { icon: HeartHandshake, text: "Direct host communication after payment confirmation" },
              { icon: Sparkles, text: "Luxury-led booking flow designed to convert with clarity" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4 rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-sm text-ivory/74">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleBooking}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.32)] backdrop-blur-xl"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Check-in</span>
              <input
                type="date"
                value={form.checkIn}
                onChange={(event) => setForm((current) => ({ ...current, checkIn: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Check-out</span>
              <input
                type="date"
                value={form.checkOut}
                onChange={(event) => setForm((current) => ({ ...current, checkOut: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Guests</span>
              <select
                value={form.guests}
                onChange={(event) => setForm((current) => ({ ...current, guests: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              >
                {[1, 2, 3, 4].map((value) => (
                  <option key={value} value={value}>
                    {value} Guest{value > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </label>
            <div className="rounded-[1.5rem] border border-gold/20 bg-gold/10 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.25em] text-gold/70">Nightly rate</p>
              <p className="mt-2 text-2xl text-white">{formatCurrency(nightlyRate)}</p>
            </div>
            <label className="space-y-2 md:col-span-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Full name</span>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-ivory/58">Phone</span>
              <input
                type="tel"
                placeholder="+91"
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-gold/40"
              />
            </label>
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-black/30 p-6">
            <div className="flex items-center justify-between text-sm text-ivory/70">
              <span>Stay subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-ivory/70">
              <span>Taxes & fees</span>
              <span>{formatCurrency(taxes)}</span>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold/75">Total payable</p>
                <p className="mt-2 text-sm text-ivory/58">{nights ? `${nights} night${nights > 1 ? "s" : ""}` : "Choose your dates"}</p>
              </div>
              <p className="text-2xl text-white">{formatCurrency(total)}</p>
            </div>
          </div>

          {error ? <p className="mt-5 text-sm text-rose-300">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/30 bg-gold px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-noir transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Preparing Checkout..." : "Confirm Booking"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </motion.section>
  );
}

function Footer() {
  return (
    <>
      <a
        href="https://wa.me/918979732440"
        className="fixed bottom-5 right-5 z-40 rounded-full border border-gold/30 bg-gold px-5 py-3 text-sm font-medium text-noir shadow-[0_20px_60px_rgba(196,168,120,0.35)] transition hover:scale-[1.03]"
      >
        WhatsApp
      </a>

      <footer className="border-t border-white/8 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-3xl text-white">Noir Haus</p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-ivory/62">
              A boutique luxury Airbnb brand designed to turn stays in Gurugram into something more atmospheric, private, and memorable.
            </p>
          </div>
          <div className="grid gap-2 text-sm text-ivory/68">
            <a href="tel:+918979732440" className="transition hover:text-gold">
              +91 8979732440
            </a>
            <a href="mailto:shaktigarg48@gmail.com" className="transition hover:text-gold">
              shaktigarg48@gmail.com
            </a>
            <a
              href="https://www.airbnb.co.in/rooms/1631717730654525614?guests=1&adults=1&s=67&unique_share_id=8283c8ae-f9f2-43d6-a8e8-8437d03a5e90"
              className="transition hover:text-gold"
              target="_blank"
              rel="noreferrer"
            >
              Airbnb fallback listing
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default function HomePage() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <main className="overflow-hidden bg-[radial-gradient(circle_at_top,rgba(196,168,120,0.12),transparent_28%),linear-gradient(180deg,#080808_0%,#0d0d0d_45%,#0b0b0b_100%)]">
      <Preloader />
      <LuxuryCursor />
      <Navbar />
      <Hero />
      <AboutSection />
      <GallerySection />
      <AmenitiesSection />
      <ExperienceSection />
      <LocationSection />
      <ReviewsSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
