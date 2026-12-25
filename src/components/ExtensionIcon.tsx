import { FileSpreadsheet, Globe2, TrendingUp } from "lucide-react";
import { useId } from "react";
import type { RegistryEntry } from "../data/registry";

export type ExtensionIconSize = "sm" | "md" | "lg";

interface ExtensionIconProps {
  slug: string;
  species?: RegistryEntry["species"];
  size?: ExtensionIconSize;
  className?: string;
}

const BOX_SIZE: Record<ExtensionIconSize, string> = {
  sm: "h-9 w-9 rounded-[9px]",
  md: "h-11 w-11 rounded-[11px]",
  lg: "h-14 w-14 rounded-[14px]",
};

const GLYPH_SIZE: Record<ExtensionIconSize, string> = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const LIGHT_TILE =
  "border border-[var(--tone-border)] bg-[#ffffff] shadow-[var(--tone-shadow-xs)]";

const SOLID_TILE =
  "border border-black/8 shadow-[var(--tone-shadow-xs)] dark:border-white/12";

function FeishuLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      {/* Upper wing (official ByteDance IconPark new-lark coordinates) */}
      <path
        d="M11.6 7h16c3.26 2.94 5.25 7.7 6 10l-6.6 7c-4-8-11.78-13.32-15.4-17Z"
        fill="#00D6B9"
      />
      {/* Main right blue wing */}
      <path
        d="M17 29c4 0 8-2.07 11-5.59C36 14 41.42 16.82 44 18c-5.5 3-3.5 11.62-11 18-4.62 3.93-9.51 5.01-14 5-6.48-.02-12.14-3.24-15-5.59V17c3.6 5.2 9.4 10.6 13 12Z"
        fill="#3370FF"
      />
      {/* Front teal swoop overlapping left-to-center */}
      <path
        d="M4 17v18.41c2.86 2.35 8.52 5.57 15 5.59 4.49.01 9.38-1.07 14-5 .8-.68 1.5-1.36 2.1-2.06-4.2 1.84-9.3 1.56-14.4-1.02C13.6 29.3 7.5 22.8 4 17Z"
        fill="#00D6B9"
      />
      {/* Deep blue overlap crease */}
      <path
        d="M17 29c2.5 1.8 5.2 3.2 8.1 3.9 3.6.9 7.2.7 10-.96-.6.7-1.3 1.38-2.1 2.06-4.62 3.93-9.51 5.01-14 5-2.6-.01-5.1-.54-7.4-1.36 2.1-1.9 4.1-5 5.4-8.64Z"
        fill="#1456F0"
      />
    </svg>
  );
}

function DingTalkLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M573.7 252.5C422.5 197.4 201.3 96.7 201.3 96.7c-15.7-4.1-17.9 11.1-17.9 11.1c-5 61.1 33.6 160.5 53.6 182.8c19.9 22.3 319.1 113.7 319.1 113.7S326 357.9 270.5 341.9c-55.6-16-37.9 17.8-37.9 17.8c11.4 61.7 64.9 131.8 107.2 138.4c42.2 6.6 220.1 4 220.1 4s-35.5 4.1-93.2 11.9c-42.7 5.8-97 12.5-111.1 17.8c-33.1 12.5 24 62.6 24 62.6c84.7 76.8 129.7 50.5 129.7 50.5c33.3-10.7 61.4-18.5 85.2-24.2L565 743.1h84.6L603 928l205.3-271.9H700.8l22.3-38.7c.3.5.4.8.4.8S799.8 496.1 829 433.8l.6-1h-.1c5-10.8 8.6-19.7 10-25.8c17-71.3-114.5-99.4-265.8-154.5"
      />
    </svg>
  );
}

function WeChatLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M690.1 377.4c5.9 0 11.8.2 17.6.5c-24.4-128.7-158.3-227.1-319.9-227.1C209 150.8 64 271.4 64 420.2c0 81.1 43.6 154.2 111.9 203.6a21.5 21.5 0 0 1 9.1 17.6c0 2.4-.5 4.6-1.1 6.9c-5.5 20.3-14.2 52.8-14.6 54.3c-.7 2.6-1.7 5.2-1.7 7.9c0 5.9 4.8 10.8 10.8 10.8c2.3 0 4.2-.9 6.2-2l70.9-40.9c5.3-3.1 11-5 17.2-5c3.2 0 6.4.5 9.5 1.4c33.1 9.5 68.8 14.8 105.7 14.8c6 0 11.9-.1 17.8-.4c-7.1-21-10.9-43.1-10.9-66c0-135.8 132.2-245.8 295.3-245.8m-194.3-86.5c23.8 0 43.2 19.3 43.2 43.1s-19.3 43.1-43.2 43.1c-23.8 0-43.2-19.3-43.2-43.1s19.4-43.1 43.2-43.1m-215.9 86.2c-23.8 0-43.2-19.3-43.2-43.1s19.3-43.1 43.2-43.1s43.2 19.3 43.2 43.1s-19.4 43.1-43.2 43.1m586.8 415.6c56.9-41.2 93.2-102 93.2-169.7c0-124-120.8-224.5-269.9-224.5c-149 0-269.9 100.5-269.9 224.5S540.9 847.5 690 847.5c30.8 0 60.6-4.4 88.1-12.3c2.6-.8 5.2-1.2 7.9-1.2c5.2 0 9.9 1.6 14.3 4.1l59.1 34c1.7 1 3.3 1.7 5.2 1.7a9 9 0 0 0 6.4-2.6a9 9 0 0 0 2.6-6.4c0-2.2-.9-4.4-1.4-6.6c-.3-1.2-7.6-28.3-12.2-45.3c-.5-1.9-.9-3.8-.9-5.7c.1-5.9 3.1-11.2 7.6-14.5M600.2 587.2c-19.9 0-36-16.1-36-35.9s16.1-35.9 36-35.9s36 16.1 36 35.9s-16.2 35.9-36 35.9m179.9 0c-19.9 0-36-16.1-36-35.9s16.1-35.9 36-35.9s36 16.1 36 35.9a36.08 36.08 0 0 1-36 35.9"
      />
    </svg>
  );
}

function SlackLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#E01E5A"
        d="M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z"
      />
      <path
        fill="#36C5F0"
        d="M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z"
      />
      <path
        fill="#2EB67D"
        d="M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z"
      />
      <path
        fill="#ECB22E"
        d="M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z"
      />
    </svg>
  );
}

function NotionLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 256 268" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188"
      />
      <path
        fill="#111111"
        d="M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z"
      />
    </svg>
  );
}

function ConfluenceLogo({ className }: { className: string }) {
  const uid = useId();
  const g1 = `${uid}-c1`;
  const g2 = `${uid}-c2`;
  return (
    <svg viewBox="0 0 256 246" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={g1} x1="99.14%" x2="33.859%" y1="112.708%" y2="37.755%">
          <stop offset="18%" stopColor="#0052CC" />
          <stop offset="100%" stopColor="#2684FF" />
        </linearGradient>
        <linearGradient id={g2} x1=".926%" x2="66.18%" y1="-12.582%" y2="62.306%">
          <stop offset="18%" stopColor="#0052CC" />
          <stop offset="100%" stopColor="#2684FF" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${g1})`}
        d="M9.26 187.33c-2.64 4.307-5.607 9.305-8.126 13.287a8.127 8.127 0 0 0 2.722 11.052l52.823 32.507a8.127 8.127 0 0 0 11.256-2.763c2.113-3.536 4.835-8.127 7.801-13.044c20.926-34.538 41.974-30.312 79.925-12.19l52.376 24.908a8.127 8.127 0 0 0 10.93-4.063l25.152-56.886a8.127 8.127 0 0 0-4.063-10.646c-11.052-5.201-33.034-15.562-52.823-25.111c-71.189-34.579-131.691-32.344-177.972 42.949"
      />
      <path
        fill={`url(#${g2})`}
        d="M246.115 58.232c2.641-4.307 5.607-9.305 8.127-13.287a8.127 8.127 0 0 0-2.723-11.052L198.696 1.386a8.127 8.127 0 0 0-11.58 2.682c-2.113 3.535-4.835 8.127-7.802 13.043c-20.926 34.538-41.974 30.313-79.925 12.19L47.176 4.515a8.127 8.127 0 0 0-10.93 4.063L11.093 65.465a8.127 8.127 0 0 0 4.063 10.645c11.052 5.202 33.035 15.563 52.823 25.112c71.351 34.538 131.854 32.222 178.135-42.99"
      />
    </svg>
  );
}

function DiscordLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 256 199" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M216.856 16.597A208.5 208.5 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046q-29.538-4.442-58.533 0c-1.832-4.4-4.55-9.933-6.846-14.046a207.8 207.8 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161 161 0 0 0 79.735 175.3a136.4 136.4 0 0 1-21.846-10.632a109 109 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a132 132 0 0 0 5.355 4.237a136 136 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848c21.142-6.58 42.646-16.637 64.815-33.213c5.316-56.288-9.08-105.09-38.056-148.36M85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2s23.236 11.804 23.015 26.2c.02 14.375-10.148 26.18-23.015 26.18m85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2c0 14.375-10.148 26.18-23.015 26.18"
      />
    </svg>
  );
}

function TeamsLogo({ className }: { className: string }) {
  const uid = useId();
  const gradId = `${uid}-teams`;
  return (
    <svg viewBox="0 0 256 239" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="17.372%" x2="82.628%" y1="-6.51%" y2="106.51%">
          <stop offset="0%" stopColor="#5A62C3" />
          <stop offset="50%" stopColor="#4D55BD" />
          <stop offset="100%" stopColor="#3940AB" />
        </linearGradient>
      </defs>
      <path
        fill="#5059C9"
        d="M178.563 89.302h66.125c6.248 0 11.312 5.065 11.312 11.312v60.231c0 22.96-18.613 41.574-41.573 41.574h-.197c-22.96.003-41.576-18.607-41.579-41.568V95.215a5.91 5.91 0 0 1 5.912-5.913"
      />
      <circle cx="223.256" cy="50.605" r="26.791" fill="#5059C9" />
      <circle cx="139.907" cy="38.698" r="38.698" fill="#7B83EB" />
      <path
        fill="#7B83EB"
        d="M191.506 89.302H82.355c-6.173.153-11.056 5.276-10.913 11.449v68.697c-.862 37.044 28.445 67.785 65.488 68.692c37.043-.907 66.35-31.648 65.489-68.692v-68.697c.143-6.173-4.74-11.296-10.913-11.449"
      />
      <path
        fill={`url(#${gradId})`}
        d="M10.913 53.581h109.15c6.028 0 10.914 4.886 10.914 10.913v109.151c0 6.027-4.886 10.913-10.913 10.913H10.913C4.886 184.558 0 179.672 0 173.645V64.495C0 58.466 4.886 53.58 10.913 53.58"
      />
      <path fill="#ffffff" d="M94.208 95.125h-21.82v59.416H58.487V95.125H36.769V83.599h57.439z" />
    </svg>
  );
}

function TelegramLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M44.94 126.648q55.98-24.384 74.64-32.152c35.56-14.786 42.94-17.354 47.76-17.441c1.06-.017 3.42.245 4.96 1.49c1.28 1.05 1.64 2.47 1.82 3.467c.16.996.38 3.266.2 5.038c-1.92 20.24-10.26 69.356-14.5 92.026c-1.78 9.592-5.32 12.808-8.74 13.122c-7.44.684-13.08-4.912-20.28-9.63c-11.26-7.386-17.62-11.982-28.56-19.188c-12.64-8.328-4.44-12.906 2.76-20.386c1.88-1.958 34.64-31.748 35.26-34.45c.08-.338.16-1.598-.6-2.262c-.74-.666-1.84-.438-2.64-.258c-1.14.256-19.12 12.152-54 35.686c-5.1 3.508-9.72 5.218-13.88 5.128c-4.56-.098-13.36-2.584-19.9-4.708c-8-2.606-14.38-3.984-13.82-8.41c.28-2.304 3.46-4.662 9.52-7.072"
      />
    </svg>
  );
}

function WhatsAppLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 256 258" fill="none" aria-hidden="true" className={className}>
      <path
        fill="#ffffff"
        d="M128.536 18C67.4 18 17.8 67.5 17.78 128.6c-.006 19.6 5.1 38.7 14.8 55.6l-15.7 57.5 58.9-15.4c16.2 8.8 34.4 13.5 52.8 13.5h.05c61.1 0 110.8-49.7 110.8-110.8C239.4 67.6 189.7 18 128.536 18Zm0 202.8h-.04c-16.5-.01-32.7-4.4-46.9-12.8l-3.4-2-34.9 9.1 9.3-34-2.2-3.5c-9.2-14.6-14.1-31.6-14.1-49 0-50.8 41.4-92.1 92.2-92.1 24.6.01 47.8 9.6 65.1 27 17.4 17.4 27 40.5 27 65.2-.02 50.8-41.4 92.1-92.16 92.1Z"
      />
      <path
        fill="#ffffff"
        d="M100.6 80.5c-2.1-4.6-4.3-4.7-6.2-4.8-1.6-.07-3.5-.06-5.3-.06-1.8 0-4.8.7-7.4 3.5-2.5 2.8-9.7 9.5-9.7 23.1s9.9 26.8 11.3 28.6c1.4 1.8 19.2 30.7 47.3 41.8 23.4 9.2 28.2 7.4 33.2 6.9 5.1-.5 16.4-6.7 18.7-13.2 2.3-6.5 2.3-12 1.6-13.2-.7-1.2-2.5-1.8-5.3-3.2-2.8-1.4-16.4-8.1-18.9-9-2.5-.9-4.4-1.4-6.2 1.4-1.8 2.8-7.2 9-8.8 10.9-1.6 1.9-3.2 2.1-6 .7-2.8-1.4-11.7-4.3-22.3-13.7-8.2-7.3-13.8-16.4-15.4-19.2-1.6-2.8-.2-4.3 1.2-5.6 1.2-1.2 2.8-3.2 4.2-4.9 1.4-1.6 1.8-2.8 2.8-4.6.9-1.8.5-3.5-.2-4.9-.7-1.4-6.1-15.1-8.5-20.6Z"
      />
    </svg>
  );
}

function ChannelBundleGlyph({ size }: { size: ExtensionIconSize }) {
  const tile = size === "lg" ? "h-4.5 w-4.5 rounded-[4px]" : size === "md" ? "h-3.5 w-3.5 rounded-[3.5px]" : "h-3 w-3 rounded-[3px]";
  const inner = size === "lg" ? "h-3 w-3" : "h-2.5 w-2.5";
  return (
    <div className="grid grid-cols-2 gap-1">
      <span className={`inline-flex items-center justify-center bg-[#0089FF] ${tile}`}>
        <DingTalkLogo className={inner} />
      </span>
      <span className={`inline-flex items-center justify-center bg-[#07C160] ${tile}`}>
        <WeChatLogo className={inner} />
      </span>
      <span className={`inline-flex items-center justify-center border border-black/8 bg-[#ffffff] ${tile}`}>
        <SlackLogo className={inner} />
      </span>
      <span className={`inline-flex items-center justify-center bg-[#26A5E4] ${tile}`}>
        <TelegramLogo className={inner} />
      </span>
    </div>
  );
}

