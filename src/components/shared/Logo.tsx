"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

interface LogoProps {
  variant?: "full" | "icon";
  href?: string;
  className?: string;
}

function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="24" cy="24" r="22" fill="#0d9488" fillOpacity="0.15" />
      <path
        d="M24 10 L27 22 L24 38 L21 22 Z"
        fill="#0d9488"
      />
      <circle cx="24" cy="24" r="4" fill="#0d9488" />
    </svg>
  );
}

export function Logo({ variant = "full", href = "/", className = "" }: LogoProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const content = (
    <>
      <LogoIcon className={variant === "icon" ? "w-9 h-9 flex-shrink-0" : "w-9 h-9 flex-shrink-0"} />
      {variant === "full" && (
        <span className="ml-3 text-[1.1rem] font-semibold tracking-[-0.02em] select-none">
          <span className="text-zinc-600 dark:text-zinc-400">Stuck</span>
          <span className="text-teal-600 dark:text-teal-400">NoMore</span>
        </span>
      )}
    </>
  );

  if (href) {
    if (isHome) {
      return (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`inline-flex items-center hover:opacity-90 transition-opacity cursor-pointer ${className}`}
        >
          {content}
        </button>
      );
    }
    return (
      <Link
        href={href}
        className={`inline-flex items-center hover:opacity-90 transition-opacity cursor-pointer ${className}`}
        scroll
      >
        {content}
      </Link>
    );
  }
  return <div className={`inline-flex items-center ${className}`}>{content}</div>;
}
