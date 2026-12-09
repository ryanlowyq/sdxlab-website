/**
 * Central site configuration — single source of truth for company facts,
 * navigation, products, and content. Edit here, not in pages.
 *
 * Content hygiene (enforced across the whole site):
 *  - Never name the OEM, OEM model tokens, or open-source components.
 *  - No prices, no licence quotas. "Aggregate PHY rate", never "throughput".
 *  - Malaysia 6 GHz = 5925–6425 MHz indoor low-power only (see ComplianceNote).
 *  - No customer names — sectors and aggregate counts only.
 */

export const company = {
  name: 'SDX LAB',
  legalName: 'SDX LAB SDN BHD',
  brand: 'Newbridge',
  ssmRegNo: '201501028091',
  ssmOld: '153415-K',
  tagline: 'Software Defined Anything',
  sdx: 'SDX — Software Defined Anything',
  description:
    'SDX LAB is the principal of the Newbridge wireless platform — Wi-Fi 7 access points and a cloud-or-on-premise management platform, engineered in Malaysia — and a systems integrator for networking, servers, surveillance and managed services.',
  domain: 'www.sdxlab.com',
  url: 'https://www.sdxlab.com',
  country: 'Malaysia',
} as const;

export const contact = {
  salesEmail: 'sales@sdxlab.com',
  generalEmail: 'info@sdxlab.com',
  responsePromise: 'We reply within one business day.',
  address: {
    line1: '11, Jalan Teknologi 3/3A',
    line2: 'Taman Sains Selangor 1, Kota Damansara',
    line3: '47810 Petaling Jaya, Selangor, Malaysia',
  },
} as const;

/* ------------------------------------------------------------------ Access points */

export interface Stat {
  label: string;
  value: string;
}
export interface Feature {
  icon: string;
  title: string;
  text: string;
}
export interface SpecGroup {
  title: string;
  rows: [string, string][];
}
export interface AccessPoint {
  slug: string;
  model: string;
  name: string;
  family: 'ceiling' | 'wall-plate' | 'outdoor';
  familyLabel: string;
  wifi: 'Wi-Fi 7' | 'Wi-Fi 6';
  flagship?: boolean;
  badges: string[];
  summary: string;
  phyRate: string;
  bands: string;
  streams: string;
  uplink: string;
  poe: string;
  sixGhz: 'indoor' | 'outdoor-unavailable' | 'none';
  image: string;
  stats: Stat[];
  features: Feature[];
  specGroups: SpecGroup[];
  datasheet: string;
}

