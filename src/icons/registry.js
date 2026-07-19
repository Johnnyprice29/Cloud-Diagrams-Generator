/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Icon Registry
   Maps service identifiers to SVG rendering functions
   ═══════════════════════════════════════════════════════════ */

import { awsIcons } from './aws.js';
import { azureIcons } from './azure.js';
import { gcpIcons } from './gcp.js';
import { AWS_OFFICIAL_ICONS } from './aws_official.js';

const ICONS = {
  aws: awsIcons,
  azure: azureIcons,
  gcp: gcpIcons
};

// Generic fallback icon
const FALLBACK_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M9 17V7h6a5 5 0 0 1 0 10H9z"/></svg>';

function getRawProviderIcon(provider, serviceName) {
  if (!serviceName) return null;
  
  const normalizedService = serviceName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const exactName = serviceName.toLowerCase().trim();
  
  // Attempt to use official AWS icon first
  if (provider === 'aws' && AWS_OFFICIAL_ICONS) {
    if (AWS_OFFICIAL_ICONS[exactName]) {
      return AWS_OFFICIAL_ICONS[exactName];
    }
    for (const [key, svg] of Object.entries(AWS_OFFICIAL_ICONS)) {
      if (key.replace(/[^a-z0-9]/g, '') === normalizedService) {
        return svg;
      }
    }
  }

  const providerIcons = ICONS[provider] || ICONS.aws;
  
  if (providerIcons[normalizedService]) {
    return providerIcons[normalizedService];
  }

  for (const [key, iconObj] of Object.entries(providerIcons)) {
    if (normalizedService.includes(key) || key.includes(normalizedService) || normalizedService.includes(key.replace(/^[^:]+:/, ''))) {
      return iconObj;
    }
  }

  return null;
}

export function getServiceIcon(serviceId, size = 32, provider = 'aws') {
  const iconData = getRawProviderIcon(provider, serviceId);
  
  if (!iconData) {
    return FALLBACK_ICON.replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`);
  }

  if (typeof iconData === 'string') {
    let svgStr = iconData;
    if (svgStr.includes('width=')) {
      svgStr = svgStr.replace(/width="[^"]*"/, `width="${size}"`);
    } else {
      svgStr = svgStr.replace('<svg ', `<svg width="${size}" `);
    }
    if (svgStr.includes('height=')) {
      svgStr = svgStr.replace(/height="[^"]*"/, `height="${size}"`);
    } else {
      svgStr = svgStr.replace('<svg ', `<svg height="${size}" `);
    }
    return svgStr;
  }

  // It's a fallback icon object
  return iconData.svg(size);
}

export function getServiceColor(serviceId, provider = 'aws') {
  const iconData = getRawProviderIcon(provider, serviceId);
  if (iconData && typeof iconData === 'object' && iconData.color) {
    return iconData.color;
  }
  return getProviderColor(provider);
}

/**
 * Get provider color.
 */
export function getProviderColor(provider) {
  const colors = {
    aws: '#ff9900',
    azure: '#0078d4',
    gcp: '#4285f4',
  };
  return colors[provider] || '#7c8dff';
}

/**
 * Get group style by type.
 */
export function getGroupStyle(type) {
  const styles = {
    'vpc': { color: '#10b981', label: 'VPC', dash: false },
    'subnet-public': { color: '#3b82f6', label: 'Public Subnet', dash: false },
    'subnet-private': { color: '#8b5cf6', label: 'Private Subnet', dash: false },
    'region': { color: '#f59e0b', label: 'Region', dash: true },
    'az': { color: '#06b6d4', label: 'Availability Zone', dash: true },
    'resource-group': { color: '#0078d4', label: 'Resource Group', dash: false },
    'vnet': { color: '#10b981', label: 'VNet', dash: false },
    'security-group': { color: '#ef4444', label: 'Security Group', dash: true },
    'gcp-project': { color: '#4285f4', label: 'Project', dash: false },
    'gcp-vpc': { color: '#34a853', label: 'VPC Network', dash: false },
    'gcp-subnet': { color: '#fbbc04', label: 'Subnet', dash: false },
    'cluster': { color: '#3b82f6', label: 'Cluster', dash: false },
    'namespace': { color: '#8b5cf6', label: 'Namespace', dash: true },
    'container': { color: '#06b6d4', label: 'Container', dash: true },
  };
  return styles[type] || { color: '#5c6bc0', label: type, dash: true };
}

function genericIcon(serviceId, size) {
  // Extract a readable label from the service ID
  const label = serviceId.split(':').pop()?.substring(0, 3).toUpperCase() || '?';
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="28" height="28" rx="6" fill="#1e254d" stroke="#5c6bc0" stroke-width="1.5"/>
    <text x="16" y="20" text-anchor="middle" font-size="10" font-weight="600" fill="#9fa8da" font-family="Inter, sans-serif">${label}</text>
  </svg>`;
}
