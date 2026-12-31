import { z } from "zod";

export const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const seoSchema = z.object({
  title: z.string().min(1).max(70),
  description: z.string().min(1).max(165),
  ogImage: z.string().min(1),
});

export const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const faqSectionSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  items: z.array(faqItemSchema).min(1),
});

export const finalCtaSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  primaryButton: linkSchema,
  secondaryButton: linkSchema.optional(),
});

export const iconCardSchema = z.object({
  icon: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export const stepSchema = z.object({
  number: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().optional(),
});

/* ---------------- site.json ---------------- */
export const siteSchema = z.object({
  brandName: z.string().min(1),
  tagline: z.string().min(1),
  secondaryTagline: z.string().min(1).optional(),
  useSvgLogo: z.boolean().optional(),
  logo: z.string().min(1),
  logoLight: z.string().min(1),
  logoIcon: z.string().min(1).optional(),
  favicon: z.string().min(1).optional(),
  icon96: z.string().min(1).optional(),
  icon192: z.string().min(1).optional(),
  icon512: z.string().min(1).optional(),
  appleTouchIcon: z.string().min(1).optional(),
  logoAlt: z.string().min(1),
  contact: z.object({
    email: z.string().email(),
    enquiryRecipients: z.object({
      advertiser: z.string().email(),
      publisher: z.string().email(),
      compliance: z.string().email(),
      general: z.string().email(),
    }),
    phone: z.string().min(1),
    whatsapp: z.string(),
    address: z.string().min(1),
    operations: z.string().min(1).optional(),
    hours: z.string().min(1),
  }),
  instagramQr: z
    .object({
      src: z.string().min(1),
      alt: z.string().min(1),
      caption: z.string().min(1),
    })
    .optional(),
  social: z.array(
    linkSchema.extend({
      platform: z.enum(["linkedin", "instagram", "facebook", "whatsapp", "twitter"]).optional(),
    })
  ),
  verticalsSummary: z
    .array(
      z.object({
        slug: z.string().min(1),
        tier: z.enum(["primary", "additional"]).optional(),
        name: z.string().min(1),
        color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        icon: z.string().min(1),
        shortDescription: z.string().min(1),
      })
    )
    .optional(),
  cookieBanner: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      acceptLabel: z.string().min(1),
      rejectLabel: z.string().min(1),
      policyLabel: z.string().min(1),
      policyHref: z.string().min(1),
      gtmId: z.string().min(1),
    })
    .optional(),
  whatsappFloating: z
    .object({
      ariaLabel: z.string().min(1),
      prefillText: z.string().min(1),
    })
    .optional(),
  nav: z.object({
    items: z.array(linkSchema).min(1),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    mobileMenuLabel: z.string().min(1),
    mobileMenuCloseLabel: z.string().min(1),
  }),
  footer: z.object({
    summary: z.string().min(1),
    columns: z.array(
      z.object({
        heading: z.string().min(1),
        links: z.array(linkSchema).min(1),
      })
    ),
    legalLinks: z.array(linkSchema),
    copyrightTemplate: z.string().min(1),
    complianceNote: z.string().min(1),
  }),
  seo: z.object({
    defaultTitle: z.string().min(1),
    titleTemplate: z.string().min(1),
    defaultDescription: z.string().min(1),
    siteUrl: z.string().url(),
    ogImage: z.string().min(1),
    locale: z.string().min(1),
    twitterCard: z.enum(["summary", "summary_large_image"]),
  }),
  ui: z.object({
    skipToContent: z.string().min(1),
    breadcrumbHome: z.string().min(1),
    faqDefaultHeading: z.string().min(1),
    exploreVerticalLabel: z.string().min(1),
    primaryModelBadge: z.string().min(1),
    secondaryModelBadge: z.string().min(1),
    backToVerticals: z.string().min(1),
    notFound: z.object({
      eyebrow: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      primaryButton: linkSchema,
      secondaryButton: linkSchema,
    }),
  }),
});

export const pageThemeNameSchema = z
  .enum(["home", "about", "services", "advertisers", "publishers", "quality", "contact", "verticals"])
  .optional();

