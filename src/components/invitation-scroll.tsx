"use client";

import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import { HeroScene } from "@/components/hero-scene";
import { OpeningGate } from "@/components/opening-gate";
import { weddingConfig } from "@/config/weddingConfig";
import { copy, type Language } from "@/lib/copy";

const inkEase = [0.22, 1, 0.36, 1] as const;
const REVEAL_DURATION = 0.7;
const REVEAL_Y = 24;
const STAGGER = 0.1;
const VENUE_STAGGER = 0.15;
const VENUE_REVEAL_Y = 20;
const CARD_REVEAL = {
  duration: 0.8,
  ease: "easeOut" as const,
};

const COUNTDOWN_UNITS = [
  { key: "days", left: "18.7%" },
  { key: "hours", left: "39.7%" },
  { key: "minutes", left: "60.8%" },
  { key: "seconds", left: "81.8%" },
] as const;

function face(language: Language) {
  if (language === "my") return "font-padauk";
  if (language === "ja") return "font-mincho";
  return "font-display";
}

function staggerParent(reduce: boolean, stagger = STAGGER) {
  return {
    hidden: {},
    visible: {
      transition: reduce
        ? { duration: 0 }
        : { staggerChildren: stagger, delayChildren: 0.06 },
    },
  };
}

function cardReveal(reduce: boolean) {
  return {
    initial: reduce ? false : { opacity: 0, y: 28, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.18 },
    transition: reduce ? { duration: 0 } : CARD_REVEAL,
  } as const;
}

function fadeUp(reduce: boolean) {
  return {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: REVEAL_Y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : REVEAL_DURATION, ease: inkEase },
    },
  };
}

function venueLine(reduce: boolean, order = 0) {
  return {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: VENUE_REVEAL_Y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : REVEAL_DURATION,
        delay: reduce ? 0 : order * VENUE_STAGGER,
        ease: inkEase,
      },
    },
  };
}

