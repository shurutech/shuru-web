import { Button } from "@/views/components/button/ButtonComponent";
import { CardContainer } from "@/views/components/container/CardContainer";
import { Text } from "@/views/components/text/TextComponent";
import { howWeWorkCta, howWeWorkHeading, workPrinciples } from "./data";
import { delay, riseClass } from "./reveal";

export function HowWeWorkPanel({ revealed }: { revealed: boolean }) {
  return (
    <div>
      <Text
        as="p"
        variant="h3"
        className={riseClass(revealed, "max-w-[560px]")}
      >
        {howWeWorkHeading}
      </Text>

      <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-2">
        {workPrinciples.map(({ icon: Icon, title, lead, detail }, index) => (
          <li
            key={title}
            className={riseClass(revealed)}
            style={delay(80 + index * 80)}
          >
            <CardContainer
              as="article"
              variant="bordered"
              padding="lg"
              className="h-full gap-0 border-solid transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-teal motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Icon
                aria-hidden="true"
                className="h-7 w-7 text-teal"
                strokeWidth={1.5}
              />
              <Text as="h4" variant="h5" className="mt-5">
                {title}
              </Text>
              <Text size={15} weight="medium" color="navy" className="mt-3">
                {lead}
              </Text>
              <Text variant="body-sm" size={14} className="mt-2">
                {detail}
              </Text>
            </CardContainer>
          </li>
        ))}
      </ul>

      <div
        className={riseClass(revealed, "mt-12")}
        style={delay(80 + workPrinciples.length * 80)}
      >
        <Button href={howWeWorkCta.href} variant="outline" withArrow>
          {howWeWorkCta.label}
        </Button>
      </div>
    </div>
  );
}