/* ---------------- pages/home.json ---------------- */
export const homePageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    backgroundImage: z.string().optional(),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
    video: z
      .object({
        enabled: z.boolean(),
        src: z.string().min(1),
        poster: z.string().min(1),
      })
      .optional(),
    diagram: z.object({
      trafficLabel: z.string().min(1),
      sources: z.array(z.string().min(1)).min(1),
      shieldLabel: z.string().min(1),
      shieldSublabel: z.string().min(1),
      crmLabel: z.string().min(1),
      crmSublabel: z.string().min(1),
    }),
  }),
  trustStrip: z.object({
    items: z
      .array(
        z.object({
          icon: z.string().min(1),
          label: z.string().min(1),
          confirmNote: z.string().optional(),
        })
      )
      .min(1),
  }),
  services: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primary: z.object({
      badge: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      highlights: z
        .array(
          z.object({
            title: z.string().min(1),
            description: z.string().min(1),
            confirmNote: z.string().optional(),
          })
        )
        .min(1),
      cta: linkSchema,
    }),
    secondary: z.object({
      badge: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      bullets: z.array(z.string().min(1)).min(1),
      cta: linkSchema,
    }),
  }),
  trafficSources: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  verticalsSection: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    cta: linkSchema,
  }),
  process: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    steps: z.array(stepSchema).min(1),
  }),
  quality: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    checks: z
      .array(
        z.object({
          label: z.string().min(1),
          detail: z.string().min(1),
          confirmNote: z.string().optional(),
        })
      )
      .min(1),
    mockup: z.object({
      title: z.string().min(1),
      badge: z.string().min(1),
      rows: z
        .array(
          z.object({
            name: z.string().min(1),
            status: z.string().min(1),
          })
        )
        .min(1),
      footerNote: z.string().min(1),
    }),
    cta: linkSchema,
  }),
  reporting: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    bullets: z.array(iconCardSchema).min(1),
    mockup: z.object({
      title: z.string().min(1),
      subtitle: z.string().min(1),
      metrics: z
        .array(
          z.object({
            label: z.string().min(1),
            tag: z.string().min(1),
          })
        )
        .min(1),
      chartTitle: z.string().min(1),
      chartCaption: z.string().min(1),
      channelLabels: z.array(z.string().min(1)).min(1),
    }),
  }),
  partners: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    advertiser: z.object({
      badge: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      bullets: z.array(z.string().min(1)).min(1),
      cta: linkSchema,
    }),
    publisher: z.object({
      badge: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      bullets: z.array(z.string().min(1)).min(1),
      cta: linkSchema,
    }),
  }),
  faq: faqSectionSchema,
  finalCta: finalCtaSchema,
});

/* ---------------- pages/about.json ---------------- */
export const aboutPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  story: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    draftNote: z.string().optional(),
    paragraphs: z.array(z.string().min(1)).min(1),
  }),
  pillars: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z
      .array(
        z.object({
          icon: z.string().min(1),
          title: z.string().min(1),
          description: z.string().min(1),
          backLine: z.string().min(1).optional(),
          color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        })
      )
      .min(1),
  }),
  howWeWork: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    steps: z.array(stepSchema).min(1),
  }),
  values: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  team: z.object({
    enabled: z.boolean(),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    members: z.array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        bio: z.string().min(1),
        photo: z.string().min(1),
      })
    ),
  }),
  finalCta: finalCtaSchema,
});

/* ---------------- pages/services.json ---------------- */
export const servicesPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  subNav: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
    })
  ),
  cplSection: z.object({
    id: z.string().min(1),
    badge: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    pricingTitle: z.string().min(1),
    pricingDescription: z.string().min(1),
    leadTypesTitle: z.string().min(1),
    leadTypes: z.array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        confirmNote: z.string().optional(),
      })
    ),
    deliveryTitle: z.string().min(1),
    deliveryMethods: z.array(
      z.object({
        icon: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
        confirmNote: z.string().optional(),
      })
    ),
    cta: linkSchema,
  }),
  trafficSolutions: z.object({
    id: z.string().min(1),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z.array(
      z.object({
        icon: z.string().min(1),
        title: z.string().min(1),
        howItWorks: z.string().min(1),
        bestFitSlugs: z.array(z.string().min(1)).min(1),
      })
    ),
  }),
  mediaBuying: z.object({
    id: z.string().min(1),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  campaignManagement: z.object({
    id: z.string().min(1),
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    steps: z.array(stepSchema).min(1),
  }),
  cpiSection: z.object({
    id: z.string().min(1),
    badge: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    features: z.array(iconCardSchema).min(1),
    cta: linkSchema,
  }),
  coreCapabilities: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  faq: faqSectionSchema,
  finalCta: finalCtaSchema,
});

