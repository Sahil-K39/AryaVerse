import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  showTagline?: boolean;
  taglineClassName?: string;
};

export function BrandLogo({
  className,
  imageClassName,
  showTagline = true,
  taglineClassName,
}: BrandLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/adspark-logo.svg"
        alt="AdSpark logo"
        width={180}
        height={56}
        priority
        className={cn("h-auto w-[154px] sm:w-[172px]", imageClassName)}
      />

      {showTagline ? (
        <p
          className={cn(
            "hidden max-w-[220px] text-sm leading-6 text-slate-600 md:block",
            taglineClassName,
          )}
        >
          AI campaign engine for small business growth
        </p>
      ) : null}
    </div>
  );
}
