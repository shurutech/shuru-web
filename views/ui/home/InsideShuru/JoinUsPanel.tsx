import Image from "next/image";
import { Quote } from "lucide-react";
import { Button } from "@/views/components/button/ButtonComponent";
import { CardContainer } from "@/views/components/container/CardContainer";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import {
  joinUsCta,
  joinUsHighlight,
  joinUsQuote,
  perks,
  teamPhoto,
} from "./data";
import { delay, riseClass, slideClass } from "./reveal";
import { images } from "@/values/images";

const PHOTO_MS = 600;
const NAVY = "#0B1A3F";

export function JoinUsPanel({ revealed }: { revealed: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65fr_35fr]">
      <div className="flex min-w-0 flex-col gap-6">
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden bg-insights-thumb transition-[opacity,transform] duration-[600ms] ease-out motion-reduce:transform-none motion-reduce:transition-none",
            revealed
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 opacity-0 lg:translate-y-0 lg:scale-[1.04]"
          )}
        >
            <Image
              src={images.insideShuruSectionTeam}
              alt={teamPhoto.alt}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
        </div>

        <div className={riseClass(revealed)} style={delay(PHOTO_MS / 2)}>
          <CardContainer
            as="figure"
            variant="bordered"
            padding="lg"
            className="m-0 gap-0 border-solid hover:border-border-grey"
          >
            <Quote
              aria-hidden="true"
              className="h-7 w-7 fill-teal text-teal"
              strokeWidth={1.5}
            />
            <Text
              as="blockquote"
              variant="quote"
              color="navy"
              weight="semibold"
              className="mt-4 font-heading"
            >
              {joinUsQuote.text}
            </Text>
            <Text
              as="figcaption"
              variant="caption"
              size={12}
              weight="semibold"
              uppercase
              className="mt-4 tracking-[0.14em]"
            >
              {joinUsQuote.attribution}
            </Text>
          </CardContainer>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {perks.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className={slideClass(revealed)}
              style={delay(PHOTO_MS + index * 80)}
            >
              <CardContainer padding="md" className="gap-0 bg-navy">
                <Icon
                  aria-hidden="true"
                  className="h-6 w-6 text-teal-light"
                  strokeWidth={1.5}
                />
                <Text
                  as="h4"
                  variant="h5"
                  size={18}
                  color="white"
                  className="mt-4"
                >
                  {title}
                </Text>
                <Text size={14} color="footer" className="mt-2">
                  {text}
                </Text>
              </CardContainer>
            </li>
          ))}
        </ul>

        <div
          className={slideClass(revealed)}
          style={delay(PHOTO_MS + perks.length * 80)}
        >
          <CardContainer padding="md" className="gap-0 bg-yellow">
            <Text variant="h5" as="p" size={18} balance={false}>
              {joinUsHighlight}
            </Text>
          </CardContainer>
        </div>

        <div
          className={slideClass(revealed, "pt-2")}
          style={delay(PHOTO_MS + (perks.length + 1) * 80)}
        >
          <Button
            href={joinUsCta.href}
            variant="link"
            color={NAVY}
            className="text-[13px] underline decoration-2 underline-offset-[6px] focus-visible:outline-navy"
          >
            {joinUsCta.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
