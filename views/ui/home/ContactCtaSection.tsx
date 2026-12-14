"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/views/components/button/ButtonComponent";
import { Container } from "@/views/components/container/Container";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { ShimmerText } from "@/views/components/text/ShimmerText";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { images } from "@/values/images";
import { strings } from "@/values/strings";

const actionsRise =
  "translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

const headlineClass =
  "text-[36px] font-bold not-italic leading-[1.05] tracking-[-0.02em] md:text-[36px] md:leading-[1.05] lg:text-[64px] lg:font-bold lg:leading-[65.28px] lg:tracking-[-2.56px]";

export default function ContactCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const resetTimer = useRef<number | null>(null);
  const [actionsReady, setActionsReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const pointerDownRef = useRef(false);
  const copyPose = hovered || focused;

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  async function copyEmail() {
    const email = strings.contactCta.email;
    let didCopy = false;

    try {
      await navigator.clipboard.writeText(email);
      didCopy = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      didCopy = document.execCommand("copy");
      field.remove();
    }

    if (!didCopy) return;

    setCopied(true);
    setAnnouncement(strings.contactCta.emailCopied);
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setCopied(false);
      setAnnouncement("");
    }, 2500);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-cta-heading"
      className="relative overflow-hidden bg-cta-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[420px] w-[min(720px,90vw)] animate-cta-glow bg-[radial-gradient(ellipse_at_center,rgb(255_201_77/0.14),transparent_68%)] motion-reduce:animate-none" />
      </div>

      <Container className="relative py-20 lg:py-[120px]">
        <div className="mx-auto flex w-full max-w-[720px] flex-col items-center">
          <Text
            as="h2"
            id="contact-cta-heading"
            variant="display"
            color="white"
            align="center"
            balance={false}
            aria-label={`${strings.contactCta.headlineLineOne} ${strings.contactCta.headlineLineTwo}`}
            className={headlineClass}
          >
            <ShimmerText
              lines={[
                strings.contactCta.headlineLineOne,
                strings.contactCta.headlineLineTwo,
              ]}
              viewportRef={sectionRef}
              onRevealComplete={() => setActionsReady(true)}
            />
          </Text>

          <div
            inert={actionsReady ? undefined : true}
            className={cn(
              "mt-10 flex w-full max-w-[290px] flex-col items-center gap-4 sm:max-w-none sm:flex-row sm:justify-center",
              actionsReady ? "pointer-events-auto" : "pointer-events-none",
              actionsRise,
              actionsReady && "translate-y-0 opacity-100"
            )}
          >
            <Button
              href="/contact-us"
              variant="primary"
              size="lg"
              withArrow
              className="w-full hover:bg-brand-yellow-hover hover:text-brand-navy focus-visible:outline-brand-yellow sm:w-auto"
            >
              {strings.contactCta.letsTalk}
            </Button>
            <Button
              variant="outline-inverse"
              size="lg"
              uppercase={false}
              aria-label={strings.contactCta.copyEmailLabel}
              onClick={copyEmail}
              onMouseDown={() => {
                pointerDownRef.current = true;
                setFocused(false);
              }}
              onMouseUp={() => {
                pointerDownRef.current = false;
              }}
              onMouseEnter={() => {
                setHovered(true);
              }}
              onMouseLeave={() => {
                setHovered(false);
              }}
              onFocus={() => {
                if (!pointerDownRef.current) setFocused(true);
              }}
              onBlur={() => {
                pointerDownRef.current = false;
                setFocused(false);
              }}
              className="relative h-[56px] w-[290px] max-w-full min-w-0 overflow-hidden border border-white/30 bg-transparent px-6 font-normal normal-case tracking-normal text-white hover:border-white/30 hover:bg-transparent hover:text-white focus-visible:outline-brand-yellow"
            >
              <span
                className={cn(
                  "pointer-events-none absolute inset-0 flex items-center justify-center whitespace-nowrap font-sans text-[17px] font-medium not-italic leading-[20.4px] tracking-normal text-white transition-transform duration-300 ease-out motion-reduce:transition-none",
                  copyPose && "-translate-y-full",
                  copied && "opacity-0"
                )}
              >
                {strings.contactCta.email}
              </span>
              <span
                className={cn(
                  "pointer-events-none absolute inset-0 flex translate-y-full items-center justify-center gap-2 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-transform duration-300 ease-out motion-reduce:transition-none",
                  copyPose && "translate-y-0",
                  copied && "opacity-0"
                )}
              >
                <SvgIcon src={images.copy} className="h-4 w-4" />
                {strings.contactCta.copyEmail}
              </span>
              <span
                className={cn(
                  "pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.12em] text-brand-yellow",
                  copied
                    ? "animate-cta-copied-in opacity-100 motion-reduce:animate-none"
                    : "opacity-0"
                )}
              >
                <SvgIcon src={images.copy} className="h-4 w-4" />
                {strings.contactCta.copied}
              </span>
            </Button>
          </div>
        </div>
      </Container>

      <Text
        as="p"
        variant="caption"
        className="sr-only"
        role="status"
        aria-live="polite"
      >
        {announcement}
      </Text>
    </section>
  );
}
