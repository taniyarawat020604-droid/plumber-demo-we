import clsx from "clsx";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={clsx("h-8 w-8", className)}
      aria-hidden="true"
    >
      <path
        d="M16 3C16 3 7 14.5 7 20.5C7 25.194 11.03 29 16 29C20.97 29 25 25.194 25 20.5C25 14.5 16 3 16 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 21.5C11.5 24 13.5 25.8 16 25.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PipeElbow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 4V28C4 36.8366 11.1634 44 20 44H44"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
    </svg>
  );
}
