"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { contact, contactLinks } from "@/content/portfolio";
import { band, container, focusRing, heading, sceneBox, sceneHint } from "./ui";

const ContactEnvelope = dynamic(() => import("./PortfolioScenes").then((m) => m.ContactEnvelope));

export default function Contact() {
  // The envelope opens while any contact link is hovered or focused
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <section id="contact" aria-labelledby="contact-heading" className={`${band} bg-white/40`}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        {/* 3D first: on top on phones, on the left on desktop */}
        <div>
          <div className={sceneBox}>
            <ContactEnvelope open={open} />
          </div>
          <p className={sceneHint}>{contact.sceneHint}</p>
        </div>

        <div>
          <h2 id="contact-heading" className={heading}>
            {contact.heading}
          </h2>
          <p className="mt-6 max-w-[52ch] text-base leading-7 text-pretty text-ink/80">{contact.intro}</p>

          <ul className="mt-8 border-b border-ink/15">
            {contactLinks.map((link) => (
              <li key={link.label} className="border-t border-ink/15">
                <a
                  href={link.href}
                  onMouseEnter={show}
                  onMouseLeave={hide}
                  onFocus={show}
                  onBlur={hide}
                  className={`group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-colors ${focusRing}`}
                >
                  <span className="font-display text-3xl leading-none font-black text-ink">{link.label}</span>
                  <span className="min-w-0 text-sm break-words text-blue underline decoration-blue/30 underline-offset-4 transition-colors group-hover:text-ink group-hover:decoration-ink">
                    {link.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