export const accessPoints: AccessPoint[] = [
  {
    slug: 'nb-ap744-c',
    model: 'NB-AP744-C',
    name: 'Indoor Wi-Fi 7 Tri-Band 10G Ceiling Access Point',
    family: 'ceiling',
    familyLabel: 'Indoor ceiling',
    wifi: 'Wi-Fi 7',
    flagship: true,
    badges: ['Wi-Fi 7', 'Tri-band', 'Flagship'],
    summary:
      'The flagship. Twelve spatial streams across 2.4, 5 and 6 GHz for up to 18.7 Gbps of tri-band capacity, 320 MHz channels, Multi-Link Operation and a true 10G uplink.',
    phyRate: '18.67 Gbps',
    bands: 'Tri-band · 2.4 / 5 / 6 GHz',
    streams: '4×4 (12-stream)',
    uplink: '10G PoE · 2.5G · 10G SFP+',
    poe: '802.3bt',
    sixGhz: 'indoor',
    image: '/images/products/ap744-c.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '18.67 Gbps' },
      { label: 'Spatial streams', value: '4×4 : 4' },
      { label: 'Wired uplink', value: '10G 802.3bt PoE' },
      { label: 'Radios', value: 'Tri-band' },
    ],
    features: [
      { icon: 'link', title: 'Multi-Link Operation', text: 'Transmits across bands at once and steers each flow to the cleanest link in real time, so video, cloud desktops and AR/VR stay fluid as clients climb.' },
      { icon: 'bolt', title: '320 MHz · 4096-QAM', text: 'The defining Wi-Fi 7 features work together to lift peak rates and tighten latency across the 5 GHz and 6 GHz bands.' },
      { icon: 'plug', title: 'True 10G uplink', text: 'A 10G SFP+ fibre port and a multi-gig Ethernet port run simultaneously, so wired backhaul never throttles the air.' },
      { icon: 'shield', title: 'Enterprise security', text: 'WPA2 / WPA3-PSK encryption, 802.1X / RADIUS authentication and private-VLAN isolation, end to end.' },
      { icon: 'layers', title: 'Managed or standalone', text: 'Runs on its own or under Newbridge Controller and CMC — cloud or on-premise — with zero-touch provisioning.' },
      { icon: 'cpu', title: 'Built for concurrency', text: 'A current-generation 802.11be platform with 2 GB DDR4 sustains high throughput under heavy client density.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Wireless standards', 'IEEE 802.11 a/b/g/n/ac/ax/be'],
        ['Bands', '2.4 GHz · 5 GHz · 6 GHz (tri-band)'],
        ['Spatial streams', '4×4 per band — 12 streams total'],
        ['Peak PHY rate', '2.4 GHz 1,376 · 5 GHz 5,764 · 6 GHz 11,528 Mbps'],
        ['Channel width', '20 / 40 / 80 / 160 / 320 MHz'],
        ['Modulation', 'up to 4096-QAM (4K-QAM)'],
        ['Antennas', '12 built-in omni (4 per band)'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 100/1000/10000 Mbps, 802.3bt PoE'],
        ['LAN', '1 × 100/1000/2500 Mbps'],
        ['Fibre', '1 × 10G SFP+'],
        ['USB', '1 × USB 2.0'],
      ]},
      { title: 'Power & physical', rows: [
        ['Power', 'PoE 802.3bt, or DC 54V / 1A'],
        ['Consumption', '< 40 W'],
        ['Dimensions', '220 × 220 × 42 mm'],
        ['Weight', '1.38 kg'],
      ]},
      { title: 'Environment & capacity', rows: [
        ['Operating temp', '-10 °C to 55 °C'],
        ['Humidity', '5% – 95% non-condensing'],
        ['BSSID', 'up to 12 (4 per band)'],
      ]},
    ],
    datasheet: '/downloads/NB-AP744-C-Datasheet.pdf',
  },
  {
    slug: 'nb-ap722-c',
    model: 'NB-AP722-C',
    name: 'Indoor Wi-Fi 7 Tri-Band Ceiling Access Point',
    family: 'ceiling',
    familyLabel: 'Indoor ceiling',
    wifi: 'Wi-Fi 7',
    badges: ['Wi-Fi 7', 'Tri-band', '10G SFP+'],
    summary:
      'Tri-band Wi-Fi 7 for mainstream enterprise ceilings — 2×2 across 2.4, 5 and 6 GHz for up to 9.33 Gbps, with 320 MHz channels, MLO and a 10G SFP+ / 2.5G uplink.',
    phyRate: '9.334 Gbps',
    bands: 'Tri-band · 2.4 / 5 / 6 GHz',
    streams: '2×2 (6-stream)',
    uplink: '2.5G PoE · 10G SFP+',
    poe: '802.3bt',
    sixGhz: 'indoor',
    image: '/images/products/ap722-c.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '9.334 Gbps' },
      { label: 'Spatial streams', value: '2×2 : 2' },
      { label: 'Wired uplink', value: '2.5G 802.3bt PoE' },
      { label: 'Fibre', value: '10G SFP+' },
    ],
    features: [
      { icon: 'link', title: 'Multi-Link Operation', text: 'Simultaneous transmit across bands with real-time link steering keeps latency-sensitive sessions responsive.' },
      { icon: 'bolt', title: '320 MHz · Wi-Fi 7', text: 'Full 802.11be feature set — 320 MHz channels and 4096-QAM — for high peak rates in dense rooms.' },
      { icon: 'plug', title: '10G SFP+ uplink', text: 'A 10G fibre port solves the wiring problem when the AP sits far from the comms room.' },
      { icon: 'shield', title: 'Enterprise security', text: 'WPA2 / WPA3-PSK, client isolation and private-VLAN isolation.' },
      { icon: 'layers', title: 'Managed or standalone', text: 'Runs under Newbridge Controller and CMC, cloud or on-premise, or fully standalone.' },
      { icon: 'gauge', title: 'Efficient density', text: 'Six streams of tri-band capacity cut airtime contention across busy floors.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz · 6 GHz (tri-band)'],
        ['Spatial streams', '2×2 per band — 6 streams total'],
        ['Peak PHY rate', '2.4 GHz 688 · 5 GHz 2,882 · 6 GHz 5,764 Mbps'],
        ['Channel width', 'up to 320 MHz'],
        ['Modulation', 'up to 4096-QAM'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 2.5G, 802.3bt PoE'],
        ['LAN', '1 × 2.5G'],
        ['Fibre', '1 × 10G SFP+'],
      ]},
      { title: 'Environment', rows: [
        ['Placement', 'Indoor ceiling'],
        ['Management', 'Standalone, on-premise or cloud'],
      ]},
    ],
    datasheet: '/downloads/NB-AP722-C-Datasheet.pdf',
  },
  {
    slug: 'nb-ap722-wp',
    model: 'NB-AP722-WP',
    name: 'Hospitality Wi-Fi 7 Wall-Plate Access Point with Built-in Switch',
    family: 'wall-plate',
    familyLabel: 'Wall-plate',
    wifi: 'Wi-Fi 7',
    badges: ['Wi-Fi 7', 'Wall-plate', 'Hospitality'],
    summary:
      'A Wi-Fi 7 in-room access point with a built-in wired switch — PoE+ uplink, PoE-out, three LAN ports, RJ45 pass-through and a USB charger. One cable powers and connects every guest room.',
    phyRate: '3.57 Gbps',
    bands: 'Dual-band · 2.4 / 5 GHz',
    streams: '2×2',
    uplink: '2.5G PoE+ · PoE-out · 3× LAN',
    poe: '802.3at',
    sixGhz: 'none',
    image: '/images/products/ap722-wp.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '3.57 Gbps' },
      { label: 'Spatial streams', value: '2×2 : 2' },
      { label: 'In-room ports', value: '3× LAN + PoE-out' },
      { label: 'Uplink', value: '2.5G PoE+' },
    ],
    features: [
      { icon: 'plug', title: 'One cable per room', text: 'A single PoE+ uplink powers the AP and feeds a built-in switch — no separate in-room switch, no extra cabling.' },
      { icon: 'server', title: 'Built-in wired switch', text: 'Three LAN ports plus an 802.3af PoE-out downlink for an IP phone, TV box or door lock, and an RJ45 1:1 pass-through.' },
      { icon: 'bolt', title: 'Wi-Fi 7 in the room', text: '4096-QAM, 160 MHz channels, OFDMA and MLO across 2.4 and 5 GHz — flush against the wall.' },
      { icon: 'users', title: 'Guest onboarding ready', text: 'Pairs with Newbridge IAM captive portal for branded splash pages and per-guest policy.' },
      { icon: 'shield', title: 'Per-guest isolation', text: 'WPA2 / WPA3-PSK, client isolation and private-VLAN keep rooms apart.' },
      { icon: 'bolt', title: 'USB charging', text: 'An onboard USB 2.0 charger doubles the wall plate as a bedside amenity.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz (dual-band)'],
        ['Spatial streams', '2×2'],
        ['Peak PHY rate', '2.4 GHz 688 · 5 GHz 2,882 Mbps'],
        ['Modulation', '4096-QAM, 160 MHz, OFDMA, MLO'],
      ]},
      { title: 'In-room wired', rows: [
        ['Uplink', '1 × 2.5G PoE+ (802.3at)'],
        ['PoE-out', '1 × 1G downlink (802.3af)'],
        ['LAN', '3 × 1G'],
        ['Extras', 'RJ45 1:1 pass-through · console · USB 2.0 charger'],
      ]},
      { title: 'Placement', rows: [
        ['Form factor', 'In-wall / wall-plate'],
        ['Best for', 'Hotels, dormitories, serviced apartments'],
      ]},
    ],
    datasheet: '/downloads/NB-AP722-WP-Datasheet.pdf',
  },
  {
    slug: 'nb-ap644-c',
    model: 'NB-AP644-C',
    name: 'Indoor Wi-Fi 6 Dual-Band 4×4 Ceiling Access Point',
    family: 'ceiling',
    familyLabel: 'Indoor ceiling',
    wifi: 'Wi-Fi 6',
    badges: ['Wi-Fi 6', 'Dual-band', 'Value'],
    summary:
      'Enterprise-class Wi-Fi 6 for the ceiling — 4×4:4 MU-MIMO on both bands, up to 3.55 Gbps of aggregate capacity and a 2.5G PoE+ uplink that keeps wired backhaul ahead of the air.',
    phyRate: '3.55 Gbps',
    bands: 'Dual-band · 2.4 / 5 GHz',
    streams: '4×4 : 4',
    uplink: '2.5G PoE+',
    poe: '802.3at',
    sixGhz: 'none',
    image: '/images/products/ap644-c.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '3.55 Gbps' },
      { label: 'Spatial streams', value: '4×4 : 4' },
      { label: 'Wired uplink', value: '2.5G PoE+' },
      { label: 'Wi-Fi', value: '802.11ax' },
    ],
    features: [
      { icon: 'gauge', title: '4×4 on both bands', text: 'Four spatial streams each on 2.4 and 5 GHz — real capacity for classrooms, offices and retail floors.' },
      { icon: 'bolt', title: 'Wi-Fi 6 efficiency', text: '1024-QAM, up to 160 MHz channels, OFDMA and MU-MIMO for many concurrent clients.' },
      { icon: 'plug', title: '2.5G PoE+ uplink', text: 'Multi-gig backhaul so the wired side never caps the air.' },
      { icon: 'shield', title: 'Enterprise security', text: 'WPA2 / WPA3, 802.1X / RADIUS, client and private-VLAN isolation.' },
      { icon: 'layers', title: 'Managed or standalone', text: 'Runs under Newbridge Controller and CMC, cloud or on-premise.' },
      { icon: 'refresh', title: 'The value pick', text: 'Where Wi-Fi 7 is not yet needed, a proven Wi-Fi 6 workhorse at the right economics.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz (dual-band)'],
        ['Spatial streams', '4×4 : 4'],
        ['Peak PHY rate', '2.4 GHz 1,148 · 5 GHz 2,402 Mbps'],
        ['Modulation', '1024-QAM, up to 160 MHz, OFDMA, MU-MIMO'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 2.5G PoE+'],
        ['LAN', '1 × 2.5G'],
      ]},
      { title: 'Placement', rows: [
        ['Form factor', 'Indoor ceiling'],
        ['Best for', 'Offices, campuses, retail'],
      ]},
    ],
    datasheet: '/downloads/NB-AP644-C-Datasheet.pdf',
  },
  {
    slug: 'nb-ap622-c',
    model: 'NB-AP622-C',
    name: 'Indoor Wi-Fi 6 Dual-Band 2×2 Ceiling Access Point',
    family: 'ceiling',
    familyLabel: 'Indoor ceiling',
    wifi: 'Wi-Fi 6',
    badges: ['Wi-Fi 6', 'Dual-band', 'Value'],
    summary:
      'Entry enterprise Wi-Fi 6 for the ceiling — 2×2:2 MU-MIMO on both bands for up to 1,775 Mbps, OFDMA, and 802.3at PoE+ powering from a single cable.',
    phyRate: '1.775 Gbps',
    bands: 'Dual-band · 2.4 / 5 GHz',
    streams: '2×2 : 2',
    uplink: '1G PoE+',
    poe: '802.3at',
    sixGhz: 'none',
    image: '/images/products/ap622-c.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '1.775 Gbps' },
      { label: 'Spatial streams', value: '2×2 : 2' },
      { label: 'Wired uplink', value: '1G PoE+' },
      { label: 'Wi-Fi', value: '802.11ax' },
    ],
    features: [
      { icon: 'bolt', title: 'Wi-Fi 6 efficiency', text: '1024-QAM, up to 80 MHz channels, OFDMA and MU-MIMO serve several clients in one transmission.' },
      { icon: 'cpu', title: 'Qualcomm quad-core', text: 'A quad-core 64-bit Arm platform with 1 GB of memory holds steady under concurrency.' },
      { icon: 'plug', title: 'One-cable install', text: 'Gigabit 802.3at PoE+ uplink plus a Gigabit LAN port; DC 12 V where PoE is not present.' },
      { icon: 'shield', title: 'Enterprise security', text: 'WPA2 / WPA3, 802.1X / RADIUS, client and private-VLAN isolation.' },
      { icon: 'layers', title: 'Managed or standalone', text: 'Runs under Newbridge Controller and CMC, cloud or on-premise.' },
      { icon: 'refresh', title: 'Coverage at scale', text: 'Hospitality, hostels, hotspots and classrooms where coverage matters more than peak speed.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz (dual-band)'],
        ['Spatial streams', '2×2 : 2'],
        ['Peak PHY rate', '2.4 GHz 574 · 5 GHz 1,201 Mbps'],
        ['Modulation', '1024-QAM, up to 80 MHz, OFDMA, MU-MIMO'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 1G, 802.3at PoE+'],
        ['LAN', '1 × 1G'],
      ]},
      { title: 'Power & physical', rows: [
        ['Power', 'PoE 802.3at, or DC 12 V / 2 A'],
        ['Consumption', '≤ 24 W'],
        ['Dimensions', '186 × 186 × 36 mm'],
        ['Mounting', 'Ceiling or wall'],
      ]},
    ],
    datasheet: '/downloads/NB-AP622-C-Datasheet.pdf',
  },
  {
    slug: 'nb-ap622-wp',
    model: 'NB-AP622-WP',
    name: 'Hospitality Wi-Fi 6 Wall-Plate Access Point with Built-in Switch',
    family: 'wall-plate',
    familyLabel: 'Wall-plate',
    wifi: 'Wi-Fi 6',
    badges: ['Wi-Fi 6', 'Wall-plate', 'Hospitality'],
    summary:
      'A Wi-Fi 6 in-room access point with a built-in wired switch — up to 2,976 Mbps with 160 MHz on 5 GHz, plus PoE+ uplink, PoE-out, three LAN ports, RJ45 pass-through and USB.',
    phyRate: '2.976 Gbps',
    bands: 'Dual-band · 2.4 / 5 GHz',
    streams: '2×2',
    uplink: '1G PoE+ · PoE-out · 3× LAN',
    poe: '802.3at',
    sixGhz: 'none',
    image: '/images/products/ap622-wp.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '2.976 Gbps' },
      { label: 'Spatial streams', value: '2×2 : 2' },
      { label: 'In-room ports', value: '3× LAN + PoE-out' },
      { label: 'Uplink', value: '1G PoE+' },
    ],
    features: [
      { icon: 'plug', title: 'One cable per room', text: 'A single PoE+ uplink powers the AP and feeds a built-in switch — no separate in-room switch.' },
      { icon: 'server', title: 'Built-in wired switch', text: 'Three LAN ports plus an 802.3af PoE-out downlink for an IP phone or TV box, and an RJ45 1:1 pass-through.' },
      { icon: 'bolt', title: '160 MHz Wi-Fi 6', text: '1024-QAM, 160 MHz channels on 5 GHz, OFDMA and MU-MIMO in every room.' },
      { icon: 'users', title: 'Guest onboarding ready', text: 'Pairs with Newbridge IAM captive portal for branded splash pages and per-guest policy.' },
      { icon: 'shield', title: 'Per-guest isolation', text: 'WPA2 / WPA3-PSK, client isolation and private-VLAN keep rooms apart.' },
      { icon: 'layers', title: 'Managed or standalone', text: 'Runs under Newbridge Controller and CMC, cloud or on-premise.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz (dual-band)'],
        ['Spatial streams', '2×2'],
        ['Peak PHY rate', '2.4 GHz 574 · 5 GHz 2,402 Mbps'],
        ['Modulation', '1024-QAM, up to 160 MHz, OFDMA, MU-MIMO'],
        ['Capacity', 'Up to 128 clients per AP'],
      ]},
      { title: 'In-room wired', rows: [
        ['Uplink', '1 × 1G PoE+ (802.3at)'],
        ['PoE-out', '1 × 1G downlink (802.3af)'],
        ['LAN', '3 × 1G'],
        ['Extras', 'RJ45 1:1 pass-through · console · USB 2.0'],
      ]},
      { title: 'Placement', rows: [
        ['Form factor', 'In-wall / wall-plate, 160 × 86 × 29 mm'],
        ['Best for', 'Hotels, dormitories, serviced apartments'],
      ]},
    ],
    datasheet: '/downloads/NB-AP622-WP-Datasheet.pdf',
  },
  {
    slug: 'nb-ap722-h',
    model: 'NB-AP722-H',
    name: 'Outdoor Wi-Fi 7 Tri-Radio Access Point',
    family: 'outdoor',
    familyLabel: 'Outdoor',
    wifi: 'Wi-Fi 7',
    badges: ['Wi-Fi 7', 'Outdoor', 'Dual 5 GHz'],
    summary:
      'A hardened outdoor AP with 2.4 GHz plus two independent 5 GHz radios for up to 6.45 Gbps — 160 MHz channels, MLO, six external N-type omni antennas and a 10G SFP+ / 2.5G 802.3bt PoE uplink.',
    phyRate: '6.452 Gbps',
    bands: '2.4 GHz + dual 5 GHz',
    streams: '2×2 per radio',
    uplink: '2.5G 802.3bt PoE · 10G SFP+',
    poe: '802.3bt',
    sixGhz: 'none',
    image: '/images/products/ap722-h.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '6.452 Gbps' },
      { label: 'Radios', value: '2.4 + dual 5 GHz' },
      { label: 'Wired uplink', value: '2.5G 802.3bt PoE' },
      { label: 'Antennas', value: '6 × N-type omni' },
    ],
    features: [
      { icon: 'antenna', title: 'Two independent 5 GHz radios', text: 'Double the 5 GHz capacity for coverage and backhaul without stealing airtime from clients.' },
      { icon: 'shield', title: 'Outdoor hardened', text: 'Integrated lightning-protection board, ESD ±15 kV air / ±8 kV contact, and -30 °C to 70 °C operation.' },
      { icon: 'plug', title: '10G fibre uplink', text: 'A 10G SFP+ data port plus 2.5G 802.3bt PoE for long runs across a campus or yard.' },
      { icon: 'link', title: 'Multi-Link Operation', text: '160 MHz channels and MLO keep outdoor links stable under load.' },
      { icon: 'globe', title: 'External antennas', text: 'Six N-type omni antennas included — aim coverage where the site needs it.' },
      { icon: 'layers', title: 'Cloud or on-prem managed', text: 'Standalone web GUI, or under Newbridge Controller / CMC.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz + two independent 5 GHz radios'],
        ['Spatial streams', '2×2 per radio'],
        ['Peak PHY rate', '2.4 GHz 688 · 5 GHz 2,882 ×2 Mbps'],
        ['Channel width', 'up to 160 MHz · MLO'],
        ['Antennas', '6 × external N-type omni (included)'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 2.5G, 802.3bt PoE'],
        ['Fibre', '1 × 10G SFP+ (data only)'],
      ]},
      { title: 'Outdoor hardening', rows: [
        ['Protection', 'Integrated lightning-protection board'],
        ['ESD', '±15 kV air / ±8 kV contact'],
        ['Surge', '4 kV common mode / 2 kV differential'],
        ['Operating temp', '-30 °C to 70 °C'],
      ]},
    ],
    datasheet: '/downloads/NB-AP722-H-Datasheet.pdf',
  },
  {
    slug: 'nb-ap744-h',
    model: 'NB-AP744-H',
    name: 'Outdoor IP67 Wi-Fi 7 Tri-Band Access Point',
    family: 'outdoor',
    familyLabel: 'Outdoor',
    wifi: 'Wi-Fi 7',
    flagship: true,
    badges: ['Wi-Fi 7', 'Outdoor IP67', 'Flagship'],
    summary:
      'The outdoor flagship. IP67-rated, 4×4 across 2.4, 5 and 6 GHz for up to 18.67 Gbps, with 320 MHz channels, MLO, eight external 6 dBi omni antennas and a 10G 802.3bt PoE / 10G SFP+ uplink.',
    phyRate: '18.67 Gbps',
    bands: 'Tri-band · 2.4 / 5 / 6 GHz',
    streams: '4×4',
    uplink: '10G 802.3bt PoE · 2.5G · 10G SFP+',
    poe: '802.3bt',
    sixGhz: 'outdoor-unavailable',
    image: '/images/products/ap744-h.png',
    stats: [
      { label: 'Aggregate PHY rate', value: '18.67 Gbps' },
      { label: 'Spatial streams', value: '4×4' },
      { label: 'Ingress rating', value: 'IP67' },
      { label: 'Antennas', value: '8 × 6 dBi omni' },
    ],
    features: [
      { icon: 'shield', title: 'IP67 hardened', text: 'Fully sealed against dust and water for rooftops, yards, perimeters and transport hubs.' },
      { icon: 'bolt', title: 'Flagship Wi-Fi 7', text: '4×4 tri-band, 320 MHz channels and 4096-QAM for up to 18.67 Gbps of outdoor capacity.' },
      { icon: 'plug', title: '10G PoE uplink', text: 'A 10G 802.3bt PoE uplink plus 10G SFP+ fibre — no backhaul bottleneck outdoors.' },
      { icon: 'antenna', title: 'Eight external antennas', text: 'Eight 6 dBi omni antennas included for shaping wide-area coverage.' },
      { icon: 'link', title: 'Multi-Link Operation', text: 'MLO steers flows across bands to hold links stable through weather and distance.' },
      { icon: 'layers', title: 'Managed at scale', text: 'Fat AP and Thin AP modes; managed by Newbridge Controller / CMC.' },
    ],
    specGroups: [
      { title: 'Radio', rows: [
        ['Bands', '2.4 GHz · 5 GHz · 6 GHz (tri-band)'],
        ['Spatial streams', '4×4 per band'],
        ['Peak PHY rate', '2.4 GHz 1,376 · 5 GHz 5,764 · 6 GHz 11,528 Mbps'],
        ['Channel width', 'up to 320 MHz · MLO'],
        ['Antennas', '8 × external 6 dBi omni (included)'],
      ]},
      { title: 'Wired', rows: [
        ['Uplink', '1 × 10G, 802.3bt PoE'],
        ['LAN', '1 × 2.5G'],
        ['Fibre', '1 × 10G SFP+'],
      ]},
      { title: 'Outdoor hardening', rows: [
        ['Ingress', 'IP67'],
        ['ESD', '±8 kV air / ±6 kV contact'],
        ['Surge', '2 kV common mode / 1 kV differential'],
      ]},
    ],
    datasheet: '/downloads/NB-AP744-H-Datasheet.pdf',
  },
];

