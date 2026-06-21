import solar1 from "@/assets/proj-solar-1.jpg";
import solar2 from "@/assets/proj-solar-2.jpg";
import road1 from "@/assets/proj-road-1.jpg";
import road3 from "@/assets/proj-road-3.jpg";
import road4 from "@/assets/proj-road-4.jpg";
import build1 from "@/assets/proj-build-1.jpg";
import build2 from "@/assets/proj-build-2.jpg";
import build3 from "@/assets/proj-build-3.jpg";
import cctv from "@/assets/proj-cctv.jpg";
import solarCam from "@/assets/proj-solar-camera.jpg";
import aircon from "@/assets/proj-aircon.jpg";
import fridge from "@/assets/proj-fridge.png";
import rebar from "@/assets/hero-rebar.png";
import trussArray from "@/assets/proj-rebar-truss-array.png";
import lowboyTransport from "@/assets/proj-lowboy-equipment-transport.png";
import wallCladding from "@/assets/proj-wall-cladding.png";
import trussDelivery from "@/assets/proj-truss-delivery-site.jpg";
import rebarColumnMeasure from "@/assets/proj-rebar-column-measure.png";

export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  summary: string;
  highlights: string[];
  scope: string[];
  location: string;
};

export const projects: Project[] = [
  {
    slug: "rebar-truss-fabrication",
    title: "Rebar Truss Fabrication",
    category: "Building Construction",
    image: trussArray,
    summary:
      "Large-scale lattice rebar trusses fabricated and laid out on site ahead of installation — built to span and load specification.",
    highlights: ["Lattice trusses", "On-site fabrication", "Span-rated reinforcement", "Quality-checked"],
    scope: [
      "Bar bending and truss assembly to drawings",
      "Tying and spacer placement for structural integrity",
      "Pre-installation inspection and sign-off",
      "Staged laydown ready for lifting into position",
    ],
    location: "Zambia",
  },
  {
    slug: "heavy-equipment-transport",
    title: "Heavy Equipment Transport & Logistics",
    category: "Logistics",
    image: lowboyTransport,
    summary:
      "Lowboy trailer transport of heavy plant and machinery, coordinated for safe loading, hauling and site delivery.",
    highlights: ["Lowboy transport", "Plant & machinery", "Load securing", "Site delivery"],
    scope: [
      "Route planning and load assessment",
      "Secure chaining and load certification",
      "Escorted transport to site",
      "Safe offloading and positioning",
    ],
    location: "Zambia",
  },
  {
    slug: "wall-cladding-installation",
    title: "Wall Cladding Installation",
    category: "Building Construction",
    image: wallCladding,
    summary:
      "Insulated wall panel cladding fitted to a steel-framed structure by a fully PPE-equipped installation crew.",
    highlights: ["Insulated panels", "Steel-frame fixing", "PPE-compliant crew", "Weatherproof finish"],
    scope: [
      "Panel measuring, cutting and fitting",
      "Fixing to steel frame with sealed joints",
      "Alignment and level checks throughout",
      "Final weatherproofing and clean-up",
    ],
    location: "Zambia",
  },
  {
    slug: "reinforcement-delivery-staging",
    title: "Reinforcement Delivery & Site Staging",
    category: "Building Construction",
    image: trussDelivery,
    summary:
      "Fabricated reinforcement trusses delivered and staged on site, ready for sequencing into the structural works.",
    highlights: ["Site delivery", "Material staging", "Sequenced handling", "Structural works ready"],
    scope: [
      "Coordinated delivery to site",
      "Safe offloading and laydown",
      "Staging in sequence with installation plan",
      "Condition check prior to fixing",
    ],
    location: "Zambia",
  },
  {
    slug: "column-reinforcement-setting-out",
    title: "Column Reinforcement Setting-Out",
    category: "Building Construction",
    image: rebarColumnMeasure,
    summary:
      "Precision setting-out and measurement of column reinforcement cages prior to formwork and concrete pour.",
    highlights: ["Precision measurement", "Column cages", "Pre-pour checks", "Supervised setting-out"],
    scope: [
      "Survey and level verification",
      "Reinforcement cage alignment and measurement",
      "Cross-check against structural drawings",
      "Sign-off prior to formwork close-up",
    ],
    location: "Zambia",
  },
  {
    slug: "off-grid-solar-installation",
    title: "Off-Grid Solar Installation",
    category: "Solar Installation",
    image: solar1,
    summary:
      "Full off-grid solar array — ground-mounted panels, secure fencing and inverter wiring delivered turnkey for a remote site.",
    highlights: ["Ground-mount array", "Secure perimeter", "Inverter & wiring", "Turnkey commissioning"],
    scope: [
      "Site survey, design and load calculation",
      "Galvanised mounting structures fabricated and installed",
      "PV panel installation, stringing and earthing",
      "Inverter, battery and DB wiring with full commissioning",
    ],
    location: "Zambia",
  },
  {
    slug: "solar-mounting-structures",
    title: "Solar Mounting Structures",
    category: "Solar Installation",
    image: solar2,
    summary:
      "Custom-fabricated steel mounting frames installed on prepared ground with cable trenching ready for PV array deployment.",
    highlights: ["Custom steel frames", "Cable trenching", "Site preparation", "PV-ready"],
    scope: [
      "Fabrication of galvanised steel mounts to array layout",
      "Foundation and ground anchoring",
      "DC and AC cable trenching with conduit",
      "Hand-over ready for panel installation",
    ],
    location: "Zambia",
  },
  {
    slug: "road-grading-rehabilitation",
    title: "Road Grading & Rehabilitation",
    category: "Road Construction",
    image: road1,
    summary:
      "Motor grader operations reshaping and re-cambering a community access road — restoring drainage and a safe driving surface.",
    highlights: ["Motor grader works", "Re-cambering", "Drainage restored", "Community access"],
    scope: [
      "Mobilisation of motor grader and support plant",
      "Cut-to-fill, re-shaping and camber correction",
      "Side drain forming and shoulder clean-up",
      "Compaction pass and traffic re-opening",
    ],
    location: "Zambia",
  },
  {
    slug: "earthworks-bulk-haulage",
    title: "Earthworks & Bulk Haulage",
    category: "Road Construction",
    image: road3,
    summary:
      "Tipper-truck haulage of fill material and side-drain excavation supporting a road upgrade in a peri-urban corridor.",
    highlights: ["Tipper haulage", "Side-drain excavation", "Sub-base material", "Road upgrade"],
    scope: [
      "Material sourcing and tipper logistics",
      "Drainage excavation and shaping",
      "Spread and level of imported fill",
      "Traffic management during works",
    ],
    location: "Zambia",
  },
  {
    slug: "road-formation-shaping",
    title: "Road Formation & Shaping",
    category: "Road Construction",
    image: road4,
    summary:
      "Road formation works including subgrade trimming, camber shaping and longitudinal drainage along a tree-lined corridor.",
    highlights: ["Subgrade trim", "Camber shaping", "Longitudinal drains", "Corridor works"],
    scope: [
      "Survey and setting-out",
      "Subgrade trimming and shaping",
      "Open drain formation",
      "Quality control on levels and falls",
    ],
    location: "Zambia",
  },
  {
    slug: "foundation-blockwork",
    title: "Foundation & Blockwork",
    category: "Building Construction",
    image: build1,
    summary:
      "Strip-foundation excavation, concrete blinding and blockwork rising up to DPC level for a new-build structure.",
    highlights: ["Strip foundations", "Concrete works", "Blockwork to DPC", "Site supervision"],
    scope: [
      "Setting-out and trench excavation",
      "Mass concrete footing and blinding",
      "Concrete blockwork rising to DPC",
      "Backfill, compaction and site clean-down",
    ],
    location: "Zambia",
  },
  {
    slug: "site-foundations-team",
    title: "Foundation Works & Team",
    category: "Building Construction",
    image: build2,
    summary:
      "Skilled, PPE-compliant team executing foundation blockwork and backfill on a residential development.",
    highlights: ["PPE-compliant crew", "Foundation laying", "Backfill works", "Supervised gangs"],
    scope: [
      "Daily toolbox talks and PPE issue",
      "Concrete block laying to drawings",
      "Backfill, compaction and curing",
      "Foreman-led quality control",
    ],
    location: "Zambia",
  },
  {
    slug: "substructure-construction",
    title: "Substructure Construction",
    category: "Building Construction",
    image: build3,
    summary:
      "Reinforced substructure and external walling laid up from foundation level — sequenced for follow-on superstructure works.",
    highlights: ["Substructure", "Reinforced walling", "Material staging", "Phased delivery"],
    scope: [
      "Reinforcement placement and inspection",
      "Block laying with mortar quality control",
      "Material staging and lay-down management",
      "Hand-over ready for slab and superstructure",
    ],
    location: "Zambia",
  },
  {
    slug: "rebar-cage-fabrication",
    title: "Rebar Cage & Column Fabrication",
    category: "Building Construction",
    image: rebar,
    summary:
      "On-site fabrication and tying of reinforcement cages for column and pile works — executed by a fully PPE-equipped steel-fixing crew.",
    highlights: ["Rebar cages", "Column reinforcement", "On-site fabrication", "PPE-equipped crew"],
    scope: [
      "Bar bending and cutting to schedule",
      "Cage tying and spacer placement",
      "Inspection prior to concreting",
      "Continuous HSE supervision",
    ],
    location: "Zambia",
  },
  {
    slug: "cctv-installation",
    title: "CCTV Camera Installation",
    category: "CCTV Installation",
    image: cctv,
    summary:
      "Professional mounting, drilling and commissioning of IP surveillance cameras for residential and commercial premises.",
    highlights: ["IP camera mounting", "Cabling & power", "DVR / NVR setup", "Remote viewing"],
    scope: [
      "Site survey and camera coverage planning",
      "Mounting, drilling and weatherproofing",
      "Cabling, power and network configuration",
      "Recorder setup and remote-access commissioning",
    ],
    location: "Zambia",
  },
  {
    slug: "solar-powered-cctv",
    title: "4G Solar-Powered CCTV",
    category: "CCTV Installation",
    image: solarCam,
    summary:
      "Off-grid 4G surveillance cameras with integrated solar charging and lithium battery backup — perfect for farms, sites and remote properties.",
    highlights: ["4G connectivity", "Solar charging", "18650 battery backup", "Remote sites"],
    scope: [
      "Solar panel and camera mounting",
      "SIM activation and 4G configuration",
      "Battery and charge-controller setup",
      "Mobile-app pairing and hand-over",
    ],
    location: "Zambia",
  },
  {
    slug: "aircon-servicing",
    title: "Aircon Installation & Servicing",
    category: "Aircon & Cold Rooms",
    image: aircon,
    summary:
      "Split-unit installation, condenser servicing, gas top-ups and routine cleaning for residential and commercial air-conditioning systems.",
    highlights: ["Split-unit servicing", "Condenser clean", "Gas top-up", "Routine maintenance"],
    scope: [
      "Outdoor unit inspection and cleaning",
      "Refrigerant pressure check and top-up",
      "Coil and filter servicing",
      "Performance test and sign-off",
    ],
    location: "Zambia",
  },
  {
    slug: "refrigeration-repair",
    title: "Refrigeration Repair & Servicing",
    category: "Refrigeration",
    image: fridge,
    summary:
      "Compressor inspection, gas charging and component-level repair on domestic and commercial refrigeration units.",
    highlights: ["Compressor diagnostics", "Gas charging", "Component repair", "Call-out service"],
    scope: [
      "Fault diagnosis and pressure testing",
      "Compressor and capillary inspection",
      "Gas recovery, evacuation and recharging",
      "Run-test and customer hand-over",
    ],
    location: "Zambia",
  },
];
