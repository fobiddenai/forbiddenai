"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const words = {
  en: {
    soon: "Coming soon. Leave your number and we’ll tell you when you can download it.",
    phone: "Mobile number",
    city: "City or town",
    send: "Tell me when it’s ready",
    sending: "Sending…",
    done: "Done. We’ll message you when Vanik is ready.",
    use: "We use your number only to tell you about Vanik.",
    privacy: "Privacy",
    phone_wrong: "Check the number. It should be a 10-digit Indian mobile number.",
    city_wrong: "Type the name of your city or town.",
    too_many_tries: "Too many requests came from your network. Try again in an hour.",
    failed: "It wasn’t sent. Check your internet and try again.",
    noScript: "Write to us at",
  },
  hindi: {
    soon: "Jald aa raha hai. Apna number dijiye, app taiyar hote hi hum batayenge.",
    phone: "Mobile number",
    city: "Sheher ya kasba",
    send: "Taiyar ho to mujhe batao",
    sending: "Bhej rahe hain…",
    done: "Ho gaya. Vanik taiyar hote hi hum aapko message karenge.",
    use: "Aapka number sirf Vanik ki khabar dene ke liye hai.",
    privacy: "Privacy",
    phone_wrong: "Number dekh lijiye. 10 ank ka Indian mobile number chahiye.",
    city_wrong: "Apne sheher ya kasbe ka naam likhiye.",
    too_many_tries: "Aapke network se bahut request aa gayi hain. Ek ghante baad koshish kijiye.",
    failed: "Nahi gaya. Internet dekh kar phir se koshish kijiye.",
    noScript: "Humein likhiye:",
  },
};

type Problem = "phone_wrong" | "city_wrong" | "too_many_tries" | "failed";

const field = "mt-2 block min-h-[3.25rem] w-full rounded-xl border border-white/30 bg-night px-4 text-lg text-ice aria-[invalid=true]:border-[#ff9b9b]";

/** Sent to our own server (core/crates/server/src/waiting.rs in the Vanik repository), which checks everything again. */
export function VanikAsk({ hindi = false }: { hindi?: boolean }) {
  const text = hindi ? words.hindi : words.en;
  const [state, setState] = useState<"ready" | "sending" | "done" | Problem>("ready");
  const problem = state === "ready" || state === "sending" || state === "done" ? undefined : state;

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    let result: "done" | Problem = "failed";
    try {
      const reply = await fetch("/api/waiting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: window.location.pathname }),
      });
      if (reply.ok) result = "done";
      else {
        const { problem: said } = await reply.json();
        if (said === "phone_wrong" || said === "city_wrong" || said === "too_many_tries") result = said;
      }
    } catch {
      // No internet, or an answer that isn't ours: "failed" says so.
    }
    setState(result);
    const wrong = result === "phone_wrong" ? "phone" : result === "city_wrong" ? "city" : undefined;
    if (wrong) form.querySelector<HTMLInputElement>(`[name=${wrong}]`)?.focus();
  }

  return (
    <div className="mt-10 max-w-3xl rounded-2xl bg-[#1b1650] px-6 py-7 text-lg md:px-8">
      {state === "done" ? (
        <p role="status" className="text-xl font-bold">{text.done}</p>
      ) : (
        <form onSubmit={send} noValidate>
          <p>{text.soon}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label>
              {text.phone}
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required className={field} aria-invalid={problem === "phone_wrong"} aria-describedby={problem === "phone_wrong" ? "ask-problem" : undefined} />
            </label>
            <label>
              {text.city}
              <input name="city" autoComplete="address-level2" maxLength={60} required className={field} aria-invalid={problem === "city_wrong"} aria-describedby={problem === "city_wrong" ? "ask-problem" : undefined} />
            </label>
          </div>
          {/* Hidden from people. Programs that fill in every field give themselves away here. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <p id="ask-problem" role="alert" className={problem ? "mt-4 text-[#ffb4b4]" : ""}>{problem ? text[problem] : null}</p>
          <button className="button button-solid mt-5" disabled={state === "sending"}>{state === "sending" ? text.sending : text.send}</button>
          <p className="mt-4 text-base text-soft">
            {text.use} <a href={`${site.url}/privacy#vanik`} className="underline underline-offset-4 hover:text-white">{text.privacy}</a>
          </p>
          <noscript><p className="mt-4">{text.noScript} <a href={`mailto:${site.email}`} className="underline">{site.email}</a></p></noscript>
        </form>
      )}
    </div>
  );
}
