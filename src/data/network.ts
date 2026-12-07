export type NetNode = {
  id: string;
  label: string;
  group: 'core' | 'network' | 'identity' | 'lab';
  parent?: string;
  title?: string;
  body?: string;
};

export const nodes: NetNode[] = [
  { id: 'core', label: 'CHASE', group: 'core', title: 'Chase Hunter', body: 'Senior IT Specialist at an MSP in the Atlanta area. Started at Level I in 2023 and worked up to Senior. Click any node to see what I run on it.' },

  { id: 'net', label: 'NETWORK', group: 'network', parent: 'core', title: 'Network and firewalls', body: 'Firewall and switching administration across several vendors for law firms and engineering firms.' },
  { id: 'fortigate', label: 'FortiGate', group: 'network', parent: 'net', title: 'FortiGate', body: 'Policy design, VPN, and day to day firewall administration.' },
  { id: 'aruba', label: 'Aruba', group: 'network', parent: 'net', title: 'Aruba', body: 'Switching and wireless deployments and troubleshooting.' },
  { id: 'meraki', label: 'Meraki', group: 'network', parent: 'net', title: 'Meraki', body: 'Cloud managed networks, from dashboards to site to site VPN.' },
  { id: 'sonicwall', label: 'SonicWall', group: 'network', parent: 'net', title: 'SonicWall', body: 'Firewall administration and migrations for existing client sites.' },
  { id: 'unifi', label: 'Unifi', group: 'network', parent: 'net', title: 'Unifi', body: 'Small office networks and wireless where Unifi is the right fit.' },

  { id: 'idp', label: 'IDENTITY', group: 'identity', parent: 'core', title: 'Identity and cloud', body: 'Microsoft 365 and directory services for client organizations.' },
  { id: 'm365', label: 'Microsoft 365', group: 'identity', parent: 'idp', title: 'Microsoft 365', body: 'Tenant administration, Exchange Online, licensing, and security settings.' },
  { id: 'entra', label: 'Entra ID', group: 'identity', parent: 'idp', title: 'Entra ID', body: 'Users, groups, Conditional Access, and sign in troubleshooting.' },
  { id: 'ad', label: 'Active Directory', group: 'identity', parent: 'idp', title: 'Active Directory', body: 'On premises domains, Group Policy, and hybrid identity.' },
  { id: 'endpoint', label: 'Endpoints', group: 'identity', parent: 'idp', title: 'Endpoint support', body: 'Provisioning, patching, and fixing the machines people actually use.' },

  { id: 'lab', label: 'HOMELAB', group: 'lab', parent: 'core', title: 'Homelab', body: 'A Hyper-V lab where I test ideas before they go near a client.' },
  { id: 'hyperv', label: 'Hyper-V', group: 'lab', parent: 'lab', title: 'Hyper-V', body: 'Every service runs as an isolated VM.' },
  { id: 'pihole', label: 'Pi-hole', group: 'lab', parent: 'lab', title: 'Pi-hole', body: 'Network wide DNS filtering with a local domain suffix.' },
  { id: 'ztna', label: 'Cloudflare ZTNA', group: 'lab', parent: 'lab', title: 'Cloudflare Zero Trust', body: 'Remote access into the lab with no ports exposed.' },
  { id: 'keys', label: 'Keyboards', group: 'lab', parent: 'lab', title: 'Keyboards', body: 'Custom split keyboards running ZMK firmware. See the dance! project.' },
];
