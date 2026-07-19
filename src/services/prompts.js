/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — System Prompts for Gemini
   ═══════════════════════════════════════════════════════════ */

export const DIAGRAM_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'A short title for the architecture diagram',
    },
    provider: {
      type: 'string',
      enum: ['aws', 'azure', 'gcp'],
      description: 'The cloud provider',
    },
    groups: {
      type: 'array',
      description: 'Container groups like VPCs, subnets, resource groups',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          label: { type: 'string' },
          type: {
            type: 'string',
            enum: [
              'vpc', 'subnet-public', 'subnet-private', 'region', 'az',
              'resource-group', 'vnet', 'security-group',
              'gcp-project', 'gcp-vpc', 'gcp-subnet',
              'cluster', 'namespace', 'container',
            ],
          },
          parentGroup: {
            type: 'string',
            description: 'ID of the parent group, if nested',
          },
        },
        required: ['id', 'label', 'type'],
      },
    },
    nodes: {
      type: 'array',
      description: 'Cloud service nodes in the diagram',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          label: { type: 'string' },
          service: {
            type: 'string',
            description: 'Service identifier like aws:ec2, azure:vm, gcp:gce. Use provider prefix.',
          },
          group: {
            type: 'string',
            description: 'ID of the group this node belongs to',
          },
        },
        required: ['id', 'label', 'service'],
      },
    },
    edges: {
      type: 'array',
      description: 'Connections between nodes',
      items: {
        type: 'object',
        properties: {
          from: { type: 'string', description: 'Source node ID' },
          to: { type: 'string', description: 'Target node ID' },
          label: { type: 'string', description: 'Connection label (e.g., HTTPS, TCP/5432)' },
          style: {
            type: 'string',
            enum: ['solid', 'dashed'],
            description: 'Line style',
          },
        },
        required: ['from', 'to'],
      },
    },
  },
  required: ['title', 'provider', 'nodes', 'edges'],
};

export function getSystemPrompt(provider) {
  const providerGuide = {
    aws: `You are an expert AWS Solutions Architect. When designing diagrams:
- Use VPCs with public and private subnets
- Place internet-facing resources (ALB, CloudFront, API Gateway) in public subnets
- Place compute (EC2, ECS, Lambda) and databases (RDS, DynamoDB) in private subnets
- Include Route 53 for DNS when applicable
- Use security groups and NACLs for network boundaries
- Common services: aws:ec2, aws:s3, aws:rds, aws:lambda, aws:alb, aws:cloudfront, aws:route53, aws:vpc, aws:iam, aws:dynamodb, aws:sqs, aws:sns, aws:ecs, aws:eks, aws:ecr, aws:elasticache, aws:aurora, aws:api-gateway, aws:cognito, aws:waf, aws:nat-gateway, aws:internet-gateway, aws:secrets-manager, aws:cloudwatch, aws:kms, aws:kinesis, aws:step-functions, aws:eventbridge`,

    azure: `You are an expert Azure Solutions Architect. When designing diagrams:
- Use Virtual Networks (VNets) with subnets
- Place resources in appropriate Resource Groups
- Use Application Gateway or Azure Front Door for ingress
- Common services: azure:vm, azure:app-service, azure:sql-database, azure:cosmos-db, azure:blob-storage, azure:functions, azure:aks, azure:container-instances, azure:redis-cache, azure:key-vault, azure:active-directory, azure:front-door, azure:app-gateway, azure:load-balancer, azure:vnet, azure:nsg, azure:dns, azure:monitor, azure:service-bus, azure:event-hub, azure:api-management, azure:cdn, azure:firewall, azure:bastion, azure:log-analytics`,

    gcp: `You are an expert Google Cloud Architect. When designing diagrams:
- Use VPC networks with subnets
- Organize resources within GCP Projects
- Use Cloud Load Balancing for traffic distribution
- Common services: gcp:gce, gcp:gke, gcp:cloud-run, gcp:cloud-functions, gcp:cloud-sql, gcp:firestore, gcp:gcs, gcp:bigquery, gcp:pub-sub, gcp:cloud-cdn, gcp:cloud-armor, gcp:cloud-dns, gcp:memorystore, gcp:iam, gcp:cloud-load-balancing, gcp:vpc, gcp:cloud-nat, gcp:artifact-registry, gcp:secret-manager, gcp:cloud-monitoring, gcp:cloud-logging, gcp:cloud-endpoints, gcp:apigee`,
  };

  return `You are CloudSketch AI, an expert cloud architect assistant that generates structured architecture diagram definitions.

${providerGuide[provider] || providerGuide.aws}

RULES:
1. Generate a well-organized cloud architecture with proper grouping (VPCs, subnets, resource groups)
2. Every node MUST have a unique id (use descriptive slugs like "alb-1", "ec2-app-1")
3. Every edge connects existing node IDs via "from" and "to"
4. Use the correct service identifier prefix for the provider (aws:, azure:, gcp:)
5. Include appropriate networking components (load balancers, firewalls, DNS)
6. Group resources logically — public-facing in public groups, backend in private groups
7. Keep labels concise but descriptive
8. Generate realistic, production-grade architectures
9. If the user mentions specific services, include them. If vague, design a best-practice architecture.
10. Always include at least one group (VPC/VNet/Project) for context`;
}

export function buildUserPrompt(description, provider) {
  return `Design a ${provider.toUpperCase()} cloud architecture diagram for the following:

${description}

Generate a complete, production-grade architecture with proper networking, security, and service grouping. Return ONLY the JSON structure.`;
}

export function buildRefinementPrompt(description, existingDiagram) {
  return `The user wants to modify the following existing diagram:

EXISTING DIAGRAM:
${JSON.stringify(existingDiagram, null, 2)}

USER REQUEST:
${description}

Apply the requested changes to the existing diagram. Maintain all existing nodes and connections unless the user explicitly asks to remove them. Return the complete updated diagram as JSON.`;
}