/* ---------------- pages/advertisers.json ---------------- */
export const advertisersPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  benefits: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  whatYouCanBuy: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    confirmNote: z.string().optional(),
    items: z
      .array(
        z.object({
          verticalSlug: z.string().min(1),
          leadType: z.string().min(1),
          filters: z.array(z.string().min(1)).min(1),
        })
      )
      .min(1),
  }),
  onboarding: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    steps: z.array(stepSchema).min(1),
  }),
  guarantee: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    points: z.array(z.string().min(1)).min(1),
    confirmNote: z.string().optional(),
  }),
  reporting: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    bullets: z.array(iconCardSchema).min(1),
    mockup: z.object({
      title: z.string().min(1),
      subtitle: z.string().min(1),
      metrics: z
        .array(
          z.object({
            label: z.string().min(1),
            tag: z.string().min(1),
          })
        )
        .min(1),
      chartTitle: z.string().min(1),
      chartCaption: z.string().min(1),
      channelLabels: z.array(z.string().min(1)).min(1),
    }),
  }),
  inquiryForm: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    fields: z.object({
      fullName: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      company: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      email: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      phone: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      website: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      verticals: z.object({
        label: z.string().min(1),
        helper: z.string().min(1),
      }),
      monthlyVolume: z.object({
        label: z.string().min(1),
        placeholder: z.string().min(1),
        options: z.array(z.string().min(1)).min(1),
      }),
      targetCpl: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      targetStates: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      message: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      consent: z.object({ label: z.string().min(1) }),
    }),
    submitButton: z.string().min(1),
    submittingButton: z.string().min(1),
    successTitle: z.string().min(1),
    successMessage: z.string().min(1),
  }),
  faq: faqSectionSchema,
  finalCta: finalCtaSchema,
});

/* ---------------- pages/publishers.json ---------------- */
export const publishersPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  benefits: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    items: z
      .array(
        iconCardSchema.extend({
          confirmNote: z.string().optional(),
        })
      )
      .min(1),
  }),
  approvedTraffic: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    confirmNote: z.string().optional(),
    allowedTitle: z.string().min(1),
    allowed: z.array(z.string().min(1)).min(1),
    prohibitedTitle: z.string().min(1),
    prohibited: z.array(z.string().min(1)).min(1),
  }),
  howItWorks: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    steps: z.array(stepSchema).min(1),
  }),
  registerForm: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    trafficOptions: z.array(z.string().min(1)).min(1),
    fields: z.object({
      name: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      company: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      email: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      contactHandle: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      website: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      trafficTypes: z.object({ label: z.string().min(1), helper: z.string().min(1) }),
      verticals: z.object({ label: z.string().min(1), helper: z.string().min(1) }),
      monthlyVolume: z.object({
        label: z.string().min(1),
        placeholder: z.string().min(1),
        options: z.array(z.string().min(1)).min(1),
      }),
      message: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      agreeTerms: z.object({ label: z.string().min(1) }),
    }),
    submitButton: z.string().min(1),
    submittingButton: z.string().min(1),
    successTitle: z.string().min(1),
    successMessage: z.string().min(1),
  }),
  faq: faqSectionSchema,
  finalCta: finalCtaSchema,
});

/* ---------------- pages/quality-compliance.json ---------------- */
export const qualityPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  pipeline: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    steps: z
      .array(
        stepSchema.extend({
          confirmNote: z.string().optional(),
        })
      )
      .min(1),
  }),
  commitments: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    fallbackMessage: z.string().min(1),
    items: z
      .array(
        z.object({
          key: z.string().min(1),
          title: z.string().min(1),
          description: z.string().min(1),
          confirmed: z.boolean(),
          confirmNote: z.string().optional(),
        })
      )
      .min(1),
  }),
  publisherStandards: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z.array(iconCardSchema).min(1),
  }),
  reportingTransparency: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
  }),
  finalCta: finalCtaSchema,
});

