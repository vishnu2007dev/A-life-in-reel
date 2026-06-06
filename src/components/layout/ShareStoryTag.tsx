import Link from "next/link";

export default function ShareStoryTag() {
  return (
    <Link
      href="/comments"
      className="fixed top-5 right-5 md:top-6 md:right-6 z-50 rounded-sm border border-gold/25 bg-cinema-black/70 backdrop-blur-sm px-3 py-1.5 font-inter text-[9px] tracking-[0.35em] uppercase text-gold/75 hover:text-gold hover:border-gold/45 hover:bg-cinema-black/90 transition-colors"
    >
      Share a story
    </Link>
  );
}