function ThemeSwatchGlyph({
  variant,
  size,
}: {
  variant: "light" | "dark" | "slate";
  size: ExtensionIconSize;
}) {
  const pad = size === "lg" ? "p-2" : "p-1.5";
  const palette =
    variant === "dark"
      ? {
          bg: "bg-[#111114]",
          bar: "bg-[#2c2c32]",
          accent: "bg-[#ffffff]",
          line: "bg-[#3f3f46]",
        }
      : variant === "slate"
        ? {
            bg: "bg-[#1e293b]",
            bar: "bg-[#334155]",
            accent: "bg-[#38bdf8]",
            line: "bg-[#64748b]",
          }
        : {
            bg: "bg-[#ffffff]",
            bar: "bg-[#e4e4e7]",
            accent: "bg-[#09090b]",
            line: "bg-[#d4d4d8]",
          };

  return (
    <div className={`flex h-full w-full flex-col justify-between ${pad} ${palette.bg}`}>
      <div className="flex items-center gap-1">
        <span className={`h-1.5 w-1.5 rounded-full ${palette.accent}`} />
        <span className={`h-1.5 w-1.5 rounded-full ${palette.bar}`} />
      </div>
      <div className="space-y-1">
        <span className={`block h-1 w-3/4 rounded-full ${palette.line}`} />
        <span className={`block h-1 w-1/2 rounded-full ${palette.bar}`} />
      </div>
    </div>
  );
}

export function ExtensionIcon({
  slug,
  species,
  size = "md",
  className = "",
}: ExtensionIconProps) {
  const box = BOX_SIZE[size];
  const glyph = GLYPH_SIZE[size];
  const base = `inline-flex shrink-0 items-center justify-center overflow-hidden select-none ${box} ${className}`;

  switch (slug) {
    case "channel-dingtalk":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#0089FF]`}>
          <DingTalkLogo className={glyph} />
        </span>
      );

    case "ext-conn-feishu-docs":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <FeishuLogo className={glyph} />
        </span>
      );

    case "ext-conn-notion":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <NotionLogo className={glyph} />
        </span>
      );

    case "ext-conn-confluence":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <ConfluenceLogo className={glyph} />
        </span>
      );

    case "channel-slack":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <SlackLogo className={glyph} />
        </span>
      );

    case "channel-discord":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#5865F2]`}>
          <DiscordLogo className={glyph} />
        </span>
      );

    case "channel-teams":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <TeamsLogo className={glyph} />
        </span>
      );

    case "channel-telegram":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#26A5E4]`}>
          <TelegramLogo className={glyph} />
        </span>
      );

    case "channel-wechat-clawbot":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#07C160]`}>
          <WeChatLogo className={glyph} />
        </span>
      );

    case "channel-whatsapp-cloud":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#25D366]`}>
          <WhatsAppLogo className={glyph} />
        </span>
      );

    case "channel-bundle":
      return (
        <span
          aria-hidden="true"
          className={`${base} border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]`}
        >
          <ChannelBundleGlyph size={size} />
        </span>
      );

    case "ontology-trade-starter":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#006FCA] text-white`}>
          <Globe2 className={glyph} strokeWidth={1.75} />
        </span>
      );

    case "sales-crm-starter":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#157359] text-white`}>
          <TrendingUp className={glyph} strokeWidth={1.85} />
        </span>
      );

    case "trade-quote-starter":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE} bg-[#18181B] text-white`}>
          <FileSpreadsheet className={glyph} strokeWidth={1.75} />
        </span>
      );

    case "tone-light":
      return (
        <span aria-hidden="true" className={`${base} ${LIGHT_TILE}`}>
          <ThemeSwatchGlyph variant="light" size={size} />
        </span>
      );

    case "tone-dark":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE}`}>
          <ThemeSwatchGlyph variant="dark" size={size} />
        </span>
      );

    case "enterprise-slate":
      return (
        <span aria-hidden="true" className={`${base} ${SOLID_TILE}`}>
          <ThemeSwatchGlyph variant="slate" size={size} />
        </span>
      );

    default:
      return (
        <span
          aria-hidden="true"
          className={`${base} border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]`}
        >
          {species === "template" ? (
            <FileSpreadsheet className={glyph} strokeWidth={1.7} />
          ) : (
            <Globe2 className={glyph} strokeWidth={1.7} />
          )}
        </span>
      );
  }
}