function useCountdown(target: string) {
  const [parts, setParts] = useState<[number, number, number, number] | null>(
    null,
  );

  useEffect(() => {
    const tick = () => {
      const distance = Math.max(0, new Date(target).getTime() - Date.now());
      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const minutes = Math.floor((distance % 3600000) / 60000);
      const seconds = Math.floor((distance % 60000) / 1000);
      setParts([days, hours, minutes, seconds]);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return parts;
}

function SectionFeathers() {
  return (
    <>
      <div className="section-feather section-feather-top" aria-hidden />
      <div className="section-feather section-feather-bottom" aria-hidden />
    </>
  );
}

export function InvitationScroll({
  language,
  phase,
  onUnlock,
  onOpen,
}: {
  language: Language;
  phase: "locked" | "revealing" | "open";
  onUnlock: () => void;
  onOpen: () => void;
}) {
  const text = copy[language];
  const script = face(language);
  const parts = useCountdown(weddingConfig.event.weddingAt);
  const reduce = useReducedMotion() === true;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [deadlineClosed, setDeadlineClosed] = useState(false);
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [side, setSide] = useState<"groom" | "bride">("groom");
  const formalLines = text.formal.split("\n");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(
        weddingConfig.rsvp.localStorageKey,
      );
      if (stored === "duplicate") setIsDuplicate(true);
      else if (stored === "success") setIsSubmitted(true);
    } catch {
      // Private browsing can block storage.
    }
    setDeadlineClosed(
      Date.now() > new Date(weddingConfig.event.rsvpDeadlineAt).getTime(),
    );
  }, []);

  function onReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) return;
    const payload = {
      name,
      phone: String(data.get("phone") ?? "").trim(),
      attendance,
      side,
      adults: String(data.get("adults") ?? "1"),
      children: String(data.get("children") ?? "0"),
      wishes: String(data.get("wishes") ?? "").trim(),
      at: new Date().toISOString(),
    };
    try {
      const existing = window.localStorage.getItem(
        weddingConfig.rsvp.localStorageKey,
      );
      if (existing === "success") {
        setIsDuplicate(true);
        return;
      }
      window.localStorage.setItem(
        weddingConfig.rsvp.localStorageKey,
        "success",
      );
      const wishesRaw = window.localStorage.getItem(
        weddingConfig.rsvp.wishesStorageKey,
      );
      const wishes = wishesRaw ? (JSON.parse(wishesRaw) as unknown[]) : [];
      wishes.push(payload);
      window.localStorage.setItem(
        weddingConfig.rsvp.wishesStorageKey,
        JSON.stringify(wishes),
      );
    } catch {
      // Ignore storage failures and still thank the guest.
    }
    setIsSubmitted(true);
  }

  return (
    <article className="relative z-10 mx-auto w-full max-w-[480px] overflow-x-clip bg-[#f4e6d4] text-[#6e1d2a] shadow-[0_0_40px_rgba(110,29,42,0.12)]">
      <section
        className="relative mx-auto h-[100dvh] w-full max-w-[480px] overflow-hidden bg-[#f4e6d4]"
        aria-label={`${weddingConfig.groomName} & ${weddingConfig.brideName}`}
        id="intro"
      >
        <HeroScene />
        <div className="section-feather section-feather-bottom" aria-hidden />
        <button
          type="button"
          className={`border border-[#b08948]/60 bg-[#FFF8F2]/88 px-5 py-2 text-[#6E1D2A] shadow-sm backdrop-blur-sm rounded-full ${script}`}
          style={{
            position: "absolute",
            bottom: "3.5%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 30,
            opacity: phase === "open" ? 1 : 0,
            pointerEvents: phase === "open" ? "auto" : "none",
            transition: "opacity 400ms ease-out",
          }}
          onClick={() => {
            document
              .getElementById("invitation")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          {text.openInvite}
        </button>
        <OpeningGate phase={phase} onUnlock={onUnlock} onOpen={onOpen} />
      </section>

      <motion.div
        inert={phase !== "open"}
        initial={reduce ? false : { opacity: 0 }}
        animate={phase === "open" ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.12 }}
      >
        <section
          id="invitation"
          className="relative mx-auto min-h-[100dvh] w-full overflow-hidden"
        >
          <motion.div
            className="relative min-h-[100dvh] w-full"
            {...cardReveal(reduce)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={weddingConfig.assets.invitationOrnate}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <SectionFeathers />
            <motion.div
              key={`invitation-${language}`}
              className="relative z-10 mx-auto flex min-h-[100dvh] w-full flex-col items-center justify-center px-[14%] py-[16%] text-center"
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              variants={staggerParent(reduce)}
            >
              <motion.h2
                variants={fadeUp(reduce)}
                className={`mb-4 text-[1.15rem] leading-relaxed text-[#6E1D2A] ${script}`}
              >
                {text.formalTitle}
              </motion.h2>
              {formalLines.map((line, index) => (
                <motion.p
                  key={`${language}-formal-${index}`}
                  variants={fadeUp(reduce)}
                  className={`text-[0.92rem] leading-loose text-[#7A202E] ${script} ${
                    line.trim() === "" ? "h-3" : ""
                  }`}
                >
                  {line.trim() === "" ? "\u00a0" : line}
                </motion.p>
              ))}
              <motion.p
                variants={fadeUp(reduce)}
                className="font-script mt-5 text-3xl text-[#6E1D2A]"
              >
                {weddingConfig.groomName} & {weddingConfig.brideName}
              </motion.p>
            </motion.div>
          </motion.div>
        </section>

        <section
          id="venue"
          className="relative mx-auto min-h-[100dvh] w-full overflow-hidden bg-[#f4e6d4]"
        >
          <SectionFeathers />
          <div className="relative z-10 flex min-h-[100dvh] flex-col">
            <motion.div
              className="relative h-[42dvh] w-full overflow-hidden"
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={
                reduce ? { duration: 0 } : { duration: 0.85, ease: "easeOut" }
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={weddingConfig.assets.venue}
                alt=""
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f4e6d4] to-transparent" />
            </motion.div>

            <motion.div
              key={`venue-${language}`}
              className="flex flex-1 flex-col px-6 pb-10 pt-4"
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.16 }}
            >
              <motion.div variants={venueLine(reduce, 0)} className="mb-3 text-center">
                <h2 className={`text-xl text-[#6E1D2A] ${script}`}>
                  {text.venueTitle}
                </h2>
              </motion.div>
              <motion.div variants={venueLine(reduce, 1)} className="text-center">
                <p className={`text-[0.95rem] leading-loose ${script}`}>
                  {text.dateLine}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 2)} className="text-center">
                <p className={`text-[0.95rem] leading-loose text-[#7A202E] ${script}`}>
                  {text.schedule}
                </p>
              </motion.div>

              <ol className="timeline mx-auto mt-6 w-full max-w-sm">
                {text.beats.map((beat, beatIndex) => {
                  const base = 3 + beatIndex * 3;
                  return (
                    <li key={`${beat.time}-${beat.title}`} className="space-y-0.5 text-left">
                      <motion.p
                        variants={venueLine(reduce, base)}
                        className={`text-[0.95rem] leading-loose text-[#6e1d2a] ${script}`}
                      >
                        • {beat.time} {beat.title}
                      </motion.p>
                      <motion.p
                        variants={venueLine(reduce, base + 1)}
                        className={`text-sm leading-relaxed text-[#7A202E] ${script}`}
                      >
                        {beat.detail}
                      </motion.p>
                    </li>
                  );
                })}
              </ol>

              <motion.div variants={venueLine(reduce, 9)} className="mt-8 text-center">
                <p className={`text-xs leading-relaxed tracking-[0.12em] text-[#b08948] ${script}`}>
                  {text.addressLabel}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 10)} className="mt-1.5 text-center">
                <p className={`font-medium text-[0.95rem] leading-loose text-[#6e1d2a] ${script}`}>
                  {text.venueName}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 11)} className="text-center">
                <p className={`text-sm leading-relaxed text-[#7A202E] ${script}`}>
                  {text.addressJa}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 12)} className="text-center">
                <p className={`text-sm leading-relaxed text-[#7A202E] ${script}`}>
                  {text.addressEn}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 13)} className="mt-2 text-center">
                <p className={`text-xs leading-relaxed text-[#7A202E] ${script}`}>
                  {text.station}
                </p>
              </motion.div>
              <motion.div variants={venueLine(reduce, 14)} className="mt-4 text-center">
                <a
                  href={weddingConfig.venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#b08948] bg-white/80 px-4 py-2 text-sm text-[#6E1D2A] ${script}`}
                >
                  <MapPin className="h-4 w-4" aria-hidden />
                  {text.maps}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section
          id="gallery"
          className="relative mx-auto min-h-[100dvh] w-full overflow-hidden bg-[#f4e6d4] px-5 py-16"
        >
          <SectionFeathers />
          <motion.div
            className="relative z-10"
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={staggerParent(reduce, 0.12)}
          >
            <motion.h2
              variants={fadeUp(reduce)}
              className={`mb-6 text-center text-xl text-[#6E1D2A] ${script}`}
            >
              {text.galleryTitle}
            </motion.h2>
            <div className="grid grid-cols-2 gap-3">
              {weddingConfig.assets.gallery.map((src, index) => (
                <motion.figure
                  key={src}
                  variants={fadeUp(reduce)}
                  className={`overflow-hidden rounded-2xl border border-[#b08948]/45 bg-[#fff8f2] shadow-[0_10px_24px_rgba(110,29,42,0.08)] ${
                    index === 0 ? "col-span-2" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${weddingConfig.groomName} & ${weddingConfig.brideName}`}
                    className={`w-full object-cover ${
                      index === 0 ? "aspect-[5/4]" : "aspect-square"
                    }`}
                  />
                </motion.figure>
              ))}
            </div>
          </motion.div>
        </section>

        <section
          id="countdown"
          className="relative mx-auto w-full overflow-hidden bg-[#f4e6d4] py-6"
          aria-label={text.countdownTitle}
        >
          <motion.div
            className="relative mx-auto w-full"
            {...cardReveal(reduce)}
          >
            <div className="relative w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={weddingConfig.assets.countdown}
                alt=""
                className="block h-auto w-full"
              />
              {COUNTDOWN_UNITS.map((unit, index) => (
                <div
                  key={unit.key}
                  style={{
                    position: "absolute",
                    top: "55.5%",
                    left: unit.left,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <motion.p
                    className="countdown-figure font-display font-bold text-[#6E1D2A]"
                    style={{
                      fontSize: "28px",
                      fontWeight: 700,
                    }}
                    initial={reduce ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                            delay: index * 0.1,
                          }
                    }
                  >
                    {parts ? String(parts[index]).padStart(2, "0") : "00"}
                  </motion.p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section
          id="rsvp"
          className="relative mx-auto min-h-[100dvh] w-full overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={weddingConfig.assets.invitationOrnate}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <SectionFeathers />
          <motion.div
            className="relative z-10 mx-auto flex min-h-[100dvh] w-full flex-col justify-center px-[10%] pb-[8%] pt-[max(4.75rem,11%)]"
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={staggerParent(reduce)}
          >
            <motion.h2
              variants={fadeUp(reduce)}
              className={`mb-1.5 text-center text-lg text-[#6E1D2A] ${script}`}
            >
              {text.rsvpTitle}
            </motion.h2>
            <motion.p
              variants={fadeUp(reduce)}
              className={`mb-2 text-center text-[0.7rem] leading-relaxed text-[#7A202E] ${script}`}
            >
              {text.rsvpLead}
            </motion.p>

            {isSubmitted || isDuplicate || deadlineClosed ? (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : REVEAL_DURATION, ease: inkEase }}
                className={`rounded-xl border border-[#b08948]/50 bg-[#fff8f2]/90 p-5 text-center leading-relaxed ${script}`}
              >
                {deadlineClosed && !isSubmitted && !isDuplicate
                  ? text.closed
                  : isDuplicate
                    ? text.duplicate
                    : text.thanks}
              </motion.p>
            ) : (
              <motion.form
                variants={staggerParent(reduce)}
                className="space-y-2"
                onSubmit={onReply}
              >
                <motion.label variants={fadeUp(reduce)} className={`block text-xs ${script}`}>
                  {text.fullName}
                  <input
                    className="gold-field mt-1 !py-1.5"
                    name="name"
                    required
                    autoComplete="name"
                  />
                </motion.label>
                <motion.div
                  variants={fadeUp(reduce)}
                  className="grid grid-cols-2 gap-2"
                >
                  <label className={`gold-choice text-[0.68rem] ${script}`}>
                    <input
                      type="radio"
                      name="attendance"
                      checked={attendance === "yes"}
                      onChange={() => setAttendance("yes")}
                    />
                    {text.attend}
                  </label>
                  <label className={`gold-choice text-[0.68rem] ${script}`}>
                    <input
                      type="radio"
                      name="attendance"
                      checked={attendance === "no"}
                      onChange={() => setAttendance("no")}
                    />
                    {text.decline}
                  </label>
                </motion.div>
                <motion.div
                  variants={fadeUp(reduce)}
                  className="grid grid-cols-2 gap-2"
                >
                  <label className={`gold-choice items-start text-[0.62rem] leading-snug ${script}`}>
                    <input
                      type="radio"
                      name="side"
                      checked={side === "groom"}
                      onChange={() => setSide("groom")}
                    />
                    {text.groomSide}
                  </label>
                  <label className={`gold-choice items-start text-[0.62rem] leading-snug ${script}`}>
                    <input
                      type="radio"
                      name="side"
                      checked={side === "bride"}
                      onChange={() => setSide("bride")}
                    />
                    {text.brideSide}
                  </label>
                </motion.div>
                <motion.div
                  variants={fadeUp(reduce)}
                  className="grid grid-cols-2 gap-2"
                >
                  <label className={`block text-xs ${script}`}>
                    {text.adults}
                    <select className="gold-field mt-1 !py-1.5" name="adults" defaultValue="1">
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4+">4+</option>
                    </select>
                  </label>
                  <label className={`block text-xs ${script}`}>
                    {text.children}
                    <select className="gold-field mt-1 !py-1.5" name="children" defaultValue="0">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3+">3+</option>
                    </select>
                  </label>
                </motion.div>
                <motion.label variants={fadeUp(reduce)} className={`block text-xs ${script}`}>
                  {text.phone}
                  <input className="gold-field mt-1 !py-1.5" name="phone" />
                </motion.label>
                <motion.label variants={fadeUp(reduce)} className={`block text-xs ${script}`}>
                  {text.wishes}
                  <textarea
                    className="gold-field mt-1 min-h-[3.1rem] resize-none !py-1.5"
                    name="wishes"
                  />
                </motion.label>
                <motion.button
                  variants={fadeUp(reduce)}
                  type="submit"
                  className={`mailbox-button w-full text-sm ${script}`}
                >
                  {text.send}
                </motion.button>
              </motion.form>
            )}
          </motion.div>
        </section>
      </motion.div>
    </article>
  );
}