export const injectors = [
  { model: 'NB-INJ-60W', text: '60 W PoE injector for single-AP power where a PoE switch is not present.' },
  { model: 'NB-INJ-90W', text: '90 W PoE injector for 802.3bt / 10G-class access points.' },
];

/* ------------------------------------------------------------------ Platform */

export interface PlatformProduct {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  summary: string;
  modules: string[];
  reports: number;
  icon: string;
  features: Feature[];
  datasheet: string;
}

export const platformProducts: PlatformProduct[] = [
  {
    slug: 'controller',
    name: 'Newbridge Controller',
    short: 'Controller',
    tagline: 'WLAN Controller — cloud or on-premise, one console',
    summary:
      'Enterprise WLAN management and predictive intelligence, delivered as a serverless cloud subscription or an on-premise appliance. Deploy, monitor and tune an entire estate of access points from one pane of glass.',
    modules: ['Network Controller'],
    reports: 11,
    icon: 'gauge',
    features: [
      { icon: 'scan', title: 'Zero-touch provisioning', text: 'Register a serial and MAC and the device pulls its own configuration — no on-site engineer.' },
      { icon: 'refresh', title: 'Automated rolling upgrades', text: 'Update the fleet sequentially, scheduled off-peak, so most of the network stays live.' },
      { icon: 'activity', title: 'Live Link telemetry', text: 'Throughput per interface, CPU, memory, temperature, channel utilisation and PoE load — with one-click reboot.' },
      { icon: 'map', title: 'Sites & floor plans', text: 'Sites, groups, floor plans, AP templates and bulk radio configuration.' },
      { icon: 'chart', title: '11 report templates', text: 'Access-point reporting, exportable and schedulable to PDF, XLSX or CSV.' },
      { icon: 'lock', title: 'Split-plane privacy', text: 'Only management data reaches the control plane. User traffic never leaves the site.' },
    ],
    datasheet: '/downloads/Newbridge-Controller-Datasheet.pdf',
  },
  {
    slug: 'iam',
    name: 'Newbridge IAM',
    short: 'IAM',
    tagline: 'Identity & Access Management — RADIUS and captive portal',
    summary:
      'Carrier-grade AAA and guest onboarding from one console. Authenticate employees, issue vouchers to visitors, onboard BYOD devices and run branded captive portals across every site — with an optional on-premise Gateway.',
    modules: ['RADIUS', 'Captive Portal'],
    reports: 16,
    icon: 'users',
    features: [
      { icon: 'users', title: 'One identity directory', text: 'Permanent users, vouchers, BYOD devices and social logins, all in one place.' },
      { icon: 'shield', title: 'Policy profiles', text: 'Bind bandwidth, quota and session limits per identity class, from reusable components.' },
      { icon: 'globe', title: 'Branded captive portals', text: 'Per-site or per-SSID splash pages with a terms-and-conditions editor and configurable login methods.' },
      { icon: 'document', title: 'Surveys & campaigns', text: 'Capture structured visitor data and run advertisement campaigns with per-campaign reporting.' },
      { icon: 'chart', title: '16 report templates', text: 'Session detail records, usage by user and voucher lifecycle across RADIUS and portal.' },
      { icon: 'plug', title: 'Optional Gateway', text: 'Add the on-premise Gateway when internet access management belongs inside the building.' },
    ],
    datasheet: '/downloads/Newbridge-IAM-Datasheet.pdf',
  },
  {
    slug: 'cmc',
    name: 'Newbridge CMC',
    short: 'CMC',
    tagline: 'Centralised Management Central — every module, one licence',
    summary:
      'The complete platform. Network Controller for Wi-Fi, RADIUS for authentication, captive portal for guest access, and on-premise edge services — one licence, one console, one audit trail. Cloud or on-premise.',
    modules: ['Network Controller', 'RADIUS', 'Captive Portal', 'On-Premise'],
    reports: 27,
    icon: 'layers',
    features: [
      { icon: 'layers', title: 'Complete module set', text: 'Network Controller, RADIUS and captive portal on one licence — plus On-Premise wherever a Gateway is deployed.' },
      { icon: 'scan', title: 'One audit trail', text: 'The AP, the identity, the portal and the policy that shaped a session are reported from one console.' },
      { icon: 'server', title: 'Deploy it your way', text: 'The same console and features as a cloud subscription or an on-premise appliance — a deployment choice, not a feature trade.' },
      { icon: 'lock', title: 'User traffic stays local', text: 'Split-plane architecture sends only management and accounting data to the control plane.' },
      { icon: 'chart', title: '27 report templates', text: '11 for access points, 9 for RADIUS, 7 for captive portal — on demand or scheduled.' },
      { icon: 'users', title: 'Many tenants, one pane', text: 'Isolated sites and realms in a single account, with role-based permissions per cloud or per site.' },
    ],
    datasheet: '/downloads/Newbridge-CMC-Datasheet.pdf',
  },
];

