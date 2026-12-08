import { Facebook, Instagram, MapPin } from "lucide-react";

const profiles = [
  { label: "Facebook", href: "https://www.facebook.com/140060095866387", Icon: Facebook },
  { label: "Google Business Profile", href: "https://www.google.com/maps?cid=17926115461714614829", Icon: MapPin },
  { label: "Instagram", href: "https://www.instagram.com/garciaprofessionalstucco/", Icon: Instagram },
];

export function SocialProfiles({ tabIndex }: { tabIndex?: number }) {
  return (
    <ul aria-label="Garcia’s business profiles" className="flex gap-2">
      {profiles.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} tabIndex={tabIndex} aria-label={label} title={label} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-input hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
