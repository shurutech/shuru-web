import Image from "next/image";
import { Button } from "@/views/components/button/ButtonComponent";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { images } from "@/values/images";
import { leaders, whoWeAreCta, type Leader } from "./data";
import { delay, riseClass } from "./reveal";

function LeaderCard({ leader }: { leader: Leader }) {
  const large = leader.size === "large";

  return (
    <article className="group">
      <div
        className={cn(
          "relative overflow-hidden bg-insights-thumb",
          large ? "aspect-[4/3]" : "aspect-[4/5]"
        )}
      >
        <Image
          src={leader.photo}
          alt={leader.name}
          fill
          sizes={
            large
              ? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1024px) 250px, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Text
            as="p"
            variant="h5"
            size={large ? 20 : 18}
            balance={false}
            className="leading-[1.25]"
          >
            {leader.name}
          </Text>
          <Text variant="body-sm" size={14} className="mt-1 leading-[1.4]">
            {leader.role}
          </Text>
        </div>
        {leader.linkedin ? (
          <Button
            href={leader.linkedin}
            variant="icon"
            size="sm"
            aria-label={`${leader.name} on LinkedIn (opens in a new tab)`}
            className="-mr-2 -mt-1.5 shrink-0 text-navy/60 hover:bg-transparent hover:text-teal focus-visible:text-teal focus-visible:outline-teal group-hover:text-teal motion-reduce:transition-none"
          >
            <SvgIcon src={images.menuLinkedin} className="h-5 w-5" />
          </Button>
        ) : null}
      </div>
    </article>
  );
}

export function WhoWeArePanel({ revealed }: { revealed: boolean }) {
  return (
    <div>
      <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-6">
        {leaders.map((leader, index) => (
          <li
            key={leader.name}
            className={riseClass(
              revealed,
              leader.size === "large" ? "lg:col-span-3" : "lg:col-span-2"
            )}
            style={delay(index * 60)}
          >
            <LeaderCard leader={leader} />
          </li>
        ))}
      </ul>

      <div
        className={riseClass(revealed, "mt-12")}
        style={delay(leaders.length * 60)}
      >
        <Button href={whoWeAreCta.href} variant="outline" withArrow>
          {whoWeAreCta.label}
        </Button>
      </div>
    </div>
  );
}
