import { Text } from "@/views/components/text/TextComponent";
import { Image } from "@/views/components/image/ImageComponent";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { cn } from "@/views/lib/cn";
import { images } from "@/values/images";
import Link from "next/link";

export type CaseStudyCardProps = {
  title: string;
  image: string;
  href: string;
  industry: string;
  logo?: string;
  logoAlt?: string;
  className?: string;
  onNavigate?: () => void;
};

export function CaseStudyCard({
  title,
  image,
  href,
  industry,
  logo,
  logoAlt = "",
  className,
  onNavigate,
}: CaseStudyCardProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group flex h-full min-h-[360px] w-full flex-col overflow-hidden no-underline",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow",
        className
      )}
    >
      <div className="relative h-[45%] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="272px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col bg-brand-navy p-[18px]">
        {logo ? (
          <span className="flex h-8 w-[120px] items-center justify-center bg-white">
            <Image
              src={logo}
              alt={logoAlt}
              width={96}
              height={20}
              unoptimized={logo.endsWith(".svg")}
              className="h-5 w-auto max-w-[96px] object-contain"
            />
          </span>
        ) : null}
        <Text
          as="p"
          variant="body"
          size={16}
          weight="regular"
          color="white"
          uppercase={false}
          lineClamp={3}
          className="mt-4 font-body text-[16px] font-normal leading-[1.35] md:text-[16px] md:leading-[1.35] lg:text-[16px] lg:leading-[1.35]"
        >
          {title}
        </Text>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <Text
            as="span"
            variant="body-sm"
            size={14}
            weight="regular"
            color="footer"
            uppercase={false}
            className="font-body text-[14px] font-normal leading-[18.2px]"
          >
            {industry}
          </Text>
          <span className="inline-flex shrink-0 items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-yellow">
            Read
            <SvgIcon
              src={images.rightArrowDotted}
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
