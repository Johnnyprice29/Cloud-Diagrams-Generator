/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — GCP Service Icons
   ═══════════════════════════════════════════════════════════ */

const B = '#4285f4'; // GCP Blue
const R = '#ea4335'; // GCP Red
const Y = '#fbbc04'; // GCP Yellow
const G = '#34a853'; // GCP Green
const BG = '#1a1a2e';

function icon(svgContent, color = B) {
  return {
    color,
    svg: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`,
  };
}

export const gcpIcons = {
  'gcp:gce': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="7" width="18" height="18" rx="2" fill="none" stroke="${B}" stroke-width="1.8"/>
    <rect x="10" y="10" width="12" height="12" rx="1" fill="${B}" opacity="0.15"/>
    <text x="16" y="19" text-anchor="middle" font-size="6" font-weight="600" fill="${B}" font-family="Inter,sans-serif">GCE</text>
  `),
  'gcp:gke': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="${B}" stroke-width="1.8"/>
    <path d="M16 8l3 5h-6zM13 17h6l-3 5z" fill="${B}" opacity="0.7"/>
  `),
  'gcp:cloud-run': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M10 8l12 8-12 8z" fill="none" stroke="${B}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 12l6 4-6 4" fill="${B}" opacity="0.2"/>
  `),
  'gcp:cloud-functions': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M12 6l-2 12h6l-2 12" fill="none" stroke="${B}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18 10l6 6-6 6" fill="none" stroke="${B}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
  `),
  'gcp:cloud-sql': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <ellipse cx="16" cy="10" rx="8" ry="3.5" fill="none" stroke="${B}" stroke-width="1.8"/>
    <path d="M8 10v12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V10" fill="none" stroke="${B}" stroke-width="1.8"/>
    <ellipse cx="16" cy="16" rx="8" ry="3.5" fill="none" stroke="${B}" stroke-width="1" opacity="0.4"/>
  `),
  'gcp:firestore': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M10 6h12l-2 10H12z" fill="none" stroke="${Y}" stroke-width="1.8"/>
    <path d="M12 16h8l-2 10H14z" fill="none" stroke="${Y}" stroke-width="1.8"/>
  `, Y),
  'gcp:gcs': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <ellipse cx="16" cy="11" rx="9" ry="4" fill="none" stroke="${B}" stroke-width="1.8"/>
    <path d="M7 11v10c0 2.2 4 4 9 4s9-1.8 9-4V11" fill="none" stroke="${B}" stroke-width="1.8"/>
  `),
  'gcp:bigquery': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="7" width="18" height="18" rx="2" fill="none" stroke="${B}" stroke-width="1.5"/>
    <path d="M10 20l4-6 4 4 4-8" fill="none" stroke="${B}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `),
  'gcp:pub-sub': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="4" fill="${B}" opacity="0.3"/>
    <circle cx="16" cy="16" r="4" fill="none" stroke="${B}" stroke-width="1.5"/>
    <circle cx="8" cy="10" r="2.5" fill="none" stroke="${G}" stroke-width="1.5"/>
    <circle cx="24" cy="10" r="2.5" fill="none" stroke="${R}" stroke-width="1.5"/>
    <circle cx="8" cy="22" r="2.5" fill="none" stroke="${Y}" stroke-width="1.5"/>
    <circle cx="24" cy="22" r="2.5" fill="none" stroke="${B}" stroke-width="1.5"/>
    <path d="M12 14l-2.5-2.5M20 14l2.5-2.5M12 18l-2.5 2.5M20 18l2.5 2.5" stroke="${B}" stroke-width="1"/>
  `),
  'gcp:cloud-cdn': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${B}" stroke-width="1.5"/>
    <ellipse cx="16" cy="16" rx="9" ry="5" fill="none" stroke="${B}" stroke-width="1.2"/>
    <line x1="16" y1="7" x2="16" y2="25" stroke="${B}" stroke-width="1.2"/>
  `),
  'gcp:cloud-armor': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M16 6l8 4v8c0 4-3.5 6.5-8 8-4.5-1.5-8-4-8-8v-8z" fill="none" stroke="${R}" stroke-width="1.8"/>
    <path d="M13 16l2 2 4-4" stroke="${R}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `, R),
  'gcp:cloud-dns': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${B}" stroke-width="1.5"/>
    <text x="16" y="19.5" text-anchor="middle" font-size="7" font-weight="600" fill="${B}" font-family="Inter,sans-serif">DNS</text>
  `),
  'gcp:memorystore': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="10" width="18" height="12" rx="2" fill="none" stroke="${R}" stroke-width="1.8"/>
    <path d="M7 16h18" stroke="${R}" stroke-width="1.2"/>
    <circle cx="11" cy="13" r="1" fill="${R}"/>
    <circle cx="15" cy="13" r="1" fill="${R}"/>
  `, R),
  'gcp:iam': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="13" r="4" fill="none" stroke="${B}" stroke-width="1.8"/>
    <path d="M9 25c0-4 3.1-7 7-7s7 3 7 7" fill="none" stroke="${B}" stroke-width="1.8"/>
  `),
  'gcp:cloud-load-balancing': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="11" r="4" fill="none" stroke="${B}" stroke-width="1.8"/>
    <line x1="16" y1="15" x2="8" y2="24" stroke="${B}" stroke-width="1.2"/>
    <line x1="16" y1="15" x2="16" y2="24" stroke="${B}" stroke-width="1.2"/>
    <line x1="16" y1="15" x2="24" y2="24" stroke="${B}" stroke-width="1.2"/>
    <circle cx="8" cy="24" r="1.5" fill="${B}"/>
    <circle cx="16" cy="24" r="1.5" fill="${B}"/>
    <circle cx="24" cy="24" r="1.5" fill="${B}"/>
  `),
  'gcp:vpc': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M11 16h10M16 11v10" stroke="${G}" stroke-width="1.5" opacity="0.5"/>
  `, G),
  'gcp:cloud-nat': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="7" width="18" height="18" rx="3" fill="none" stroke="${G}" stroke-width="1.5"/>
    <text x="16" y="19" text-anchor="middle" font-size="6" font-weight="600" fill="${G}" font-family="Inter,sans-serif">NAT</text>
  `, G),
  'gcp:artifact-registry': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="${B}" stroke-width="1.5"/>
    <rect x="11" y="11" width="10" height="10" rx="1" fill="${B}" opacity="0.2"/>
    <text x="16" y="19" text-anchor="middle" font-size="5.5" font-weight="600" fill="${B}" font-family="Inter,sans-serif">AR</text>
  `),
  'gcp:secret-manager': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="10" y="14" width="12" height="10" rx="2" fill="none" stroke="${R}" stroke-width="1.8"/>
    <circle cx="16" cy="12" r="4" fill="none" stroke="${R}" stroke-width="1.8"/>
    <circle cx="16" cy="19" r="1.5" fill="${R}"/>
  `, R),
  'gcp:cloud-monitoring': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${B}" stroke-width="1.5"/>
    <path d="M16 10v6l4 3" fill="none" stroke="${B}" stroke-width="1.8" stroke-linecap="round"/>
  `),
  'gcp:cloud-logging': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="6" width="18" height="20" rx="2" fill="none" stroke="${B}" stroke-width="1.5"/>
    <path d="M11 11h10M11 15h10M11 19h6" stroke="${B}" stroke-width="1.2"/>
  `),
  'gcp:cloud-endpoints': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="12" y="6" width="8" height="20" rx="2" fill="none" stroke="${B}" stroke-width="1.8"/>
    <path d="M7 12h5M7 16h5M7 20h5M20 12h5M20 16h5M20 20h5" stroke="${B}" stroke-width="1.2"/>
  `),
  'gcp:apigee': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="12" y="6" width="8" height="20" rx="2" fill="none" stroke="${R}" stroke-width="1.8"/>
    <path d="M7 12h5M7 16h5M7 20h5M20 12h5M20 16h5M20 20h5" stroke="${R}" stroke-width="1.2"/>
  `, R),
};
