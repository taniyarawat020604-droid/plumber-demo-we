import { SVGProps } from "react";

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M14.5 8.5h2V5.6c-.35-.05-1.54-.15-2.94-.15-2.9 0-4.89 1.78-4.89 5.06v2.74H5.8v3.3h2.87V22h3.4v-5.45h2.76l.44-3.3h-3.2v-2.4c0-.95.26-1.6 1.63-1.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.8 10.2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7.8" cy="7.4" r="0.4" fill="currentColor" stroke="currentColor" />
      <path
        d="M11.3 16.2v-3.4c0-1.5 1-2.6 2.3-2.6 1.2 0 2 .8 2 2.4v3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.3 10.2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
