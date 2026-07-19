/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — AWS Service Icons
   Clean, recognizable SVG icons for core AWS services
   ═══════════════════════════════════════════════════════════ */

const C = '#ff9900'; // AWS Orange
const D = '#232f3e'; // AWS Dark
const W = '#ffffff';

function icon(svgContent, color = C) {
  return {
    color,
    svg: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`,
  };
}

export const awsIcons = {
  // ── Compute ──
  'aws:ec2': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="6" y="6" width="20" height="20" rx="2" fill="${C}" opacity="0.15"/>
    <rect x="9" y="9" width="14" height="14" rx="2" fill="${C}"/>
    <text x="16" y="19.5" text-anchor="middle" font-size="7" font-weight="700" fill="${W}" font-family="Inter,sans-serif">EC2</text>
  `),
  'aws:lambda': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <path d="M10 24L16 8l6 16" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 24h16" stroke="${C}" stroke-width="2" stroke-linecap="round"/>
  `),
  'aws:ecs': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="${C}" stroke-width="2"/>
    <circle cx="16" cy="16" r="4" fill="${C}"/>
    <line x1="16" y1="4" x2="16" y2="8" stroke="${C}" stroke-width="1.5"/>
    <line x1="16" y1="24" x2="16" y2="28" stroke="${C}" stroke-width="1.5"/>
    <line x1="4" y1="16" x2="8" y2="16" stroke="${C}" stroke-width="1.5"/>
    <line x1="24" y1="16" x2="28" y2="16" stroke="${C}" stroke-width="1.5"/>
  `),
  'aws:eks': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="${C}" stroke-width="2"/>
    <path d="M16 8l3 5h-6zM13 17h6l-3 5z" fill="${C}"/>
  `),

  // ── Storage ──
  'aws:s3': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <ellipse cx="16" cy="11" rx="9" ry="4" fill="none" stroke="#e25444" stroke-width="1.8"/>
    <path d="M7 11v10c0 2.2 4 4 9 4s9-1.8 9-4V11" fill="none" stroke="#e25444" stroke-width="1.8"/>
    <ellipse cx="16" cy="16" rx="9" ry="4" fill="none" stroke="#e25444" stroke-width="1" opacity="0.5"/>
  `, '#e25444'),

  // ── Database ──
  'aws:rds': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <ellipse cx="16" cy="10" rx="8" ry="3.5" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M8 10v12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V10" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <ellipse cx="16" cy="16" rx="8" ry="3.5" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.4"/>
    <ellipse cx="16" cy="22" rx="8" ry="3.5" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.4"/>
  `, '#3b82f6'),
  'aws:aurora': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <ellipse cx="16" cy="10" rx="8" ry="3.5" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M8 10v12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V10" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M16 13l2 3h-4z" fill="#f59e0b"/>
  `, '#3b82f6'),
  'aws:dynamodb': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <path d="M8 8h16v16H8z" fill="none" stroke="#3b82f6" stroke-width="1.8" rx="1"/>
    <path d="M8 13h16M8 18h16M13 8v16" stroke="#3b82f6" stroke-width="1.2" opacity="0.6"/>
  `, '#3b82f6'),
  'aws:elasticache': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
    <path d="M11 16h10M16 11v10" stroke="#3b82f6" stroke-width="1.5"/>
    <circle cx="16" cy="16" r="3" fill="#3b82f6" opacity="0.3"/>
  `, '#3b82f6'),

  // ── Networking ──
  'aws:alb': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="11" r="4" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="16" y1="15" x2="10" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="16" y1="15" x2="22" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <circle cx="10" cy="24" r="2" fill="#8b5cf6"/>
    <circle cx="22" cy="24" r="2" fill="#8b5cf6"/>
  `, '#8b5cf6'),
  'aws:elb': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="11" r="4" fill="none" stroke="#8b5cf6" stroke-width="1.8"/>
    <line x1="16" y1="15" x2="10" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="16" y1="15" x2="22" y2="24" stroke="#8b5cf6" stroke-width="1.5"/>
    <circle cx="10" cy="24" r="2" fill="#8b5cf6"/>
    <circle cx="22" cy="24" r="2" fill="#8b5cf6"/>
  `, '#8b5cf6'),
  'aws:cloudfront': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
    <ellipse cx="16" cy="16" rx="9" ry="5" fill="none" stroke="#8b5cf6" stroke-width="1.2"/>
    <line x1="16" y1="7" x2="16" y2="25" stroke="#8b5cf6" stroke-width="1.2"/>
  `, '#8b5cf6'),
  'aws:route53': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="16" y="20" text-anchor="middle" font-size="8" font-weight="700" fill="#8b5cf6" font-family="Inter,sans-serif">53</text>
  `, '#8b5cf6'),
  'aws:api-gateway': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="12" y="6" width="8" height="20" rx="2" fill="none" stroke="#e25444" stroke-width="1.8"/>
    <path d="M7 12h5M7 16h5M7 20h5M20 12h5M20 16h5M20 20h5" stroke="#e25444" stroke-width="1.2"/>
  `, '#e25444'),
  'aws:vpc': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="6" y="6" width="20" height="20" rx="3" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M11 16h10M16 11v10" stroke="#10b981" stroke-width="1.5" opacity="0.5"/>
  `, '#10b981'),
  'aws:nat-gateway': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="7" y="7" width="18" height="18" rx="3" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <text x="16" y="19" text-anchor="middle" font-size="6" font-weight="600" fill="#10b981" font-family="Inter,sans-serif">NAT</text>
  `, '#10b981'),
  'aws:internet-gateway': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <text x="16" y="19" text-anchor="middle" font-size="6" font-weight="600" fill="#10b981" font-family="Inter,sans-serif">IGW</text>
  `, '#10b981'),
  'aws:waf': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <path d="M16 6l8 4v8c0 4-3.5 6.5-8 8-4.5-1.5-8-4-8-8v-8z" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <text x="16" y="19.5" text-anchor="middle" font-size="6" font-weight="700" fill="#ef4444" font-family="Inter,sans-serif">WAF</text>
  `, '#ef4444'),

  // ── Security / Identity ──
  'aws:iam': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="13" r="4" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <path d="M9 25c0-4 3.1-7 7-7s7 3 7 7" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  `, '#ef4444'),
  'aws:cognito': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="12" cy="13" r="3" fill="none" stroke="#ef4444" stroke-width="1.5"/>
    <circle cx="20" cy="13" r="3" fill="none" stroke="#ef4444" stroke-width="1.5"/>
    <path d="M7 23c0-3 2.2-5 5-5s5 2 5 5M15 23c0-3 2.2-5 5-5s5 2 5 5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  `, '#ef4444'),
  'aws:secrets-manager': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="10" y="14" width="12" height="10" rx="2" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <circle cx="16" cy="12" r="4" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <circle cx="16" cy="19" r="1.5" fill="#ef4444"/>
  `, '#ef4444'),
  'aws:kms': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="13" cy="16" r="5" fill="none" stroke="#ef4444" stroke-width="1.8"/>
    <path d="M18 16h7M22 13v6" stroke="#ef4444" stroke-width="1.8"/>
  `, '#ef4444'),

  // ── Messaging ──
  'aws:sqs': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="6" y="10" width="20" height="12" rx="2" fill="none" stroke="${C}" stroke-width="1.8"/>
    <path d="M10 14h12M10 18h8" stroke="${C}" stroke-width="1.2"/>
  `),
  'aws:sns': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <path d="M16 8v4M12 12h8v10H12z" fill="none" stroke="${C}" stroke-width="1.8"/>
    <path d="M8 18h4M20 18h4M8 14l4 2M24 14l-4 2" stroke="${C}" stroke-width="1.2"/>
  `),
  'aws:eventbridge': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="5" fill="none" stroke="#ec4899" stroke-width="1.8"/>
    <path d="M8 8l5 5M23 8l-5 5M8 24l5-5M23 24l-5-5" stroke="#ec4899" stroke-width="1.2"/>
  `, '#ec4899'),
  'aws:kinesis': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <path d="M8 10c4 4 8-4 16 0M8 16c4 4 8-4 16 0M8 22c4 4 8-4 16 0" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
  `, '#8b5cf6'),
  'aws:step-functions': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="10" cy="10" r="3" fill="none" stroke="#ec4899" stroke-width="1.5"/>
    <circle cx="22" cy="16" r="3" fill="none" stroke="#ec4899" stroke-width="1.5"/>
    <circle cx="10" cy="22" r="3" fill="none" stroke="#ec4899" stroke-width="1.5"/>
    <path d="M13 10h6l-6 12" stroke="#ec4899" stroke-width="1.2"/>
  `, '#ec4899'),

  // ── Monitoring ──
  'aws:cloudwatch': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <circle cx="16" cy="16" r="9" fill="none" stroke="#ec4899" stroke-width="1.5"/>
    <path d="M16 10v6l4 3" fill="none" stroke="#ec4899" stroke-width="1.8" stroke-linecap="round"/>
  `, '#ec4899'),

  // ── Container Registry ──
  'aws:ecr': icon(`
    <rect x="2" y="2" width="28" height="28" rx="4" fill="${D}"/>
    <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="${C}" stroke-width="1.5"/>
    <rect x="11" y="11" width="10" height="10" rx="1" fill="${C}" opacity="0.2"/>
    <text x="16" y="19" text-anchor="middle" font-size="6" font-weight="600" fill="${C}" font-family="Inter,sans-serif">ECR</text>
  `),
};
