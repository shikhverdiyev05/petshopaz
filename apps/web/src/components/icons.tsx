import type { SVGProps } from "react";
import type { CategoryIconName } from "@/lib/data";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </Base>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 20.3 4.9 13.4a4.6 4.6 0 0 1 0-6.6 4.8 4.8 0 0 1 6.7 0l.4.4.4-.4a4.8 4.8 0 0 1 6.7 0 4.6 4.6 0 0 1 0 6.6Z" />
    </Base>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.8 20a7.4 7.4 0 0 1 14.4 0" />
    </Base>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 8h14l-1.1 11.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </Base>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </Base>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </Base>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Base>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.3l6.1-.9Z" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 6.5h11v9H3z" />
      <path d="M14 9.5h3.6l3.4 3.3v2.7h-7z" />
      <circle cx="7" cy="17.5" r="1.7" />
      <circle cx="17.5" cy="17.5" r="1.7" />
    </Base>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3 5.5 5.5v5.7c0 4 2.7 7.5 6.5 9 3.8-1.5 6.5-5 6.5-9V5.5Z" />
      <path d="m9 11.8 2.2 2.2 4-4.2" />
    </Base>
  );
}

export function ReturnIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 11a8 8 0 1 1 2.6 5.9" />
      <path d="M4 5v6h6" />
    </Base>
  );
}

export function SupportIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 13v-1.8a7.5 7.5 0 0 1 15 0V13" />
      <path d="M4.5 12.5h2v4.3h-2a1.5 1.5 0 0 1-1.5-1.5v-1.3a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M19.5 12.5h-2v4.3h2a1.5 1.5 0 0 0 1.5-1.5v-1.3a1.5 1.5 0 0 0-1.5-1.5Z" />
      <path d="M17.5 16.8c0 1.5-1.6 2.7-4 2.7" />
    </Base>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Base>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6.3 3.8h3l1.4 3.7-2 1.5a12.5 12.5 0 0 0 6.3 6.3l1.5-2 3.7 1.4v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.3 6a2 2 0 0 1 2-2.2Z" />
    </Base>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Base>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Base>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.9" cy="7.1" r="0.8" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14.5 21v-7h2.6l.4-3h-3V9.2c0-.9.3-1.5 1.6-1.5H18V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.1V11H8.8v3h2.7v7Z" />
    </Base>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Base>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 5v14M5 12h14" />
    </Base>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 12h14" />
    </Base>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m5 12.5 4.6 4.5L19 7" />
    </Base>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 6.5h15" />
      <path d="M9 6.5V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1.5" />
      <path d="M6.5 6.5 7.4 20a1 1 0 0 0 1 1h7.2a1 1 0 0 0 1-1l.9-13.5" />
    </Base>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </Base>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="7" height="7" rx="1.4" />
      <rect x="13" y="4" width="7" height="7" rx="1.4" />
      <rect x="4" y="13" width="7" height="7" rx="1.4" />
      <rect x="13" y="13" width="7" height="7" rx="1.4" />
    </Base>
  );
}

export function ListIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="4" cy="7" r="0.6" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function GoogleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9Z"
      />
    </svg>
  );
}

export function DogIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="7" cy="9" r="1.4" />
      <circle cx="7" cy="15" r="1.4" />
      <circle cx="12" cy="7" r="1.4" />
      <circle cx="12" cy="17" r="1.4" />
      <path d="M17 8.5c1.6 0 3 1.6 3 3.5s-1.4 3.5-3 3.5-3-1.6-3-3.5 1.4-3.5 3-3.5Z" />
    </Base>
  );
}

export function CatIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 10 4 4l4.4 2.6a9 9 0 0 1 7.2 0L20 4l-1 6" />
      <path d="M4.8 13.4a7.2 7.2 0 0 0 14.4 0c0-2.6-3.2-4.7-7.2-4.7s-7.2 2.1-7.2 4.7Z" />
      <path d="M9.5 14h.1M14.4 14h.1" />
    </Base>
  );
}

export function BirdIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M15.5 5.5a3 3 0 0 1 3 3v1.2a5.7 5.7 0 0 1-5.7 5.7H8.3L4 19.5V8.5A3.5 3.5 0 0 1 7.5 5h4" />
      <path d="M17.5 9.5h.1" />
      <path d="m9.5 15.5 1.7 1.6" />
    </Base>
  );
}

export function FishIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 12c2-3.3 5-5 8.3-5 3.6 0 6.7 2.1 8.7 5-2 2.9-5.1 5-8.7 5-3.3 0-6.3-1.7-8.3-5Z" />
      <path d="M17 12h.1" />
      <path d="M7.5 7.2 6 4.5M7.5 16.8 6 19.5" />
    </Base>
  );
}

export function HamsterIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="8" cy="5.5" r="1.7" />
      <circle cx="16" cy="5.5" r="1.7" />
      <path d="M4.5 13.5a7.5 7.5 0 0 1 15 0c0 4-3.4 6.5-7.5 6.5s-7.5-2.5-7.5-6.5Z" />
      <path d="M9.5 13h.1M14.4 13h.1M12 16h.1" />
    </Base>
  );
}

export function CategoryIcon({ name, ...props }: IconProps & { name: CategoryIconName }) {
  switch (name) {
    case "dog":
      return <DogIcon {...props} />;
    case "cat":
      return <CatIcon {...props} />;
    case "bird":
      return <BirdIcon {...props} />;
    case "fish":
      return <FishIcon {...props} />;
    default:
      return <HamsterIcon {...props} />;
  }
}
