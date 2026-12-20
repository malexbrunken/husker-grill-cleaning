import Link from "next/link";
import { ONLINE_SCHEDULING_ENABLED, site } from "@/lib/site";

export function SchedulingCtaLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  if (ONLINE_SCHEDULING_ENABLED) {
    return (
      <a
        className={className}
        href={site.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={site.bookingPath}>
      {children}
    </Link>
  );
}
