const FB = "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z";
const LI = "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597846702238";
const INSTAGRAM_URL = "https://www.instagram.com/pirelem_officiel/";
const LINKEDIN_URL = "https://www.linkedin.com/in/soci%C3%A9t%C3%A9-pirelem-629866456";

function Facebook({ s }) { return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d={FB} /></svg>; }
function LinkedIn({ s }) { return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d={LI} /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>; }
function Instagram({ s }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// variant="top": small icons in the dark top bar; variant="footer": bordered squares
export default function Social({ variant = "top" }) {
  const items = [
    ["Facebook", Facebook, "#1877F2", FACEBOOK_URL],
    ["Instagram", Instagram, "#E4405F", INSTAGRAM_URL],
    ["LinkedIn", LinkedIn, "#0A66C2", LINKEDIN_URL],
  ];
  if (variant === "top")
    return (
      <div className="flex items-center gap-3 border-l border-white/10 pl-4 md:pl-5">
        {items.map(([name, Icon, c, href]) => (
          <a key={name} href={href} aria-label={name}
             {...(["Facebook", "Instagram", "LinkedIn"].includes(name) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
             className="transition-colors" style={{ "--c": c }}
             onMouseEnter={(e) => (e.currentTarget.style.color = c)} onMouseLeave={(e) => (e.currentTarget.style.color = "")}>
            <Icon s={13} />
          </a>
        ))}
      </div>
    );
  return (
    <div className="flex gap-2">
      {[items[0], items[2], items[1]].map(([name, Icon, c, href]) => (
        <a key={name} href={href} aria-label={name}
           {...(["Facebook", "Instagram", "LinkedIn"].includes(name) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
           className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center text-[#0A2540] hover:bg-white transition-all"
           onMouseEnter={(e) => { e.currentTarget.style.color = c; e.currentTarget.style.borderColor = c; }}
           onMouseLeave={(e) => { e.currentTarget.style.color = ""; e.currentTarget.style.borderColor = ""; }}>
          <Icon s={14} />
        </a>
      ))}
    </div>
  );
}
