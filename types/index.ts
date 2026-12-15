export type Locale = "hy" | "ru" | "en" | "de" | "fr";

export interface LocalizedText {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  image: string;
  gallery: readonly string[];
  objectType: "private-house" | "commercial" | "renovation";
  status: "completed" | "in-progress";
  isDemo: true;
  location: string;
  title: string;
  area: string;
  year: string;
  task: string;
  completedWorks: string[];
  stages: string[];
  materials: string[];
  result: string;
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface TeamMember {
  role: string;
  name: string;
  description: string;
}

export interface Dictionary {
  localeName: string;
  metadata: {
    title: string;
    description: string;
    manifestDescription: string;
  };
  nav: {
    home: string;
    services: string;
    projects: string;
    about: string;
    contacts: string;
    privacy: string;
    consultation: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
    /** Short line under the hero buttons (response time, working hours). */
    microcopy: string;
    trustPoints: [string, string, string, string];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    specializedTitle: string;
    viewAll: string;
    learnMore: string;
    pageTitle: string;
    pageDescription: string;
    detail: {
      overview: string;
      included: string;
      stages: string;
      audience: string;
      customerTypes: string;
      workTypes: string;
      estimateRequirements: string;
      priceFactors: string;
      faq: string;
      requestEstimate: string;
      relatedProjects: string;
      /** Section heading above the service guide sections. */
      guideTitle: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    viewAll: string;
    pageTitle: string;
    pageDescription: string;
    availabilityTitle: string;
    availabilityDescription: string;
    availabilityAction: string;
    filters: {
      all: string;
      privateHouses: string;
      commercial: string;
      renovation: string;
      inProgress: string;
      completed: string;
    };
    statusLabels: Record<Project["status"], string>;
    detail: {
      location: string;
      objectType: string;
      area: string;
      year: string;
      status: string;
      task: string;
      completedWorks: string;
      stages: string;
      materials: string;
      result: string;
      gallery: string;
      discussProject: string;
    };
    items: Project[];
  };
  whyUs: {
    eyebrow: string;
    title: string;
    description: string;
    items: [
      LocalizedText,
      LocalizedText,
      LocalizedText,
      LocalizedText,
      LocalizedText,
      LocalizedText,
      LocalizedText,
      LocalizedText,
    ];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: [WorkStep, WorkStep, WorkStep, WorkStep, WorkStep, WorkStep];
  };
  estimate: {
    eyebrow: string;
    title: string;
    description: string;
    fields: {
      objectType: string;
      area: string;
      region: string;
      workType: string;
      name: string;
      phone: string;
      comment: string;
    };
    placeholders: {
      objectType: string;
      area: string;
      region: string;
      workType: string;
      name: string;
      phone: string;
      comment: string;
    };
    choices: {
      objectType: {
        privateHouse: string;
        commercial: string;
        apartment: string;
        other: string;
      };
      workType: {
        turnkey: string;
        design: string;
        renovation: string;
        separateWorks: string;
      };
    };
    required: {
      objectType: boolean;
      area: boolean;
      region: boolean;
      workType: boolean;
      name: boolean;
      phone: boolean;
      comment: boolean;
    };
    errors: {
      objectTypeRequired: string;
      areaRequired: string;
      areaInvalid: string;
      regionRequired: string;
      workTypeRequired: string;
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
    submit: string;
    submitNote: string;
    submitting: string;
    success: string;
    error: string;
  };
  calculator: {
    eyebrow: string;
    title: string;
    description: string;
    steps: {
      objectType: string;
      workType: string;
      area: string;
      location: string;
      options: string;
      contact: string;
      result: string;
    };
    objectType: {
      title: string;
      description: string;
      choices: {
        privateHouse: string;
        commercial: string;
        apartment: string;
        other: string;
      };
    };
    workType: {
      title: string;
      description: string;
      choices: {
        turnkey: string;
        design: string;
        renovation: string;
        separateWorks: string;
      };
    };
    area: {
      title: string;
      description: string;
      label: string;
      placeholder: string;
    };
    location: {
      title: string;
      description: string;
      label: string;
      placeholder: string;
    };
    options: {
      title: string;
      description: string;
      choices: {
        designDocumentation: string;
        materials: string;
        siteConditions: string;
      };
    };
    contact: {
      title: string;
      description: string;
      nameLabel: string;
      phoneLabel: string;
      commentLabel: string;
      namePlaceholder: string;
      phonePlaceholder: string;
      commentPlaceholder: string;
    };
    result: {
      title: string;
      rangeLabel: string;
      preliminaryNotice: string;
      pricingUnavailable: string;
      sendRequest: string;
      sending: string;
      success: string;
      error: string;
    };
    navigation: {
      back: string;
      next: string;
      calculate: string;
    };
    errors: {
      objectTypeRequired: string;
      workTypeRequired: string;
      areaRequired: string;
      areaInvalid: string;
      regionRequired: string;
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
  };
  constructionCalculator: {
    request: {
      commentPlaceholder: string;
      title: string;
      description: string;
      summaryTitle: string;
      submit: string;
      success: string;
      invalidParameters: string;
      yes: string;
      no: string;
    };
    renovationContact: { title: string; description: string; action: string };
    /** Instant apartment-renovation quote; {placeholders} are filled in code. */
    renovationQuote: {
      title: string;
      description: string;
      conditionLabel: string;
      conditions: Record<"newBuilding" | "secondary", string>;
      tierLabel: string;
      tiers: Record<"standard" | "middle" | "premium", string>;
      /** {rate} {currency} per m² under each tier. */
      rate: string;
      currency: string;
      resultTitle: string;
      /** {total} {currency}: labour only, materials separately. */
      total: string;
      empty: string;
      timelineReference: string;
      timelineAfterSurvey: string;
      whatsappAction: string;
      callbackAction: string;
      /** {area}, {condition}, {tier}, {total}, {currency}. */
      whatsappMessage: string;
    };
    dialog: { eyebrow: string; title: string; close: string; open: string };
    steps: {
      scenario: { title: string; description: string };
      parameters: { title: string; description: string };
      constructionExtras: { title: string; description: string };
      renovationExtras: { title: string; description: string };
      wallWorks: { title: string; description: string };
    };
    fields: {
      area: string;
      bathrooms: string;
      houseShape: string;
      constructionType: string;
      basementArea: string;
      garageArea: string;
      terraceArea: string;
      currentCondition: string;
      renovationLevel: string;
      renovationType: string;
      finishLevel: string;
      distance: string;
      distanceHint: string;
      heatedFloorArea: string;
      doorsCount: string;
      ceilingHeight: string;
      roomsCount: string;
      layoutDensity: string;
    };
    quickScenarios: Record<
      | "apartmentOrPrivateHouseRenovation"
      | "houseConstruction"
      | "interiorDesign"
      | "commercial",
      LocalizedText
    >;
    construction: {
      packages: Record<"shell" | "rough" | "turnkey", LocalizedText>;
      materials: Record<
        "aeratedConcrete" | "stone" | "monolith" | "frame",
        string
      >;
      houseShapes: Record<"rectangle" | "lShape" | "complex", string>;
      extras: Record<
        | "basement"
        | "garage"
        | "terrace"
        | "highCeilings"
        | "difficultSite"
        | "distance",
        string
      >;
    };
    renovation: {
      conditions: Record<
        | "newWithoutFinish"
        | "roughFinish"
        | "oldRenovation"
        | "partiallyRenovated",
        string
      >;
      levels: Record<"cosmetic" | "standard" | "capital" | "premium", string>;
      types: Record<"cosmetic" | "capital" | "complete", string>;
      finishLevels: Record<"standard" | "high" | "premium", string>;
      extras: Record<
        "demolition" | "electrical" | "plumbing" | "heatedFloor" | "doors",
        string
      >;
    };
    wallWorks: {
      layoutDensity: Record<"open" | "standard" | "complex", string>;
      works: Record<
        "plastering" | "putty" | "painting" | "wallpaper" | "wallDemolition",
        string
      >;
      resultTitle: string;
      wallAreaLabel: string;
      calculationDetails: string;
      totalLabel: string;
      unit: string;
      noWorksSelected: string;
      notice: string;
    };
    design: Record<"basic" | "full" | "supervision", LocalizedText>;
    result: {
      title: string;
      range: string;
      included: string;
      empty: string;
      pricingUnavailable: string;
      calculate: string;
      calculateDescription: string;
      ready: string;
      total: string;
      notice: string;
      constructionIncrease: string;
      distanceNote: string;
      renovationLine: string;
      renovationParametersLine: string;
      loading: string;
      workBreakdownTitle: string;
      renovationScopeTitle: string;
      floorAreaLabel: string;
      units: {
        squareMeter: string;
        bathroom: string;
        item: string;
        kilometer: string;
      };
      surfaceWorks: Record<
        "floor" | "ceiling" | "internalWalls" | "exteriorWalls",
        string
      >;
    };
    validation: {
      areaRequired: string;
      areaOutOfRange: string;
      basementAreaRequired: string;
      garageAreaRequired: string;
      terraceAreaRequired: string;
      distanceInvalid: string;
      bathroomsRequired: string;
      heatedFloorAreaRequired: string;
      doorsCountRequired: string;
      renovationAreaOutOfRange: string;
      ceilingHeightOutOfRange: string;
      roomsCountOutOfRange: string;
    };
    estimateSectionDescription: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    placeholderNotice: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: FAQ[];
  };
  cta: {
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
  };
  footer: {
    description: string;
    navigation: string;
    services: string;
    contacts: string;
    rights: string;
    privacy: string;
    location?: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Meta description of /about, up to 160 characters. */
    metaDescription: string;
    storyTitle: string;
    story: string[];
    valuesTitle: string;
    values: LocalizedText[];
    approachTitle: string;
    approach: string;
    team: {
      title: string;
      members: TeamMember[];
    };
    /**
     * Quotable "field: value" facts. Values may contain `{phone}`, `{email}`
     * and `{hours}`, filled from config/company.config.ts on the page.
     */
    facts: {
      title: string;
      items: { label: string; value: string }[];
    };
  };
  contacts: {
    eyebrow: string;
    title: string;
    description: string;
    phone: string;
    phoneCopy: string;
    phoneCopied: string;
    phoneCopyError: string;
    email: string;
    address: string;
    hours: string;
    noVisitors: string;
    /** Visible label of the Google Business Profile link. */
    googleMaps: string;
    /** Label (dt) of the Google Business Profile row. */
    mapLabel: string;
    messengers: string;
    whatsapp: string;
    /** Prefilled WhatsApp text when the page path is unknown. */
    whatsappMessage: string;
    /** Prefilled WhatsApp text; `{path}` is replaced with the page pathname. */
    whatsappMessageWithPage: string;
    telegram: string;
    mapPlaceholder: string;
    methodsTitle: string;
    methodsDescription: string;
    formTitle: string;
    formDescription: string;
    closeAfterSending: string;
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    sections: Array<{
      title: string;
      paragraphs: string[];
    }>;
  };
  blog: {
    label: string;
    title: string;
    description: string;
    metadataDescription: string;
  };
  seo: {
    serviceCoverage: LocalizedText;
    calculatorEstimateNotice: string;
    faqTitle: string;
    relatedPlanningTitle: string;
    calculatorPriceLink: string;
    /** Contextual sentence on the prices page; the anchor comes from seoIntentMap. */
    pricesServiceLink: { before: string; after: string };
    fallbackFaqs: FAQ[];
  };
  calculatorPage: {
    title: string;
    description: string;
    intro: string;
    faqTitle: string;
    faqs: FAQ[];
  };
  leadNotification: {
    title: string;
    name: string;
    phone: string;
    objectType: string;
    area: string;
    region: string;
    workType: string;
    options: string;
    comment: string;
  };
  common: {
    home: string;
    back: string;
    next: string;
    previous: string;
    readMore: string;
    showMore: string;
    showLess: string;
    loading: string;
    required: string;
    optional: string;
    notFoundTitle: string;
    notFoundDescription: string;
    returnHome: string;
    breadcrumbs: string;
    skipToContent: string;
    website: string;
    errors: {
      required: string;
      invalidEmail: string;
      invalidPhone: string;
      generic: string;
    };
    success: {
      sent: string;
    };
  };
}
