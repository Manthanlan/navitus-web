import type { ReactNode, SVGProps } from "react";
import type {
  CategoryIconName,
  StatIconName,
} from "@/content/pages";

/**
 * Hand-drawn inline icons (24×24, stroke-based).
 * The live site used Font Awesome and six solid-colour category images that
 * carried no real artwork, so these replace them without adding any copy.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.9} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.9} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Svg>
  );
}

const categoryPaths: Record<CategoryIconName, ReactNode> = {
  agro: (
    <>
      <path d="M-15 12Q-23 -11 15 -17Q20 17 -8 15" />
      <path d="M-18 18L-4 3L7 -6M-4 3L-5 -5" stroke="var(--surface)" />
      <circle cx="-4" cy="3" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="7" cy="-6" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-5" cy="-5" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
  pharma: (
    <>
      <path d="M-15 1L1 -15A10 10 0 0 1 15 -1L-1 15A10 10 0 0 1 -15 1ZM-7 -7L7 7" />
      <path d="M2 -10L5 -12L9 -11" stroke="var(--surface)" />
      <circle cx="-10" cy="6" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-5" cy="10" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-4" cy="3" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
  paints: (
    <>
      <path d="M0 -19C-4 -10 -15 -2 -15 5A15 15 0 0 0 15 5C15 -2 4 -10 0 -19Z" />
      <path d="M-12 5Q-7 0 0 5T13 4" stroke="var(--surface)" />
      <circle cx="2" cy="-3" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-4" cy="11" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
  dyes: (
    <>
      <path d="M-8 -18H8M-5 -18V-6L-17 14Q-18 18 -13 18H13Q18 18 17 14L5 -6V-18" />
      <path d="M-9 3Q-4 0 1 3T10 3" stroke="var(--surface)" />
      <circle cx="1" cy="-5" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-4" cy="10" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="5" cy="12" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
  textile: (
    <>
      <path d="M-19 -11Q-10 -21 0 -11T19 -11M-19 0Q-10 -10 0 0T19 0M-19 11Q-10 1 0 11T19 11" />
      <path d="M-10 -15V7M10 -7V15" stroke="var(--surface)" />
      <circle cx="-10" cy="-15" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="10" cy="15" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
  construction: (
    <>
      <path d="M0 -19L17 -9V10L0 19L-17 10V-9ZM-17 -9L0 1L17 -9M0 1V19" />
      <path d="M0 -19V-8L-16 10M0 -8L16 10" stroke="var(--surface)" />
      <circle cx="0" cy="1" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="0" cy="-19" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="-17" cy="10" r="2.5" fill="var(--surface)" stroke="none" />
      <circle cx="17" cy="10" r="2.5" fill="var(--surface)" stroke="none" />
    </>
  ),
};

export function CategoryIcon({
  name,
  ...props
}: IconProps & { name: CategoryIconName }) {
  return <Svg viewBox="-22 -22 44 44" strokeWidth={2.3} {...props}>{categoryPaths[name]}</Svg>;
}

const statPaths: Record<StatIconName, ReactNode> = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  package: (
    <>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
      <path d="m7.5 4.27 4.5 2.68 4.5-2.68" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <path d="m9 15.5 2 2 4-4" />
    </>
  ),
};

export function StatIcon({
  name,
  ...props
}: IconProps & { name: StatIconName }) {
  return <Svg {...props}>{statPaths[name]}</Svg>;
}
