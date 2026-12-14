import NextImage, { type ImageProps, type StaticImageData } from "next/image";
import { cn } from "@/views/lib/cn";

const OPTIMIZED_HOSTS = new Set([
  "shurutech.com",
  "www.shurutech.com",
  "media.shurutech.ai",
  "cms.shurutech.ai",
]);

type AppImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string | StaticImageData;
  alt: string;
};

function sourceString(src: string | StaticImageData) {
  return typeof src === "string" ? src : src.src;
}

function isRemoteUri(src: string) {
  return /^https?:\/\//i.test(src);
}

function isInlineSource(src: string) {
  return src.startsWith("data:") || src.startsWith("blob:");
}

function canOptimize(src: string | StaticImageData) {
  const value = sourceString(src);
  if (!isRemoteUri(value)) return true;
  try {
    return OPTIMIZED_HOSTS.has(new URL(value).hostname);
  } catch {
    return false;
  }
}

export function Image({
  src,
  alt,
  className,
  unoptimized,
  fill,
  width,
  height,
  ...rest
}: AppImageProps) {
  if (!src) return null;

  const value = sourceString(src);

  if (isInlineSource(value)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={value}
        alt={alt}
        width={typeof width === "number" ? width : undefined}
        height={typeof height === "number" ? height : undefined}
        className={cn(fill && "absolute inset-0 h-full w-full", className)}
      />
    );
  }

  return (
    <NextImage
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={cn(className)}
      unoptimized={unoptimized ?? !canOptimize(src)}
      {...rest}
    />
  );
}

export default Image;
