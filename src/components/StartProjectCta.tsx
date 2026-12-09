import React from "react";
import { ContactButton } from "./ContactButton";
import { CtaEmail } from "./CtaEmail";

/** Closing call to action shared by the service and project pages. */
export function StartProjectCta() {
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="container-wide text-center">
        <h2 className="headline mx-auto max-w-3xl text-[clamp(2rem,6vw,4.5rem)]">
          Let&apos;s Make Something Worth Remembering.
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-8">
          <ContactButton className="border-2 border-black bg-accent px-10 py-5 text-xs uppercase tracking-[0.2em] text-black transition-all hover:-translate-y-1 hover:bg-cream">
            Start a Project
          </ContactButton>
          <CtaEmail />
        </div>
      </div>
    </section>
  );
}
