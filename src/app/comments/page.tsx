import type { Metadata } from "next";
import Link from "next/link";
import CommentForm from "@/components/comments/CommentForm";

export const metadata: Metadata = {
  title: "Share a Memory — A Life in Reel",
  description:
    "Share a memory, reflection, or message for Inampudi Arjuna Rao — in any language.",
};

export default function CommentsPage() {
  return (
    <main className="relative min-h-screen bg-cinema-black chapter-section overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.03] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-12 md:py-16 lg:py-20">
        <header className="text-center mb-10 md:mb-14">
          <Link
            href="/"
            className="inline-block font-inter text-[9px] tracking-[0.55em] uppercase text-gold/50 hover:text-gold/80 transition-colors mb-6"
          >
            A Life in Reel
          </Link>
          <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-paper leading-tight">
            A Message to Him
          </h1>
          <p className="mt-4 font-inter text-paper/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            If you would like to share any memories with him — a story from the
            industry, a moment you remember, or simply a word of thanks — you
            are welcome to write here in Telugu, English, or any language that
            feels natural to you.
          </p>
          <p className="mt-3 font-inter text-paper/45 text-xs md:text-sm max-w-xl mx-auto leading-relaxed italic">
            Your words will be passed on to his family.
          </p>
        </header>

        <CommentForm />
      </div>
    </main>
  );
}