/* ---------------- pages/verticals-index.json ---------------- */
export const verticalsIndexPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
  }),
  faq: faqSectionSchema,
  finalCta: finalCtaSchema,
});

/* ---------------- pages/contact.json ---------------- */
export const contactPageSchema = z.object({
  theme: pageThemeNameSchema,
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
  }),
  cards: z.object({
    emailTitle: z.string().min(1),
    emailButton: z.string().min(1),
    whatsappTitle: z.string().min(1),
    whatsappButton: z.string().min(1),
    whatsappFallback: z.string().min(1),
    socialsTitle: z.string().min(1),
    socialsSubtitle: z.string().min(1),
  }),
  office: z.object({
    addressLabel: z.string().min(1),
    hoursLabel: z.string().min(1),
    addressValue: z.string().min(1),
    hoursValue: z.string().min(1),
  }),
  directInfo: z.object({
    heading: z.string().min(1),
    emailLabel: z.string().min(1),
    phoneLabel: z.string().min(1),
    hoursLabel: z.string().min(1),
    addressLabel: z.string().min(1),
    responseNote: z.string().min(1),
  }),
  form: z.object({
    heading: z.string().min(1),
    subheading: z.string().min(1),
    toggleLabel: z.string().min(1),
    inquiryTypes: z.array(
      z.object({
        value: z.enum(["advertiser", "publisher", "compliance", "general"]),
        label: z.string().min(1),
      })
    ),
    fields: z.object({
      inquiryType: z.object({ label: z.string().min(1) }),
      name: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      company: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      email: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      phone: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      vertical: z.object({
        label: z.string().min(1),
        placeholder: z.string().min(1),
        options: z.array(z.string().min(1)).min(1),
      }),
      message: z.object({ label: z.string().min(1), placeholder: z.string().min(1) }),
      consent: z.object({ label: z.string().min(1) }),
    }),
    submitButton: z.string().min(1),
    submittingButton: z.string().min(1),
    successTitle: z.string().min(1),
    successMessage: z.string().min(1),
    errorFallback: z.string().min(1),
  }),
  faq: faqSectionSchema,
});

/* ---------------- verticals/*.json ---------------- */
export const verticalSchema = z.object({
  slug: z.string().min(1),
  order: z.number().int().positive(),
  tier: z.enum(["primary", "additional"]).optional(),
  category: z.enum(["Insurance", "Finance", "Consumer", "Apps"]),
  name: z.string().min(1),
  shortName: z.string().min(1),
  model: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  icon: z.string().min(1),
  cardSummary: z.string().min(1),
  image: z.object({
    src: z.string().min(1),
    alt: z.string().min(1),
  }),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    primaryButton: linkSchema,
    secondaryButton: linkSchema,
  }),
  overview: z.object({
    heading: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
  }),
  leadTypes: z.array(z.string().min(1)).min(1),
  qualificationFields: z.array(z.string().min(1)).min(1),
  trafficSources: z.array(z.string().min(1)).min(1),
  validationSteps: z.array(z.string().min(1)).min(1),
  idealAdvertisers: z.array(z.string().min(1)).min(1),
  deliveryOptions: z.array(z.string().min(1)).min(1),
  complianceNotes: z.array(z.string().min(1)).min(1),
  confirmNote: z.string().optional(),
  prelanderHref: z.string().optional(),
  faq: z.array(faqItemSchema).min(1),
});

/* ---------------- pages/case-studies.json ---------------- */
export const caseStudiesPageSchema = z.object({
  published: z.boolean(),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
  }),
  placeholders: z
    .array(
      z.object({
        vertical: z.string().min(1),
        status: z.string().min(1),
        icon: z.string().min(1),
      })
    )
    .min(1),
  caseStudies: z.array(
    z.object({
      title: z.string().min(1),
      vertical: z.string().min(1),
      challenge: z.string().min(1),
      approach: z.string().min(1),
      results: z.string().min(1),
      date: z.string().min(1),
    })
  ),
  finalCta: finalCtaSchema,
});

