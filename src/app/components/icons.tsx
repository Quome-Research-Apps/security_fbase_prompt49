import type { SVGProps } from "react";

export const NomNomGoLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M6 12h12" />
    <path d="M6 12a6 6 0 0 1 12 0" />
    <path d="M6 12a6 6 0 0 0 12 0" />
    <path d="M12 6a6 6 0 0 1 0 12" />
    <path d="M12 6a6 6 0 0 0 0 12" />
  </svg>
);
