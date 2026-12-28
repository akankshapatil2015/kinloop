import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

/** Going back is navigation, so it is a link: it works with middle-click and the URL shows. */
export default function BackLink({ href, className = '' }: { href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-white/75 hover:text-white ${className}`}
    >
      <ChevronLeft size={17} aria-hidden />
      Back
    </Link>
  );
}
