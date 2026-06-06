"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

const COMMENT_MAX = 2000;
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export default function CommentForm() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    if (!ACCESS_KEY) {
      setStatus("error");
      setErrorMessage("The form is not set up yet. Please try again later.");
      return;
    }

    const form = event.currentTarget;
    const website = (form.elements.namedItem("website") as HTMLInputElement)?.value ?? "";

    if (website.trim().length > 0) {
      setName("");
      setComment("");
      setStatus("success");
      return;
    }

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `A Life in Reel — memory from ${trimmedName}`,
          from_name: "A Life in Reel",
          name: trimmedName,
          message: trimmedComment,
          botcheck: false,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setName("");
      setComment("");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div className="relative z-10 w-full max-w-2xl mx-auto">
      <div className="relative rounded-sm border border-gold/15 bg-cinema-mid/60 p-6 md:p-10 shadow-2xl">
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/45 pointer-events-none" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/45 pointer-events-none" />
        <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/45 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/45 pointer-events-none" />

        {status === "success" ? (
          <div className="text-center py-6 md:py-10">
            <p className="font-playfair text-2xl md:text-3xl text-gold">Thank you</p>
            <p className="mt-3 font-inter text-paper/70 text-sm md:text-base leading-relaxed max-w-md mx-auto">
              Your message has been sent. Thank you for taking a moment to share
              a memory with him.
            </p>
            <Link
              href="/"
              className="inline-block mt-8 font-inter text-xs tracking-[0.35em] uppercase text-gold/80 hover:text-gold transition-colors"
            >
              Back to the story
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="comment-name"
                className="block font-inter text-[10px] tracking-[0.4em] uppercase text-gold/60 mb-2"
              >
                Your name
              </label>
              <input
                id="comment-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={status === "submitting"}
                autoComplete="name"
                className="w-full rounded-sm border border-white/10 bg-cinema-black/80 px-4 py-3 font-inter text-paper placeholder:text-cinema-gray/40 focus:border-gold/40 focus:outline-none transition-colors disabled:opacity-60"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label
                htmlFor="comment-message"
                className="block font-inter text-[10px] tracking-[0.4em] uppercase text-gold/60 mb-2"
              >
                Your memory
              </label>
              <textarea
                id="comment-message"
                name="comment"
                required
                minLength={10}
                maxLength={COMMENT_MAX}
                rows={6}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                disabled={status === "submitting"}
                className="w-full resize-y min-h-[160px] rounded-sm border border-white/10 bg-cinema-black/80 px-4 py-3 font-inter text-paper placeholder:text-cinema-gray/40 focus:border-gold/40 focus:outline-none transition-colors disabled:opacity-60"
                placeholder="Write in any language — a memory, a story, or a few words you would have liked to say to him..."
              />
              <p className="mt-2 font-inter text-[10px] text-cinema-gray/50 text-right">
                {comment.length}/{COMMENT_MAX}
              </p>
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0 pointer-events-none"
            />

            {status === "error" && errorMessage && (
              <p
                role="alert"
                className="rounded-sm border border-red-500/30 bg-red-950/30 px-4 py-3 font-inter text-sm text-red-200/90"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <Link
                href="/"
                className="font-inter text-[10px] tracking-[0.35em] uppercase text-cinema-gray/60 hover:text-gold/80 transition-colors text-center sm:text-left"
              >
                Back to the story
              </Link>
              <button
                type="submit"
                disabled={status === "submitting"}
                className={cn(
                  "inline-flex items-center justify-center rounded-sm border border-gold/50 bg-gold/10 px-8 py-3",
                  "font-inter text-[10px] tracking-[0.4em] uppercase text-gold",
                  "hover:bg-gold/20 hover:border-gold/70 transition-colors",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                {status === "submitting" ? "Sending..." : "Send your message"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
