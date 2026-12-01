import Image from "next/image";
import Link from "next/link";

type RelatedNoteCardProps = {
  href: string;
  title: string;
  description: string;
  image: string;
  sourceLabel: string;
};

export function RelatedNoteCard({
  href,
  title,
  description,
  image,
  sourceLabel,
}: RelatedNoteCardProps) {
  return (
    <Link
      href={href}
      transitionTypes={["nav-forward"]}
      className="not-prose group my-7 flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 text-foreground no-underline transition duration-200 hover:-translate-y-px hover:border-accent/40 hover:bg-tint focus-visible:outline-2 focus-visible:outline-accent sm:gap-5"
    >
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-xs font-semibold leading-snug text-accent">Related data note</span>
        <span className="text-base font-semibold leading-snug text-foreground">{title}</span>
        <span className="text-sm leading-snug text-muted">{description}</span>
        <span className="mt-0.5 text-xs leading-snug text-muted">{sourceLabel} <span aria-hidden>·</span> Data note</span>
      </span>
      <Image
        src={image}
        alt=""
        width={104}
        height={72}
        sizes="104px"
        className="h-16 w-[4.75rem] shrink-0 rounded-xl object-cover sm:h-[4.5rem] sm:w-[6.5rem]"
      />
    </Link>
  );
}
