/**
 * Delivery methodology per solution — the practical project workflow (phases +
 * the deliverable each produces), the artifacts a client receives at handover,
 * and the standards the work conforms to. Drafted from standard SI practice;
 * review against how the team actually operates and adjust before publishing.
 */
export interface DeliveryPhase {
  phase: string;
  deliverable: string;
  icon: string;
}
export interface Assurance {
  title: string;
  text: string;
}
export interface SolutionDelivery {
  workflow: DeliveryPhase[];
  deliverables: string[];
  assurance: Assurance[];
}

export const solutionDelivery: Record<string, SolutionDelivery> = {
  'structured-cabling': {
    workflow: [
      { phase: 'Site Survey & Scoping', deliverable: 'Signed-off site survey report with pathway routes, measured cable runs, riser/containment routes and outlet counts', icon: 'scan' },
      { phase: 'Cabling Design', deliverable: 'Signed-off design pack: floor-plan cable routes, rack elevations, backbone topology and port/labelling schedules', icon: 'map' },
      { phase: 'Procurement & RAMS', deliverable: 'Approved bill of materials plus method statement, RAMS and permit-to-work before any site mobilisation', icon: 'document' },
      { phase: 'Containment & Rack Build', deliverable: 'Installed cable tray, trunking, cabinets and rack build inspected and signed off against the design', icon: 'building' },
      { phase: 'Cable & Fibre Install', deliverable: 'Terminated Cat6/6A outlets and fusion-spliced fibre backbone, with OTDR splice traces logged per strand', icon: 'link' },
      { phase: 'Test & Certification', deliverable: '100%-pass Fluke DSX permanent-link copper reports and bidirectional OTDR / light-source fibre certification', icon: 'gauge' },
      { phase: 'As-Built Handover', deliverable: 'As-built handover pack, labelling schedule and system warranty registration signed off at final acceptance', icon: 'check' },
    ],
    deliverables: [
      'As-built drawings (floor-plan cable routes, rack elevations and backbone topology) issued in PDF and native CAD',
      'Copper certification reports — per-outlet permanent-link results from a calibrated field tester (e.g. Fluke DSX)',
      'Fibre certification reports — bidirectional OTDR traces plus insertion-loss / light-source-and-power-meter results per strand',
      'Port, patch and cable labelling schedule with the ANSI/TIA-606 administration record',
      'Operation & maintenance handover manual covering rack layouts, patching schedules and moves-adds-changes guidance',
      'System performance warranty certificate covering the installed copper and fibre plant',
    ],
    assurance: [
      { title: 'Cabling performance', text: 'Copper and fibre plant is delivered to TIA-568 / ISO/IEC 11801 transmission and ISO/IEC 14763-3 fibre-testing requirements, with every link 100% certified before acceptance.' },
      { title: 'Labelling & administration', text: 'All outlets, patch panels, cabinets and pathways are labelled and documented to ANSI/TIA-606 administration, with pathways and bonding installed to TIA-569 and ANSI/J-STD-607 earthing practice.' },
      { title: 'Workmanship warranty', text: 'The installed system carries a manufacturer-backed performance warranty on the certified channels, supported by a defect-liability period covering workmanship and termination quality.' },
    ],
  },
  'enterprise-networking': {
    workflow: [
      { phase: 'Survey & Requirements', deliverable: 'Site survey report & signed requirements matrix (user counts, coverage zones, port density, uplink and power constraints)', icon: 'scan' },
      { phase: 'Solution Design', deliverable: 'Signed-off HLD/LLD design pack: core-to-edge topology, IP addressing schema, VLAN segmentation and HA/failover design', icon: 'map' },
      { phase: 'Procurement & Staging', deliverable: 'Approved bill of materials and bench-staged, pre-configured switches, routers, firewalls and Wi-Fi controllers ready for site', icon: 'server' },
      { phase: 'Cabling & Installation', deliverable: 'Method statement & RAMS, rack build and structured cabling runs installed and labelled to schedule', icon: 'plug' },
      { phase: 'Testing & Certification', deliverable: 'Fluke DSX copper/fibre certification reports plus post-installation Wi-Fi validation heatmaps', icon: 'gauge' },
      { phase: 'Commissioning & Cutover', deliverable: 'Commissioning & UAT sign-off: firewall policy, NAC enrolment, VLAN routing and witnessed HA failover proven live', icon: 'bolt' },
      { phase: 'Handover & Support', deliverable: 'As-built handover pack, O&M manual and warranty activation with support SLA in force', icon: 'check' },
    ],
    deliverables: [
      'As-built network drawings (physical and logical topology, core-to-edge) with the IP addressing schema and VLAN segmentation plan',
      'Fluke DSX copper and fibre certification reports and the post-install Wi-Fi validation survey with coverage heatmaps',
      'Device configuration backups, firewall rule base and Network Access Control policy matrix, with admin credentials issued in an encrypted vault',
      'Operations & maintenance (O&M) manual including hardening baseline, HA failover runbook and fault-escalation procedure',
      'Hardware and software licensing register with warranty certificates and manufacturer support-entitlement details',
      'Support SLA schedule defining response and restoration targets, contact tree and preventive-maintenance calendar',
    ],
    assurance: [
      { title: 'Structured cabling certified to ISO/IEC 11801', text: 'All copper and fibre links are delivered to ISO/IEC 11801 and TIA-568 performance classes with ANSI/TIA-606 labelling, and every channel is 100% certified before sign-off.' },
      { title: 'Segmentation & hardening to ISO/IEC 27001', text: 'The network is designed, segmented and hardened in line with ISO/IEC 27001 controls and CIS benchmark baselines, with high-availability pairs proven through witnessed failover testing at commissioning.' },
      { title: 'Warranty & workmanship assurance', text: 'The installation carries a workmanship warranty backed by full manufacturer warranty pass-through on all hardware, with the agreed support SLA in force from the day of handover.' },
    ],
  },
  'servers-storage': {
    workflow: [
      { phase: 'Survey & Requirements', deliverable: 'Workload, capacity and DR requirements assessment with current-state inventory', icon: 'scan' },
      { phase: 'Solution Design & Sizing', deliverable: 'Signed-off design pack: rack elevations, RAID/storage layout, virtualisation and DR topology', icon: 'document' },
      { phase: 'Procurement & Factory Staging', deliverable: 'Factory build, firmware baseline and 48-hour burn-in test report', icon: 'server' },
      { phase: 'Install & Rack Build', deliverable: 'Method statement & RAMS, with rack, power and structured-cabling as-installed record', icon: 'building' },
      { phase: 'Virtualisation & Storage Build', deliverable: 'Hypervisor cluster and storage array configuration record with LUN/volume schema', icon: 'layers' },
      { phase: 'Backup, DR & Migration', deliverable: 'Backup/DR runbook and witnessed migration cutover log with data-integrity reconciliation', icon: 'refresh' },
      { phase: 'Commissioning & Handover', deliverable: 'Commissioning & UAT sign-off with as-built handover pack', icon: 'check' },
    ],
    deliverables: [
      'As-built documentation pack: rack elevations, physical and logical topology diagrams, and labelled cabling schedule',
      'Storage and virtualisation configuration schema: RAID/LUN/volume layout, cluster settings, and VLAN/IP addressing register',
      'Backup and disaster recovery runbook with backup schedules, retention, RPO/RTO targets and step-by-step restore procedures',
      'Data migration report with pre- and post-cutover checksum reconciliation and integrity-validation results',
      'Administrator credentials and access-control matrix, issued encrypted, with role and permission register',
      'Warranty certificates and support-entitlement register covering hardware cover, firmware baseline and maintenance schedule',
    ],
    assurance: [
      { title: 'Standards-based infrastructure build', text: 'Rack, power and cabling are delivered to ANSI/TIA-942 data-centre practice with ANSI/TIA-606 labelling and structured cabling certified to ISO/IEC 11801.' },
      { title: 'Data protection and recoverability', text: 'Backup and disaster recovery are delivered to the 3-2-1 backup rule with documented RPO/RTO targets and a witnessed test restore completed before sign-off.' },
      { title: 'Quality and warranty assurance', text: 'Work is delivered under an ISO 9001-aligned quality process, with manufacturer hardware warranties registered and a defined defects-liability and support period.' },
    ],
  },
  'security-surveillance': {
    workflow: [
      { phase: 'Site Survey & Scoping', deliverable: 'Site survey and security risk-assessment report with camera coverage plan, sightline analysis, lux/lighting conditions and mounting constraints', icon: 'scan' },
      { phase: 'System Design', deliverable: 'Signed-off design pack: camera location layouts, field-of-view drawings, storage/bandwidth calculations, retention model and network topology', icon: 'map' },
      { phase: 'Method Statement & Mobilisation', deliverable: 'Approved method statement and RAMS, project programme, and staged NVR/VMS build with factory acceptance test (FAT) records', icon: 'document' },
      { phase: 'Cabling & Network Backbone', deliverable: 'Structured cabling and PoE switching installed and Fluke DSX certified, with the surveillance VLAN provisioned on the managed network', icon: 'plug' },
      { phase: 'Installation & Integration', deliverable: 'Cameras, NVR storage, VMS and access-control readers installed, aligned, focused and integrated to a working recording chain', icon: 'building' },
      { phase: 'Testing & Commissioning', deliverable: 'Commissioning and UAT sign-off with camera-by-camera verification schedule, retention/failover tests and access-control event proofs', icon: 'gauge' },
      { phase: 'Handover & Support', deliverable: 'As-built handover pack, operator training, warranty activation and preventive-maintenance/support schedule', icon: 'download' },
    ],
    deliverables: [
      'As-built documentation set: camera location plans, cable-route drawings, rack elevations and network single-line diagrams',
      'IP addressing and VLAN schema for the segregated surveillance network, with switch-port and PoE budget records',
      'Fluke DSX cabling certification test reports and the ANSI/TIA-606 labelling schedule for every link and outlet',
      'VMS/NVR configuration records: camera register, recording and retention policy, motion/analytics rules, and administrator credentials handed over securely',
      'Commissioning and UAT sign-off report with camera-by-camera coverage verification and access-control integration evidence',
      'Operation & maintenance manual, equipment warranty certificates and the preventive-maintenance and support-response schedule',
    ],
    assurance: [
      { title: 'Interoperable IP video', text: 'Camera, NVR and VMS integration is delivered to the ONVIF standard (Profiles S, G and T), keeping recording and playback open rather than tied to a single vendor.' },
      { title: 'Certified structured cabling', text: 'All cabling is delivered to ISO/IEC 11801 and ANSI/TIA-568 with ANSI/TIA-606 labelling, and every link is Fluke DSX certified before sign-off.' },
      { title: 'Resilient recording and warranty', text: 'Recording is protected to the 3-2-1 backup principle on RAID-protected storage, and the installation carries a workmanship warranty backed by an SLA-defined support response.' },
    ],
  },
  'software-managed-services': {
    workflow: [
      { phase: 'Discovery & Scoping', deliverable: 'Signed-off scope of works and requirements specification with success criteria', icon: 'scan' },
      { phase: 'Solution Design', deliverable: 'Approved solution design and integration architecture pack (data flows, API/interface schemas, environment topology)', icon: 'map' },
      { phase: 'Licences & Provisioning', deliverable: 'Licence and subscription register issued; domain registered and DNS zone provisioned', icon: 'cloud' },
      { phase: 'Build & Integration', deliverable: 'Integrated application build deployed to staging with all connectors configured and verified', icon: 'plug' },
      { phase: 'Testing & UAT', deliverable: 'System and integration test reports plus User Acceptance Testing sign-off', icon: 'check' },
      { phase: 'Commissioning & Cutover', deliverable: 'Production go-live executed against a rollback plan with cutover sign-off', icon: 'bolt' },
      { phase: 'Handover & Managed Support', deliverable: 'As-built handover pack accepted and support desk / SLA activated', icon: 'shield' },
    ],
    deliverables: [
      'As-built solution and integration design document, including API/data-flow schemas and the environment configuration baseline',
      'Licence and subscription register with a renewal calendar, plus domain ownership and DNS zone records',
      'Source-code repository access, a build-and-deployment runbook, and administrator credentials transferred through a secured password vault',
      'UAT sign-off report with the full test-evidence pack (test cases, results and defect log)',
      'Administrator and end-user manuals with training materials and signed attendance sheets',
      'Executed maintenance and support contract stating the SLA response and resolution targets and the software warranty terms',
    ],
    assurance: [
      { title: 'Secure by design', text: 'Application and connectors are built to OWASP ASVS secure-coding practices and ISO/IEC 27001 information-security controls, with all credentials handed over via a secured vault.' },
      { title: 'Quality-managed delivery', text: 'Work is delivered under an ISO 9001 quality-managed process aligned to the ISO/IEC 12207 software lifecycle, with documented design, UAT and change-control gates.' },
      { title: 'Service continuity and data protection', text: 'Managed support is delivered through an ITIL-aligned service desk with backups kept to the 3-2-1 rule and personal data handled in line with Malaysia’s PDPA 2010.' },
    ],
  },
};