/** The 4-module × product matrix on the platform overview page. */
export const moduleMatrix = {
  modules: ['Network Controller', 'RADIUS', 'Captive Portal', 'On-Premise'],
  columns: [
    { key: 'controller', label: 'Controller', on: [true, false, false, false] },
    { key: 'iam', label: 'IAM', on: [false, true, true, false] },
    { key: 'cmc-cloud', label: 'CMC · cloud', on: [true, true, true, false] },
    { key: 'cmc-onprem', label: 'CMC · + Gateway', on: [true, true, true, true] },
  ],
  note: 'Cloud CMC enables three modules. The On-Premise module runs on the NB-IAMG Gateway appliance and is available in on-premise deployments only.',
};

export const gateway = {
  name: 'Newbridge Gateway & Appliances',
  sizing: [
    ['NB-IAMG-980', 'Up to 980 concurrent devices'],
    ['NB-IAMG-2980', 'Up to 2,980 concurrent devices'],
    ['NB-IAMG-4980', 'Up to 4,980 concurrent devices'],
  ] as [string, string][],
  appliances: [
    ['NB-9180', 'Up to 180 managed access points'],
    ['NB-9480', 'Up to 480 managed access points'],
    ['NB-9980', 'Up to 980 managed access points'],
  ] as [string, string][],
};

