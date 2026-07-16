// ---------------------------------------------------------------------------
// ARCHIVE OF BECOMING — content & layout data
//
// This file is the single source of truth for every artifact on the wall.
// Nothing about a project is hardcoded into a component: to add new work,
// drop media into public/archive/<id>/ and append an object here.
//
// Field reference:
//   id              unique slug — also the media folder name under /archive
//   accessionNumber museum-style catalogue number, ARC.2026.NNN
//   title           project title
//   subtitle        discipline / medium grouping (used in modal metadata)
//   category        short label shown on the wall + in the modal header
//   description     full paragraph, shown only in the detail view
//   status          Completed | Ongoing | Prototype | Archived | Research
//   year            year or range the work belongs to
//   tools           array of tools/techniques used
//   coverImage      path under /archive — missing files fall back gracefully
//   video           optional path under /archive
//   gallery         array of image paths under /archive
//   technicalNotes  short technical annotation for the modal
//   processNotes    short process/behind-the-scenes annotation for the modal
//   tier            'hero' | 'primary' | 'supporting' — visual importance
//   variant         card shape treatment (see ArtifactCard)
//   rotation        resting tilt, in degrees
//   position        { x, y } top-left, in canvas units (see data/layout.js)
//   size            { w, h } in canvas units
//   aspectRatio     w/h, kept explicit for the placeholder + media frame
//   zIndex          stacking order on the wall
//   isClickable     whether the artifact opens the detail view
// ---------------------------------------------------------------------------

import { layoutPositions } from "./positions.generated.js";

const round2 = (n) => Math.round(n * 100) / 100;

// Position, size, rotation, and stacking order are authored separately (see
// scripts/generate-layout.mjs + src/data/positions.generated.js) and merged
// in here by accession number, so content and collage geometry can evolve
// independently without the two ever drifting out of sync.
const make = (raw) => {
  const layout = layoutPositions[raw.accessionNumber];
  if (!layout) {
    throw new Error(`No generated layout position found for ${raw.accessionNumber} (${raw.id})`);
  }
  const size = { w: layout.w, h: layout.h };
  return {
    ...raw,
    position: { x: layout.x, y: layout.y },
    size,
    rotation: layout.rotation,
    zIndex: layout.zIndex,
    aspectRatio: round2(size.w / size.h),
    isClickable: raw.isClickable ?? true,
  };
};