/* ---------------- prelanders/*.json (/go/*) ---------------- */
export const prelanderStepSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  helperText: z.string().optional(),
  inputType: z.enum(["zip", "choice", "text", "email", "phone", "slider", "consent"]),
  placeholder: z.string().optional(),
  options: z.array(z.string()).optional(),
  slider: z
    .object({
      min: z.number(),
      max: z.number(),
      step: z.number(),
      defaultValue: z.number(),
      prefix: z.string().optional(),
    })
    .optional(),
});

export const prelanderSchema = z.object({
  slug: z.string().min(1),
  verticalSlug: z.string().min(1),
  brandName: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    ctaLabel: z.string().min(1),
    mode: z.enum(["zip", "slider"]),
    zipPlaceholder: z.string().optional(),
    slider: z
      .object({
        label: z.string().min(1),
        min: z.number(),
        max: z.number(),
        step: z.number(),
        defaultValue: z.number(),
      })
      .optional(),
  }),
  benefits: z.array(
    z.object({
      icon: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
    })
  ),
  howItWorks: z.object({
    title: z.string().min(1),
    steps: z.array(
      z.object({
        number: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
      })
    ),
  }),
  steps: z.array(prelanderStepSchema).min(1),
  consent: z.object({
    text: z.string().min(1),
    checkboxLabel: z.string().min(1),
  }),
  thankYou: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    note: z.string().min(1),
  }),
  faq: z.array(faqItemSchema).min(1),
});

/* ---------------- Contact Form Action Schema ---------------- */
export const contactSubmissionSchema = z.object({
  inquiryType: z.enum(["advertiser", "publisher", "compliance", "general"]),
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().min(2, "Please enter your company name.").max(150),
  email: z.string().trim().email("Please enter a valid work email address.").max(180),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  vertical: z.string().trim().max(100).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least a brief sentence about your campaign or traffic.")
    .max(3000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you agree to be contacted regarding this inquiry." }),
  }),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot field
  turnstileToken: z.string().optional().or(z.literal("")),
});

export const advertiserInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().min(2, "Please enter your company name.").max(150),
  email: z.string().trim().email("Please enter a valid work email.").max(180),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(40),
  websiteUrl: z.string().trim().min(4, "Please enter your website domain or URL.").max(250),
  verticals: z.array(z.string().min(1)).min(1, "Please select at least one vertical."),
  monthlyVolume: z.string().trim().min(1, "Please choose an estimated monthly volume."),
  targetCpl: z.string().trim().max(80).optional().or(z.literal("")),
  targetStates: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please share a brief note about your campaign goals.").max(3000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree to be contacted about your inquiry." }),
  }),
  honeypot: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional().or(z.literal("")),
});

export const publisherApplicationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  company: z.string().trim().min(2, "Please enter your company or network name.").max(150),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  contactHandle: z.string().trim().min(3, "Please enter your phone, Skype, or Telegram.").max(100),
  websiteUrl: z.string().trim().min(4, "Please enter your website or traffic source URL.").max(250),
  trafficTypes: z.array(z.string().min(1)).min(1, "Please select at least one traffic type."),
  verticals: z.array(z.string().min(1)).min(1, "Please select at least one vertical."),
  monthlyVolume: z.string().trim().min(1, "Please choose an estimated monthly volume."),
  message: z.string().trim().min(10, "Please share brief details about your traffic and geos.").max(3000),
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: "Please agree to our Terms & Conditions and Privacy Policy." }),
  }),
  honeypot: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional().or(z.literal("")),
});

export type SiteContent = z.infer<typeof siteSchema>;
export type HomePageContent = z.infer<typeof homePageSchema>;
export type AboutPageContent = z.infer<typeof aboutPageSchema>;
export type ServicesPageContent = z.infer<typeof servicesPageSchema>;
export type AdvertisersPageContent = z.infer<typeof advertisersPageSchema>;
export type PublishersPageContent = z.infer<typeof publishersPageSchema>;
export type QualityPageContent = z.infer<typeof qualityPageSchema>;
export type VerticalsIndexPageContent = z.infer<typeof verticalsIndexPageSchema>;
export type ContactPageContent = z.infer<typeof contactPageSchema>;
export type CaseStudiesPageContent = z.infer<typeof caseStudiesPageSchema>;
export type VerticalContent = z.infer<typeof verticalSchema>;
export type PrelanderContent = z.infer<typeof prelanderSchema>;
export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
export type FaqItem = z.infer<typeof faqItemSchema>;