/* ------------------------------------------------------------------ Services & solutions */

export const services: Feature[] = [
  { icon: 'shield', title: 'Newbridge Support', text: 'Bundled software and hardware support in one- to five-year terms — updates, fixes and remote assistance for access points, appliances and gateways.' },
  { icon: 'refresh', title: 'VCARE', text: 'Next-business-day advance hardware replacement plus hardware and software support, in one- to five-year terms.' },
  { icon: 'cloud', title: 'Cloud subscriptions', text: 'Per-access-point annual subscriptions for Controller, IAM or CMC — software support included for the term.' },
  { icon: 'scan', title: 'Professional services', text: 'Testing, commissioning and user-acceptance testing to hand over a network that is proven, not just installed.' },
  { icon: 'users', title: 'Administrator training', text: 'Structured, hands-on training so your team runs the platform with confidence.' },
];

export interface FlowNode {
  icon: string;
  label: string;
  sub?: string;
}
export interface Solution {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  summary: string;
  points: string[];
  services: Feature[];
  diagramTitle: string;
  diagramIntro: string;
  flow: FlowNode[];
  sectors: string[];
}

export const solutions: Solution[] = [
  {
    slug: 'structured-cabling',
    title: 'Structured Cabling & Fibre',
    icon: 'server',
    tagline: 'The physical layer everything else runs on.',
    summary: 'The cabling and fibre plant underneath every network — surveyed, installed, tested and certified, then documented for handover.',
    points: ['Copper and fibre plant', 'Inter-building fibre backbone', 'Testing & certification', 'Containment and racks', 'As-built documentation'],
    services: [
      { icon: 'scan', title: 'Survey & design', text: 'Site survey, pathway and cabinet design, and a bill of materials matched to the building.' },
      { icon: 'plug', title: 'Copper & fibre install', text: 'Cat6 / Cat6A copper and single- or multi-mode fibre, neatly dressed and labelled.' },
      { icon: 'link', title: 'Backbone & risers', text: 'Inter-building and inter-floor fibre backbone, splicing and termination.' },
      { icon: 'gauge', title: 'Test & certify', text: 'Every link tested and certified to standard, with results handed over.' },
      { icon: 'server', title: 'Racks & containment', text: 'Cabinets, trunking, tray and cable management built to last.' },
      { icon: 'document', title: 'As-built documentation', text: 'Labelling schedules and as-built drawings for a clean handover.' },
    ],
    diagramTitle: 'How we build the cabling plant',
    diagramIntro: 'A structured hierarchy from the comms room down to every outlet — certified and documented end to end.',
    flow: [
      { icon: 'server', label: 'Comms room / MDF', sub: 'Fibre entry & core patching' },
      { icon: 'link', label: 'Fibre backbone', sub: 'OS2 / OM4 between floors' },
      { icon: 'layers', label: 'Floor distributor', sub: 'Per-floor switch & patch' },
      { icon: 'plug', label: 'Cat6A horizontal', sub: 'To every outlet & AP' },
      { icon: 'gauge', label: 'Certified & labelled', sub: 'Tested and documented' },
    ],
    sectors: ['education', 'hospitality', 'enterprise'],
  },
  {
    slug: 'enterprise-networking',
    title: 'Enterprise Networking',
    icon: 'globe',
    tagline: 'Switching, routing, firewall and Wi-Fi as one network.',
    summary: 'A network designed as a whole — core to edge, wired and wireless — segmented, resilient and managed from one place.',
    points: ['Managed and PoE switching', 'Routing & firewalls', 'Newbridge enterprise Wi-Fi', 'Segmentation & VLANs', 'High-availability design'],
    services: [
      { icon: 'server', title: 'Switching', text: 'Core, distribution and access switching, with PoE for access points, phones and cameras.' },
      { icon: 'shield', title: 'Routing & firewall', text: 'Edge routing, firewalling and secure, policy-based internet access.' },
      { icon: 'wifi', title: 'Newbridge Wi-Fi', text: 'Enterprise Wi-Fi 7 designed into the wired network and managed from one console.' },
      { icon: 'layers', title: 'Segmentation', text: 'VLANs and policy that keep guests, staff, IoT and cameras apart.' },
      { icon: 'activity', title: 'High availability', text: 'Redundant links and devices so the network stays up under fault.' },
      { icon: 'lock', title: 'Access control', text: 'Identity-driven admission for wired and wireless clients.' },
    ],
    diagramTitle: 'The network architecture',
    diagramIntro: 'A layered design from the secure edge to the endpoint — segmented with VLANs and built for high availability.',
    flow: [
      { icon: 'shield', label: 'Firewall', sub: 'Secure internet edge' },
      { icon: 'globe', label: 'Core switch', sub: 'High-speed backbone' },
      { icon: 'server', label: 'Distribution', sub: 'Aggregation & routing' },
      { icon: 'plug', label: 'Access + PoE', sub: 'Switches for endpoints' },
      { icon: 'wifi', label: 'Wi-Fi & devices', sub: 'APs, phones, cameras' },
    ],
    sectors: ['education', 'hospitality', 'enterprise'],
  },
  {
    slug: 'servers-storage',
    title: 'Servers, Storage & NAS',
    icon: 'cpu',
    tagline: 'Compute and storage, built and integrated.',
    summary: 'Servers and storage supplied, built and commissioned — with backup and disaster recovery you can actually restore from.',
    points: ['Server supply & build', 'NAS and storage arrays', 'Virtualisation', 'Backup & disaster recovery', 'Migration & commissioning'],
    services: [
      { icon: 'cpu', title: 'Server supply & build', text: 'Rack and tower servers, specced, supplied and built to the workload.' },
      { icon: 'server', title: 'Storage & NAS', text: 'NAS appliances and storage arrays for files, media and backup.' },
      { icon: 'layers', title: 'Virtualisation', text: 'Consolidate workloads onto a resilient virtual platform.' },
      { icon: 'refresh', title: 'Backup & DR', text: 'Scheduled backup and disaster recovery, tested end to end.' },
      { icon: 'document', title: 'File services', text: 'Shared file services with the right access controls.' },
      { icon: 'scan', title: 'Migration', text: 'Migration and commissioning with data intact.' },
    ],
    diagramTitle: 'How the data flows',
    diagramIntro: 'Production on resilient compute and storage, protected by backup and a tested recovery path.',
    flow: [
      { icon: 'cpu', label: 'Compute', sub: 'Virtualised hosts' },
      { icon: 'server', label: 'Shared storage', sub: 'NAS & arrays' },
      { icon: 'refresh', label: 'Backup', sub: 'Scheduled & verified' },
      { icon: 'shield', label: 'Disaster recovery', sub: 'Off-site / second site' },
    ],
    sectors: ['education', 'hospitality', 'enterprise'],
  },
  {
    slug: 'security-surveillance',
    title: 'Security & Surveillance',
    icon: 'shield',
    tagline: 'IP surveillance integrated with the network.',
    summary: 'CCTV and video management designed onto the same managed network as everything else, tied into access control.',
    points: ['IP CCTV & NVR', 'Video management (VMS) integration', 'Access control', 'Network integration', 'As-built documentation'],
    services: [
      { icon: 'scan', title: 'CCTV design', text: 'Camera selection and coverage design for the site.' },
      { icon: 'server', title: 'NVR & storage', text: 'Recording and storage sized to the retention you need.' },
      { icon: 'layers', title: 'VMS integration', text: 'Video-management-system integration and customisation.' },
      { icon: 'lock', title: 'Access control', text: 'Door access and network access control, tied together.' },
      { icon: 'globe', title: 'Network integration', text: 'Surveillance designed onto the same managed, segmented network.' },
      { icon: 'document', title: 'As-built documentation', text: 'Camera schedules and as-built drawings for handover.' },
    ],
    diagramTitle: 'The surveillance architecture',
    diagramIntro: 'Cameras to control room over one managed, segmented network — integrated with access control.',
    flow: [
      { icon: 'scan', label: 'IP cameras', sub: 'Coverage by zone' },
      { icon: 'plug', label: 'PoE switching', sub: 'Power + data, one cable' },
      { icon: 'server', label: 'NVR & storage', sub: 'Recording & retention' },
      { icon: 'layers', label: 'VMS', sub: 'Live view & playback' },
      { icon: 'users', label: 'Operators', sub: 'Workstation & mobile' },
    ],
    sectors: ['education', 'hospitality', 'enterprise'],
  },
  {
    slug: 'software-managed-services',
    title: 'Software & Managed Services',
    icon: 'sparkles',
    tagline: 'The software and the contracts that keep it running.',
    summary: 'Application and custom software, the integrations that tie systems together, and the maintenance contracts that keep everything healthy.',
    points: ['Application & custom software', 'Maintenance & support contracts', 'Licences & subscriptions', 'Domain & DNS services', 'Documentation & training'],
    services: [
      { icon: 'sparkles', title: 'Application software', text: 'Application and custom software built for the workflow.' },
      { icon: 'link', title: 'Integration', text: 'Connectors that tie systems and data together.' },
      { icon: 'refresh', title: 'Maintenance & support', text: 'Support and maintenance contracts that keep it healthy.' },
      { icon: 'document', title: 'Licences & subscriptions', text: 'Software licences and cloud subscriptions, managed for you.' },
      { icon: 'globe', title: 'Domain & DNS', text: 'Domain registration and DNS services.' },
      { icon: 'users', title: 'Docs & training', text: 'Documentation and training so your team owns it.' },
    ],
    diagramTitle: 'How we keep it running',
    diagramIntro: 'A managed loop that keeps systems healthy, current and accountable.',
    flow: [
      { icon: 'activity', label: 'Monitor', sub: '24/7 health & alerts' },
      { icon: 'users', label: 'Support', sub: 'Helpdesk & SLAs' },
      { icon: 'refresh', label: 'Patch & update', sub: 'Security & versions' },
      { icon: 'chart', label: 'Report', sub: 'Usage & posture' },
    ],
    sectors: ['education', 'hospitality', 'enterprise'],
  },
];