export const artifacts = [
  // ---------------------------------------------------------------- HERO ---
  make({
    id: "ona",
    accessionNumber: "ARC.2026.001",
    title: "Ọ̀NÀ",
    subtitle: "Creative Technology · Interaction Design",
    category: "Interactive Knowledge Interface",
    description:
      "A spatial and interactive system for exploring complex information through visual models, direct manipulation, and multiple forms of input. Ọ̀NÀ treats knowledge as terrain rather than text — relationships are walked through, not scrolled past.",
    status: "Ongoing",
    year: "2025–2026",
    tools: ["TouchDesigner", "WebGL", "Three.js", "Custom Input Rigs"],
    coverImage: "/archive/ona/cover.webp",
    video: "/archive/ona/demo.mp4",
    gallery: [
      "/archive/ona/gallery-01.webp",
      "/archive/ona/gallery-02.webp",
      "/archive/ona/process-01.webp",
    ],
    technicalNotes:
      "Built around a node-graph spatial engine with custom raycast-based selection, multi-input handling (trackpad, MIDI controller, touch), and a real-time layout solver for information density.",
    processNotes:
      "Began as a sketch for navigating a personal research archive, then generalized into a reusable interface pattern for any dense, relational dataset.",
    tier: "hero",
    variant: "standard",
  }),
  make({
    id: "archive-of-becoming",
    accessionNumber: "ARC.2026.002",
    title: "Archive of Becoming",
    subtitle: "Web Development · Digital Archiving",
    category: "Interactive Digital Archive",
    description:
      "A brutalist, data-driven portfolio experience documenting an evolving creative and technical practice. The site you are standing inside — every artifact on this wall is loaded from a single data file and rendered onto a poured-concrete stage.",
    status: "Completed",
    year: "2026",
    tools: ["React", "Vite", "Framer Motion"],
    coverImage: "/archive/archive-of-becoming/cover.webp",
    video: "/archive/archive-of-becoming/demo.mp4",
    gallery: [
      "/archive/archive-of-becoming/gallery-01.webp",
      "/archive/archive-of-becoming/gallery-02.webp",
    ],
    technicalNotes:
      "Fully data-driven component architecture — the wall, cards, and modal are all generated from src/data/artifacts.js. Layout is authored once in a fixed canvas space and scaled to fit the viewport.",
    processNotes:
      "Designed to feel like walking into a studio wall rather than browsing a grid — hierarchy, materiality and restraint over decoration.",
    tier: "hero",
    variant: "standard",
  }),
  make({
    id: "fashion-installation",
    accessionNumber: "ARC.2026.003",
    title: "TouchDesigner Fashion Installation",
    subtitle: "TouchDesigner · Real-Time Visuals",
    category: "Interactive Installation",
    description:
      "A real-time visual system combining fashion imagery, motion tracking, generative effects, duplication, and live video processing — built for a runway installation where the visuals responded directly to the movement of models and audience.",
    status: "Completed",
    year: "2024",
    tools: ["TouchDesigner", "Kinect", "GLSL", "NDI"],
    coverImage: "/archive/fashion-installation/cover.webp",
    video: "/archive/fashion-installation/demo.mp4",
    gallery: [
      "/archive/fashion-installation/render-01.webp",
      "/archive/fashion-installation/render-02.webp",
      "/archive/fashion-installation/nodes.webp",
      "/archive/fashion-installation/process.webp",
    ],
    technicalNotes:
      "Motion-tracked video feeds routed through a custom TOP network for duplication, feedback and displacement, composited live and projected at installation scale.",
    processNotes:
      "Iterated for weeks on feedback-loop stability before the show — small node changes had large downstream visual consequences.",
    tier: "hero",
    variant: "standard",
  }),
  make({
    id: "experimental-film",
    accessionNumber: "ARC.2026.004",
    title: "Experimental Film Archive",
    subtitle: "Film · Cinematography",
    category: "Film and Cinematography",
    description:
      "A collection of short films, moving-image studies, Super 8 experiments, visual narratives, lighting tests, and cinematic research, gathered across several years of shooting on both digital and analog formats.",
    status: "Ongoing",
    year: "2021–2026",
    tools: ["Super 8", "16mm", "DaVinci Resolve", "Prime Lenses"],
    coverImage: "/archive/experimental-film/cover.webp",
    video: "/archive/experimental-film/trailer.mp4",
    gallery: [
      "/archive/experimental-film/still-01.webp",
      "/archive/experimental-film/still-02.webp",
      "/archive/experimental-film/storyboard.webp",
      "/archive/experimental-film/contact-sheet.webp",
    ],
    technicalNotes:
      "Mixed-format archive spanning Super 8 film scans, 16mm test rolls, and digital cinema footage, unified through a shared grading approach.",
    processNotes:
      "Most pieces began as lighting or lens tests that outgrew their original purpose and became studies in their own right.",
    tier: "hero",
    variant: "standard",
  }),

  // ------------------------------------------------------------- PRIMARY ---
  make({
    id: "sound-shapes-space",
    accessionNumber: "ARC.2026.005",
    title: "Sound Shapes Space",
    subtitle: "Audio-Reactive Systems",
    category: "Audio-Reactive Spatial Environment",
    description:
      "A spatial environment where geometry, color, and motion are driven directly by live audio input — amplitude, frequency bands, and transients each shape a different layer of the scene.",
    status: "Completed",
    year: "2024",
    tools: ["TouchDesigner", "FFT Analysis", "GLSL"],
    coverImage: "/archive/sound-shapes-space/cover.webp",
    video: "/archive/sound-shapes-space/demo.mp4",
    gallery: ["/archive/sound-shapes-space/gallery-01.webp"],
    technicalNotes: "Real-time FFT band-splitting mapped to independent particle and mesh-deformation channels.",
    processNotes: "Started as a live-visual sketch for a friend's DJ set, later refined into a standalone study.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "journal-exe",
    accessionNumber: "ARC.2026.006",
    title: "Journal.exe",
    subtitle: "Generative Systems · Personal Tools",
    category: "Thought-to-Visual Translation System",
    description:
      "A private tool that converts freeform journal entries into abstract visual compositions — a daily practice of translating thought into shape, color, and structure.",
    status: "Ongoing",
    year: "2023–2026",
    tools: ["Processing", "Java", "SQLite"],
    coverImage: "/archive/journal-exe/cover.webp",
    gallery: ["/archive/journal-exe/gallery-01.webp"],
    technicalNotes: "Sentiment and keyword extraction feed a rule-based generative composition engine.",
    processNotes: "Kept running quietly in the background of daily life for over two years.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "blender-studies",
    accessionNumber: "ARC.2026.007",
    title: "Blender Studies",
    subtitle: "3D · Rendering",
    category: "3D Rendering and Spatial Experiments",
    description:
      "A running series of material, lighting, and spatial studies in Blender — small, deliberate exercises in believable form and light rather than finished scenes.",
    status: "Ongoing",
    year: "2022–2026",
    tools: ["Blender", "Cycles", "Substance Painter"],
    coverImage: "/archive/blender-studies/cover.webp",
    gallery: ["/archive/blender-studies/gallery-01.webp", "/archive/blender-studies/gallery-02.webp"],
    technicalNotes: "Physically-based material graphs and HDRI lighting studies rendered in Cycles.",
    processNotes: "Practice sessions — each study takes a single constraint (one light, one material) and pushes it.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "research-vault",
    accessionNumber: "ARC.2026.008",
    title: "Research Vault",
    subtitle: "Process · Research",
    category: "Creative Research and Process Archive",
    description:
      "A structured archive of references, technical breakdowns, and half-finished ideas — the raw research layer underneath the finished projects on this wall.",
    status: "Ongoing",
    year: "2020–2026",
    tools: ["Obsidian", "Markdown", "Zotero"],
    coverImage: "/archive/research-vault/cover.webp",
    gallery: ["/archive/research-vault/gallery-01.webp"],
    technicalNotes: "A linked-notes vault with tagged technical breakdowns of other people's work.",
    processNotes: "The unglamorous engine room behind everything else in the archive.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "ascii-flow",
    accessionNumber: "ARC.2026.009",
    title: "ASCII Flow",
    subtitle: "Generative Systems · Moving Image",
    category: "Moving-Image ASCII Visualization",
    description:
      "A real-time renderer that translates moving video into dense fields of ASCII characters, treating typography itself as a grayscale material.",
    status: "Completed",
    year: "2023",
    tools: ["openFrameworks", "C++", "GLSL"],
    coverImage: "/archive/ascii-flow/cover.webp",
    video: "/archive/ascii-flow/demo.mp4",
    gallery: ["/archive/ascii-flow/gallery-01.webp"],
    technicalNotes: "Luminance sampling mapped to a character ramp, rendered via instanced glyph geometry for real-time speed.",
    processNotes: "A weekend experiment that turned into a recurring visual motif in later work.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "blob-tracking",
    accessionNumber: "ARC.2026.010",
    title: "Blob Tracking System",
    subtitle: "Computer Vision",
    category: "Computer Vision and Real-Time Interaction",
    description:
      "A lightweight computer-vision pipeline for tracking bodies and objects in real time, built as a reusable foundation for interactive installations.",
    status: "Completed",
    year: "2023",
    tools: ["OpenCV", "Python", "TouchDesigner"],
    coverImage: "/archive/blob-tracking/cover.webp",
    gallery: ["/archive/blob-tracking/gallery-01.webp"],
    technicalNotes: "Background subtraction and contour detection feeding centroid data over OSC.",
    processNotes: "Rebuilt three times before it was reliable enough for a live audience.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "music-visualizer",
    accessionNumber: "ARC.2026.011",
    title: "Interactive Music Visualizer",
    subtitle: "Audio Analysis · Generative Motion",
    category: "Sound Analysis and Generative Motion",
    description:
      "A browser-based visualizer that maps live audio analysis onto generative motion fields, letting a listener see the structure of a track as it plays.",
    status: "Completed",
    year: "2022",
    tools: ["Web Audio API", "Canvas", "JavaScript"],
    coverImage: "/archive/music-visualizer/cover.webp",
    video: "/archive/music-visualizer/demo.mp4",
    gallery: ["/archive/music-visualizer/gallery-01.webp"],
    technicalNotes: "Web Audio analyser node driving a spring-based particle field at 60fps.",
    processNotes: "Originally a browser toy, later adapted for a small live set.",
    tier: "primary",
    variant: "standard",
  }),
  make({
    id: "photography-studies",
    accessionNumber: "ARC.2026.012",
    title: "Photography and Visual Studies",
    subtitle: "Photography · Image Research",
    category: "Editorial Photography, Film Stills, and Image Research",
    description:
      "A running body of editorial photography, film stills, and image research spanning portraiture, still life, and studies of light and material.",
    status: "Ongoing",
    year: "2019–2026",
    tools: ["35mm Film", "Digital Medium Format", "Darkroom Printing"],
    coverImage: "/archive/photography-studies/cover.webp",
    gallery: [
      "/archive/photography-studies/gallery-01.webp",
      "/archive/photography-studies/gallery-02.webp",
      "/archive/photography-studies/gallery-03.webp",
    ],
    technicalNotes: "Mixed film and digital workflow, unified in post through a consistent grain and tone profile.",
    processNotes: "The longest-running thread in the archive — still being added to.",
    tier: "primary",
    variant: "standard",
  }),

  // ---------------------------------------------------------- SUPPORTING ---
  make({
    id: "touchdesigner-nodes",
    accessionNumber: "ARC.2026.013",
    title: "TouchDesigner Nodes",
    subtitle: "Process Fragment",
    category: "Node Network Study",
    description: "A raw TouchDesigner network from an in-progress installation, kept as a record of the underlying wiring.",
    status: "Archived",
    year: "2024",
    tools: ["TouchDesigner"],
    coverImage: "/archive/touchdesigner-nodes/cover.webp",
    gallery: [],
    technicalNotes: "Chop-to-top signal chain for real-time parameter modulation.",
    processNotes: "Left intentionally messy — a working sketch, not a finished patch.",
    tier: "supporting",
    variant: "narrow-landscape",
  }),
  make({
    id: "python-notes",
    accessionNumber: "ARC.2026.014",
    title: "Python Notes",
    subtitle: "Process Fragment",
    category: "Technical Notebook",
    description: "Working notes and small scripts written while building the computer-vision and generative pieces in this archive.",
    status: "Archived",
    year: "2023",
    tools: ["Python"],
    coverImage: "/archive/python-notes/cover.webp",
    gallery: [],
    technicalNotes: "Snippets on frame-differencing, OSC messaging, and array wrangling.",
    processNotes: "A scratchpad, later cleaned up into reusable modules.",
    tier: "supporting",
    variant: "notebook",
  }),
  make({
    id: "opencv-tests",
    accessionNumber: "ARC.2026.015",
    title: "OpenCV Tests",
    subtitle: "Process Fragment",
    category: "Computer Vision Test",
    description: "Early contour-detection and background-subtraction tests that led to the Blob Tracking System.",
    status: "Archived",
    year: "2023",
    tools: ["OpenCV", "Python"],
    coverImage: "/archive/opencv-tests/cover.webp",
    gallery: [],
    technicalNotes: "Threshold and contour tuning across varied lighting conditions.",
    processNotes: "Dozens of small failures before the tracking became stable.",
    tier: "supporting",
    variant: "square",
  }),
  make({
    id: "film-contact-sheets",
    accessionNumber: "ARC.2026.016",
    title: "Film Contact Sheets",
    subtitle: "Process Fragment",
    category: "Contact Sheet",
    description: "Contact sheets from Super 8 and 16mm rolls shot for the Experimental Film Archive.",
    status: "Archived",
    year: "2022",
    tools: ["Super 8", "16mm"],
    coverImage: "/archive/film-contact-sheets/cover.webp",
    gallery: [],
    technicalNotes: "Scanned at full-roll resolution to preserve frame-to-frame exposure notes.",
    processNotes: "Kept unedited — including the failed exposures.",
    tier: "supporting",
    variant: "contact-sheet",
  }),
  make({
    id: "camera-stills",
    accessionNumber: "ARC.2026.017",
    title: "Camera Stills",
    subtitle: "Process Fragment",
    category: "Photograph",
    description: "Behind-the-scenes stills from shoots and installations across the archive.",
    status: "Archived",
    year: "2024",
    tools: ["Digital Camera"],
    coverImage: "/archive/camera-stills/cover.webp",
    gallery: [],
    technicalNotes: "Unretouched reference shots taken between takes.",
    processNotes: "Documentation rather than finished photography.",
    tier: "supporting",
    variant: "photograph",
  }),
  make({
    id: "storyboard-pages",
    accessionNumber: "ARC.2026.018",
    title: "Storyboard Pages",
    subtitle: "Process Fragment",
    category: "Sketch Page",
    description: "Hand-drawn storyboard pages for shorts in the Experimental Film Archive.",
    status: "Archived",
    year: "2022",
    tools: ["Pencil", "Paper"],
    coverImage: "/archive/storyboard-pages/cover.webp",
    gallery: [],
    technicalNotes: "Shot-by-shot blocking with lighting and lens notes in the margins.",
    processNotes: "Rougher than the finished films by design.",
    tier: "supporting",
    variant: "sketch",
  }),
  make({
    id: "figma-wireframes",
    accessionNumber: "ARC.2026.019",
    title: "Figma Wireframes",
    subtitle: "Process Fragment",
    category: "Interface Wireframe",
    description: "Early structural wireframes for Ọ̀NÀ and this archive, before any visual design was applied.",
    status: "Archived",
    year: "2025",
    tools: ["Figma"],
    coverImage: "/archive/figma-wireframes/cover.webp",
    gallery: [],
    technicalNotes: "Low-fidelity block-outs used to test information hierarchy before visual design.",
    processNotes: "Most of the final hierarchy decisions were made at this stage, not later.",
    tier: "supporting",
    variant: "square",
  }),
  make({
    id: "texture-studies",
    accessionNumber: "ARC.2026.020",
    title: "Texture Studies",
    subtitle: "Process Fragment",
    category: "Material Study",
    description: "Close-up material and texture studies used as reference for 3D surfacing work.",
    status: "Archived",
    year: "2023",
    tools: ["Substance Painter", "Photography"],
    coverImage: "/archive/texture-studies/cover.webp",
    gallery: [],
    technicalNotes: "Photographed surfaces later converted into tileable PBR materials.",
    processNotes: "Concrete, paper, and worn metal — the same materials this archive borrows from.",
    tier: "supporting",
    variant: "square",
  }),
  make({
    id: "creative-logs",
    accessionNumber: "ARC.2026.021",
    title: "Creative Logs",
    subtitle: "Process Fragment",
    category: "Studio Log",
    description: "Dated studio logs tracking daily creative decisions across several long-running projects.",
    status: "Ongoing",
    year: "2021–2026",
    tools: ["Notebook", "Pen"],
    coverImage: "/archive/creative-logs/cover.webp",
    gallery: [],
    technicalNotes: "Handwritten, later transcribed into the Research Vault.",
    processNotes: "The connective tissue between the finished projects on this wall.",
    tier: "supporting",
    variant: "notebook",
  }),
  make({
    id: "notebook-pages",
    accessionNumber: "ARC.2026.022",
    title: "Notebook Pages",
    subtitle: "Process Fragment",
    category: "Notebook Fragment",
    description: "Loose sketches and diagrams from a working notebook, spanning several disciplines at once.",
    status: "Archived",
    year: "2022",
    tools: ["Notebook", "Pen"],
    coverImage: "/archive/notebook-pages/cover.webp",
    gallery: [],
    technicalNotes: "Diagrammed system architecture alongside unrelated sketch fragments.",
    processNotes: "Kept as-is — the mess is part of the record.",
    tier: "supporting",
    variant: "notebook",
  }),
  make({
    id: "terminal-output",
    accessionNumber: "ARC.2026.023",
    title: "Terminal Output",
    subtitle: "Process Fragment",
    category: "Code Printout",
    description: "A printed terminal log from a long-running render or tracking session, kept for its texture as much as its content.",
    status: "Archived",
    year: "2023",
    tools: ["Terminal"],
    coverImage: "/archive/terminal-output/cover.webp",
    gallery: [],
    technicalNotes: "Frame-by-frame render timing output from an overnight batch job.",
    processNotes: "A strangely satisfying document of machine time.",
    tier: "supporting",
    variant: "narrow-landscape",
  }),
  make({
    id: "render-tests",
    accessionNumber: "ARC.2026.024",
    title: "Render Tests",
    subtitle: "Process Fragment",
    category: "Render Test",
    description: "Lighting and material render tests from the Blender Studies series.",
    status: "Archived",
    year: "2023",
    tools: ["Blender", "Cycles"],
    coverImage: "/archive/render-tests/cover.webp",
    gallery: [],
    technicalNotes: "Comparative renders isolating a single lighting variable per pass.",
    processNotes: "Discarded from the final series but kept for the archive.",
    tier: "supporting",
    variant: "photograph",
  }),
  make({
    id: "motion-tests",
    accessionNumber: "ARC.2026.025",
    title: "Motion Tests",
    subtitle: "Process Fragment",
    category: "Motion Test",
    description: "Short motion-timing tests used while developing motion studies elsewhere in the archive.",
    status: "Archived",
    year: "2022",
    tools: ["After Effects"],
    coverImage: "/archive/motion-tests/cover.webp",
    gallery: [],
    technicalNotes: "Easing-curve comparisons for feedback-delay compositions.",
    processNotes: "Small, fast tests — most never left this folder.",
    tier: "supporting",
    variant: "narrow-landscape",
  }),
];

export const getArtifactById = (id) => artifacts.find((a) => a.id === id);

export const heroArtifacts = artifacts.filter((a) => a.tier === "hero");
export const primaryArtifacts = artifacts.filter((a) => a.tier === "primary");
export const supportingArtifacts = artifacts.filter((a) => a.tier === "supporting");
