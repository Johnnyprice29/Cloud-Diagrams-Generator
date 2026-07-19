/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Azure Service Icons
   ═══════════════════════════════════════════════════════════ */

const A = '#0078d4'; // Azure Blue
const BG = '#1a1a2e';
const W = '#ffffff';

function icon(svgContent, color = A) {
  return {
    color,
    svg: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`,
  };
}

export const azureIcons = {
  'azure:vm': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="7" width="18" height="13" rx="2" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M12 24h8M16 20v4" stroke="${A}" stroke-width="1.5"/>
    <rect x="10" y="10" width="12" height="7" rx="1" fill="${A}" opacity="0.15"/>
  `),
  'azure:app-service': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M8 8l8-2 8 2v16l-8 2-8-2z" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
    <path d="M16 6v20M8 12l16-2M8 18l16-2" stroke="#0ea5e9" stroke-width="1" opacity="0.5"/>
  `, '#0ea5e9'),
  'azure:functions': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M12 6l-2 12h6l-2 12" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18 10l6 6-6 6" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
  `, '#f59e0b'),
  'azure:sql-database': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <ellipse cx="16" cy="10" rx="8" ry="3.5" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M8 10v12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V10" fill="none" stroke="${A}" stroke-width="1.8"/>
    <ellipse cx="16" cy="16" rx="8" ry="3.5" fill="none" stroke="${A}" stroke-width="1" opacity="0.4"/>
  `),
  'azure:cosmos-db': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${A}" stroke-width="1.5"/>
    <ellipse cx="16" cy="16" rx="9" ry="5" fill="none" stroke="${A}" stroke-width="1.2" transform="rotate(30 16 16)"/>
    <ellipse cx="16" cy="16" rx="9" ry="5" fill="none" stroke="${A}" stroke-width="1.2" transform="rotate(-30 16 16)"/>
    <circle cx="16" cy="16" r="2" fill="${A}"/>
  `),
  'azure:blob-storage': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="8" width="18" height="16" rx="2" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M7 14h18" stroke="${A}" stroke-width="1.2"/>
    <circle cx="11" cy="11" r="1.5" fill="${A}"/>
    <rect x="10" y="17" width="5" height="4" rx="1" fill="${A}" opacity="0.3"/>
    <rect x="17" y="17" width="5" height="4" rx="1" fill="${A}" opacity="0.3"/>
  `),
  'azure:aks': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M16 8l3 5h-6zM13 17h6l-3 5z" fill="${A}" opacity="0.7"/>
  `),
  'azure:container-instances': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="6" y="6" width="10" height="10" rx="2" fill="none" stroke="${A}" stroke-width="1.5"/>
    <rect x="16" y="16" width="10" height="10" rx="2" fill="none" stroke="${A}" stroke-width="1.5"/>
    <rect x="11" y="11" width="10" height="10" rx="2" fill="${A}" opacity="0.2" stroke="${A}" stroke-width="1.5"/>
  `),
  'azure:redis-cache': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="7" y="10" width="18" height="12" rx="2" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <path d="M7 16h18" stroke="#ef4444" stroke-width="1.2"/>
    <circle cx="11" cy="13" r="1" fill="#ef4444"/>
    <circle cx="15" cy="13" r="1" fill="#ef4444"/>
  `, '#ef4444'),
  'azure:key-vault': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="10" y="14" width="12" height="10" rx="2" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
    <circle cx="16" cy="12" r="4" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
    <circle cx="16" cy="19" r="1.5" fill="#f59e0b"/>
    <line x1="16" y1="20.5" x2="16" y2="22" stroke="#f59e0b" stroke-width="1.5"/>
  `, '#f59e0b'),
  'azure:active-directory': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M16 6l10 5v10l-10 5-10-5V11z" fill="none" stroke="${A}" stroke-width="1.8"/>
    <circle cx="16" cy="14" r="3" fill="${A}" opacity="0.3"/>
    <path d="M12 22c0-2 1.8-4 4-4s4 2 4 4" fill="none" stroke="${A}" stroke-width="1.5"/>
  `),
  'azure:front-door': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <rect x="12" y="12" width="8" height="8" rx="1" fill="#10b981" opacity="0.2"/>
    <path d="M12 8v4h8V8" stroke="#10b981" stroke-width="1.2"/>
  `, '#10b981'),
  'azure:app-gateway': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="11" r="4" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="16" y1="15" x2="10" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="16" y1="15" x2="22" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <circle cx="10" cy="24" r="2" fill="#8b5cf6"/>
    <circle cx="22" cy="24" r="2" fill="#8b5cf6"/>
  `, '#8b5cf6'),
  'azure:load-balancer': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="11" r="4" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="16" y1="15" x2="8" y2="24" stroke="#8b5cf6" stroke-width="1.2"/>
    <line x1="16" y1="15" x2="16" y2="24" stroke="#8b5cf6" stroke-width="1.2"/>
    <line x1="16" y1="15" x2="24" y2="24" stroke="#8b5cf6" stroke-width="1.2"/>
    <circle cx="8" cy="24" r="1.5" fill="#8b5cf6"/>
    <circle cx="16" cy="24" r="1.5" fill="#8b5cf6"/>
    <circle cx="24" cy="24" r="1.5" fill="#8b5cf6"/>
  `, '#8b5cf6'),
  'azure:vnet': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M11 16h10M16 11v10" stroke="#10b981" stroke-width="1.5" opacity="0.5"/>
  `, '#10b981'),
  'azure:nsg': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M16 6l8 4v8c0 4-3.5 6.5-8 8-4.5-1.5-8-4-8-8v-8z" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  `, '#ef4444'),
  'azure:dns': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${A}" stroke-width="1.5"/>
    <text x="16" y="19.5" text-anchor="middle" font-size="7" font-weight="600" fill="${A}" font-family="Inter,sans-serif">DNS</text>
  `),
  'azure:monitor': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="6" y="6" width="20" height="20" rx="2" fill="none" stroke="${A}" stroke-width="1.5"/>
    <path d="M10 20l4-6 4 4 4-8" fill="none" stroke="${A}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  `),
  'azure:service-bus': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="6" y="10" width="20" height="12" rx="2" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M10 14h12M10 18h8" stroke="${A}" stroke-width="1.2"/>
  `),
  'azure:event-hub': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="5" fill="none" stroke="${A}" stroke-width="1.8"/>
    <path d="M8 8l5 5M23 8l-5 5M8 24l5-5M23 24l-5-5" stroke="${A}" stroke-width="1.2"/>
  `),
  'azure:api-management': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <rect x="12" y="6" width="8" height="20" rx="2" fill="none" stroke="#06b6d4" stroke-width="1.8"/>
    <path d="M7 12h5M7 16h5M7 20h5M20 12h5M20 16h5M20 20h5" stroke="#06b6d4" stroke-width="1.2"/>
  `, '#06b6d4'),
  'azure:cdn': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="${A}" stroke-width="1.5"/>
    <ellipse cx="16" cy="16" rx="9" ry="5" fill="none" stroke="${A}" stroke-width="1.2"/>
    <line x1="16" y1="7" x2="16" y2="25" stroke="${A}" stroke-width="1.2"/>
  `),
  'azure:firewall': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M16 4c0 0 6 4 6 12s-6 12-6 12-6-4-6-12S16 4 16 4z" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <path d="M16 10v8" stroke="#ef4444" stroke-width="2"/>
  `, '#ef4444'),
  'azure:bastion': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <path d="M16 6l8 4v8c0 4-3.5 6.5-8 8-4.5-1.5-8-4-8-8v-8z" fill="none" stroke="#10b981" stroke-width="1.8"/>
    <text x="16" y="19" text-anchor="middle" font-size="5.5" font-weight="600" fill="#10b981" font-family="Inter,sans-serif">BST</text>
  `, '#10b981'),
  'azure:log-analytics': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${BG}"/>
    <circle cx="14" cy="14" r="7" fill="none" stroke="${A}" stroke-width="1.8"/>
    <line x1="19" y1="19" x2="25" y2="25" stroke="${A}" stroke-width="2.5" stroke-linecap="round"/>
  `),
};