export interface Industry {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  points: string[];
}

export const industries: Industry[] = [
  {
    slug: 'education',
    title: 'Education & Campus',
    icon: 'building',
    summary: 'Campus-wide Wi-Fi with student and BYOD onboarding, backed by structured cabling.',
    points: ['Lecture-hall and dormitory coverage', 'IAM captive portal for student / BYOD onboarding', 'Campus fibre backbone', 'Surveillance and access control'],
  },
  {
    slug: 'hospitality',
    title: 'Hospitality',
    icon: 'wifi',
    summary: 'In-room Wi-Fi 7 on a wall-plate built for hotels, with branded guest onboarding.',
    points: ['NB-AP722-WP wall-plate — one cable per room', 'Captive-portal guest onboarding', 'Wi-Fi-as-a-Service, zero-CAPEX', 'Public-area and outdoor coverage'],
  },
  {
    slug: 'enterprise',
    title: 'Enterprise & Manufacturing',
    icon: 'cpu',
    summary: 'Plant-wide wireless, surveillance and servers integrated into one estate.',
    points: ['High-density and outdoor Wi-Fi 7', 'IP surveillance and NAC', 'Servers, storage and backup', 'On-premise or cloud management'],
  },
];

/* ------------------------------------------------------------------ Navigation */

const apFamilies = [['ceiling', 'Indoor ceiling'], ['wall-plate', 'Wall-plate'], ['outdoor', 'Outdoor']] as const;

