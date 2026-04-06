export type ModuleReleaseState = "Released" | "In Development" | "Roadmap";
export type ModuleSource = "Official" | "Community";
export type GameplayType = "Survival" | "Legacy" | "Economy" | "Framework";

export type ModuleEntry = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  releaseState: ModuleReleaseState;
  source: ModuleSource;
  gameplayType: GameplayType;
  compatibility: string;
  detailsHref: string;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  features: string[];
  accent: "core" | "apocalypse" | "legacy" | "survival" | "economy";
  logoPath?: string;
  badge?: string;
};

export type CommunityPath = {
  title: string;
  description: string;
  href: string;
  action: string;
  external?: boolean;
};

export const navigation = [
  { href: "/modules", label: "Modules" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/install", label: "Install" },
  { href: "/docs", label: "Docs" },
  { href: "/creators", label: "For Creators" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/community", label: "Community" },
  { href: "/download", label: "Download" },
] as const;

export const discordInviteUrl = "https://discord.gg/g9qHDsHzrR";

export const frameworkPillars = [
  {
    title: "Core Framework",
    description:
      "The shared runtime that powers module loading, rule systems, challenge UI, progression tracking, and save-aware persistence."
  },
  {
    title: "Challenge Modules",
    description:
      "Installable packs that plug into the framework to add rules, hazards, progression, story structure, and challenge-specific systems."
  },
  {
    title: "Creator Support",
    description:
      "Documentation, architecture guidance, lifecycle hooks, and packaging standards for building clean, reusable challenge modules."
  }
] as const;

export const whyChallengeModeExists = [
  "Automatic rule enforcement keeps challenge restrictions inside gameplay instead of outside the game.",
  "Challenge-specific UI makes progression, hazards, and unlock states readable at a glance.",
  "Module-based design lets players install only the challenge experiences they want.",
  "Shared systems make updates, compatibility work, and long-term maintenance cleaner.",
  "Reusable framework features let creators build new challenges without rebuilding the same infrastructure."
] as const;

export const homeAudienceColumns = [
  {
    title: "For Players",
    intro: "Challenge gameplay that feels native to the game instead of managed through external notes.",
    points: [
      "Install only the modules you want to play.",
      "Track restrictions, unlocks, and events in-game.",
      "Add new challenge packs without replacing the core framework."
    ]
  },
  {
    title: "For Creators",
    intro: "A foundation for module creators who want deeper gameplay without rebuilding challenge infrastructure.",
    points: [
      "Build on shared systems for rules, persistence, and UI.",
      "Hook into module lifecycle events and challenge dashboards.",
      "Package content separately from the framework for cleaner maintenance."
    ]
  }
] as const;

export const howItWorksSteps = [
  {
    title: "Install the Core Framework",
    description:
      "Challenge Mode Core provides the shared systems used by every module."
  },
  {
    title: "Add Challenge Modules",
    description:
      "Install one or more modules to add challenge rules, progression, hazards, and custom systems."
  },
  {
    title: "Activate In Game",
    description:
      "Launch your save, activate the challenge, and let the framework manage the rules and progression."
  }
] as const;

export const sharedSystems = [
  "Rule engines",
  "Challenge UI",
  "Progress tracking",
  "Persistence",
  "Environmental systems",
  "Module lifecycle hooks"
] as const;

export const modules: ModuleEntry[] = [
  {
    slug: "apocalypse-challenge",
    name: "Apocalypse Challenge",
    tagline: "Restore civilization after nuclear devastation.",
    description:
      "A nuclear survival challenge where career progression restores a ruined city while the framework tracks radiation, contamination, restrictions, and unlocks.",
    releaseState: "In Development",
    source: "Official",
    gameplayType: "Survival",
    compatibility: "Requires the Challenge Mode Core 1.x release line.",
    detailsHref: "/modules/apocalypse-challenge",
    primaryActionLabel: "View Module",
    secondaryActionLabel: "Install Guide",
    secondaryActionHref: "/install",
    features: [
      "Career unlock progression",
      "Radiation exposure",
      "Contamination tracking",
      "Challenge dashboard",
      "Rule enforcement"
    ],
    accent: "apocalypse",
    logoPath: "/brand/apocalypse_logo.png",
    badge: "Flagship Module"
  },
  {
    slug: "legacy-challenge",
    name: "Legacy Challenge",
    tagline: "A planned official module focused on long-form generational progression.",
    description:
      "Official module target on the Challenge Mode roadmap.",
    releaseState: "Roadmap",
    source: "Official",
    gameplayType: "Legacy",
    compatibility: "Planned for the Challenge Mode Core ecosystem.",
    detailsHref: "/roadmap#official-modules",
    primaryActionLabel: "View Roadmap",
    secondaryActionLabel: "Creator Docs",
    secondaryActionHref: "/creators",
    features: [],
    accent: "legacy"
  },
  {
    slug: "survival-challenge",
    name: "Survival Challenge",
    tagline: "A planned official module track centered on environmental pressure and recovery.",
    description:
      "Official module target on the Challenge Mode roadmap.",
    releaseState: "Roadmap",
    source: "Official",
    gameplayType: "Survival",
    compatibility: "Planned for the Challenge Mode Core ecosystem.",
    detailsHref: "/roadmap#official-modules",
    primaryActionLabel: "View Roadmap",
    secondaryActionLabel: "Creator Docs",
    secondaryActionHref: "/creators",
    features: [],
    accent: "survival"
  },
  {
    slug: "hard-economy-challenge",
    name: "Hard Economy Challenge",
    tagline: "A planned official module focused on scarcity, restrictions, and economic pressure.",
    description:
      "Official module target on the Challenge Mode roadmap.",
    releaseState: "Roadmap",
    source: "Official",
    gameplayType: "Economy",
    compatibility: "Planned for the Challenge Mode Core ecosystem.",
    detailsHref: "/roadmap#official-modules",
    primaryActionLabel: "View Roadmap",
    secondaryActionLabel: "Creator Docs",
    secondaryActionHref: "/creators",
    features: [],
    accent: "economy"
  }
];

export const installRequirements = [
  "The Sims 4",
  "Script Mods enabled",
  "Challenge Mode Core",
  "One or more challenge modules"
] as const;

export const installSteps = [
  {
    title: "Download Challenge Mode Core",
    description: "Start with the shared framework package required by every module."
  },
  {
    title: "Extract to the Mods folder",
    description: "Place the extracted core files inside Documents/Electronic Arts/The Sims 4/Mods."
  },
  {
    title: "Download one or more modules",
    description: "Choose the challenge modules you want to install alongside the core framework."
  },
  {
    title: "Place modules alongside the core",
    description: "Keep the core framework and module packages in the Mods folder together."
  },
  {
    title: "Enable Script Mods",
    description: "Open Game Options, go to Other, and enable Script Mods before restarting."
  },
  {
    title: "Launch and confirm the load",
    description: "Start the game and verify that the framework and any installed modules initialize correctly."
  }
] as const;

export const commonMistakes = [
  "Zip files were not extracted.",
  "Packages were placed inside too many nested folders.",
  "Script Mods were left disabled.",
  "The installed module build does not match the core compatibility line."
] as const;

export const userDocs = [
  "Installation",
  "Compatibility",
  "FAQ",
  "Troubleshooting",
  "Updating modules",
  "Save safety"
] as const;

export const developerDocs = [
  "Module architecture",
  "Manifest structure",
  "Module lifecycle",
  "Framework APIs",
  "Event hooks",
  "Persistence system",
  "UI integration",
  "Version compatibility",
  "Packaging guidelines"
] as const;

export const faqItems = [
  {
    question: "What is Challenge Mode?",
    answer:
      "Challenge Mode is a framework that turns Sims challenges into structured gameplay systems instead of external rules."
  },
  {
    question: "Do I need the core framework?",
    answer:
      "Yes. Every challenge module depends on Challenge Mode Core."
  },
  {
    question: "Can I install multiple modules?",
    answer:
      "Yes. Modules install independently unless a module page states otherwise."
  },
  {
    question: "Will this break saves?",
    answer:
      "Challenge Mode is designed to store challenge data safely without replacing core save structures."
  },
  {
    question: "Can I uninstall modules?",
    answer:
      "Yes, but remove a module only after the related challenge is inactive."
  }
] as const;

export const creatorBenefits = [
  "Reusable challenge systems",
  "Module discovery and initialization",
  "Shared persistence hooks",
  "Common UI patterns",
  "Cleaner long-term maintenance",
  "Separation between framework and content"
] as const;

export const creatorCapabilities = [
  "Rules",
  "UI",
  "Progression",
  "Hazards",
  "Story systems",
  "Achievements",
  "Custom stats",
  "Gameplay systems"
] as const;

export const creatorWorkflow = [
  "Read the developer docs.",
  "Review the module template.",
  "Create a manifest.",
  "Register the module.",
  "Implement systems and hooks.",
  "Package the module as a .ts4script release."
] as const;

export const versionGuidance = [
  "Match each module to its listed core compatibility line.",
  "Keep framework releases separate from module content releases.",
  "Document required dependencies when modules extend shared systems."
] as const;

export const roadmapSections = [
  {
    id: "core-framework",
    title: "Core Framework Milestones",
    items: [
      "Core module loader",
      "Rule engine",
      "Challenge dashboard API",
      "Persistence system",
      "Lifecycle hooks",
      "Creator SDK"
    ]
  },
  {
    id: "official-modules",
    title: "Official Modules",
    items: [
      "Apocalypse Challenge",
      "Legacy Challenge",
      "Survival Challenge",
      "Hard Economy Challenge"
    ]
  },
  {
    id: "creator-sdk",
    title: "Creator SDK And Docs",
    items: [
      "Module manifest standard",
      "Sample module template",
      "Versioning rules",
      "Packaging guidelines",
      "Validation tooling"
    ]
  },
  {
    id: "future-features",
    title: "Future Features",
    items: [
      "Module registry",
      "In-game module browser",
      "Creator validation tools",
      "Challenge analytics",
      "Community module discovery"
    ]
  }
] as const;

export const communityPaths: CommunityPath[] = [
  {
    title: "Discord",
    description:
      "Join the Challenge Mode Discord to follow updates, talk with players and creators, share feedback, and stay close to module development.",
    href: discordInviteUrl,
    action: "Join Discord",
    external: true
  },
  {
    title: "Testing Program",
    description:
      "Use install documentation and module pages to validate framework behavior, challenge flow, and compatibility.",
    href: "/install",
    action: "Open Install Guide"
  },
  {
    title: "Bug Reports",
    description:
      "Follow the docs, confirm compatibility lines, and reproduce issues against the framework and installed modules.",
    href: "/docs",
    action: "Read Support Docs"
  },
  {
    title: "Feature Requests",
    description:
      "Use the roadmap structure to evaluate what belongs in the core framework, official modules, or creator tooling.",
    href: "/roadmap",
    action: "View Roadmap"
  },
  {
    title: "Module Submissions",
    description:
      "Creators can build on the framework, package modules cleanly, and align with the creator guidance before sharing releases.",
    href: "/creators",
    action: "Open Creator Guide"
  },
  {
    title: "Creator Showcase",
    description:
      "The module registry is designed to grow into an ecosystem view for official releases and future community-built packs.",
    href: "/modules",
    action: "Browse Modules"
  }
] as const;

export const communityTracks = [
  {
    title: "Players",
    points: [
      "Discover available modules.",
      "Follow install guidance.",
      "Track roadmap progress."
    ]
  },
  {
    title: "Testers",
    points: [
      "Verify module compatibility.",
      "Surface friction in install and update flows.",
      "Help validate challenge systems."
    ]
  },
  {
    title: "Creators",
    points: [
      "Build new challenge packs.",
      "Align with packaging standards.",
      "Expand the module ecosystem."
    ]
  }
] as const;

export const apocalypseModule = modules[0];

export const apocalypseStory = [
  "Date: February 11th, 21XX",
  "Location: The City of Glassbolt",
  "Program: Apocalypse Challenge",
  "Project: RRR Phase 2",
  "Approximately five minutes after halftime of the Super Bowl, the Glassbolt nuclear facility suffered a catastrophic meltdown.",
  "The official explanation blamed a simultaneous citywide toilet flush. The reality was an experimental reactor and fallout with unknown side effects.",
  "The city was abandoned, contact was lost twenty years ago, and the Wonder Child program selected a survivor trained to rebuild."
] as const;

export const apocalypseAdds = [
  "Radiation exposure",
  "Contamination tracking",
  "Environmental storms",
  "Career unlock progression",
  "Challenge dashboard",
  "Unlock notifications",
  "Survival moodlets",
  "Protective infrastructure upgrades"
] as const;

export const apocalypseStructure = [
  "Each career restores one part of civilization.",
  "Restrictions stay active until their unlock conditions are met.",
  "Only one unlock per Sim counts.",
  "The challenge ends when all restrictions are removed."
] as const;

export const apocalypseRequirements = [
  "Challenge Mode Core is required.",
  "Script Mods must be enabled.",
  "Install the module alongside the core framework."
] as const;

export const apocalypseFaq = [
  {
    question: "What does the module automate?",
    answer:
      "Apocalypse Challenge handles rule enforcement, tracks progression, exposes challenge UI, and manages environmental systems through the framework."
  },
  {
    question: "How do unlocks work?",
    answer:
      "Career progress removes restrictions one system at a time, and only one unlock per Sim counts toward full restoration."
  },
  {
    question: "What ends the challenge?",
    answer:
      "The challenge ends after every restriction tied to the civilization rebuild has been removed."
  }
] as const;

export const apocalypseFocus = [
  "Challenge dashboard integration",
  "Radiation and contamination systems",
  "Unlock notifications",
  "Environmental hazard pressure",
  "Career-based restoration flow"
] as const;