export const nav = {
  newbridge: {
    label: 'Newbridge',
    href: '/newbridge',
    groups: [
      {
        title: 'Access Points',
        items: [
          { label: 'Wi-Fi Access Points', href: '/newbridge/access-points', note: 'Family & comparison' },
          ...apFamilies.map(([key, label]) => ({
            label,
            href: `/newbridge/access-points#${key}`,
            models: accessPoints.filter((ap) => ap.family === key).map((ap) => ({ label: ap.model.replace('NB-', ''), href: `/newbridge/access-points/${ap.slug}` })),
          })),
        ],
      },
      {
        title: 'Platform',
        items: [
          { label: 'Platform Overview', href: '/newbridge/platform', note: '3 products · 4 modules' },
          { label: 'Newbridge Controller', href: '/newbridge/platform/controller', note: 'WLAN management' },
          { label: 'Newbridge IAM', href: '/newbridge/platform/iam', note: 'RADIUS & captive portal' },
          { label: 'Newbridge CMC', href: '/newbridge/platform/cmc', note: 'Every module' },
          { label: 'Gateway & Appliances', href: '/newbridge/platform/gateway', note: 'On-premise edge' },
        ],
      },
      {
        title: 'Go to Market',
        items: [
          { label: 'Wi-Fi as a Service', href: '/newbridge/waas', note: 'Zero-CAPEX' },
          { label: 'Support & Services', href: '/newbridge/services', note: 'Support · VCARE · training' },
          { label: 'Become a Partner', href: '/newbridge/partners', note: 'Channel program' },
        ],
      },
    ],
  },
  solutions: {
    label: 'Solutions',
    href: '/solutions',
    items: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}`, note: s.tagline })),
  },
  links: [
    { label: 'Downloads', href: '/downloads' },
  ],
} as const;
