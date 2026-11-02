/**
 * GROQ queries for `news` documents and `category` / `tag` references.
 *
 * Expected Studio schema (see your Sanity project):
 * - `news`: `slug`, `title`, `shortTitle`, `description`, `category` (ref → `category`), `pinned`,
 *   `publishedAt`, `thumbnail` (with `thumbnail.alt`), `primaryKeywords`, `secondaryKeywords`,
 *   `seoTitle`, `seoDescription`, `content`, `relatedNews` (refs → `news`),
 *   `tags` (array of refs → `tag`, or array of strings)
 * - `category`: `name`, `slug`
 * - `tag`: `name`, `slug`
 *
 * New optional fields:
 * - `shortTitle`      – short display title used on the News listing page (falls back to `title`)
 * - `thumbnail.alt`   – alt text for the thumbnail image (falls back to legacy `thumbnailAlt` or `title`)
 * - `seoTitle`        – HTML <title> and og:title / twitter:title (falls back to `title`)
 * - `seoDescription`  – meta description and og:description / twitter:description (falls back to `description`)
 */

/** Single post shape reused in list and detail queries. */
export const newsPostProjection = `{
  _id,
  title,
  shortTitle,
  description,
  "thumbnailAlt": coalesce(thumbnail.alt, thumbnailAlt),
  seoTitle,
  seoDescription,
  "category": category->name,
  "pinned": pinned,
  slug,
  publishedAt,
  primaryKeywords,
  secondaryKeywords,
  "tags": coalesce(
    tags[]->name,
    tags[],
    []
  ),
  "content": content[]{
    ...,
    _type == "videoEmbed" => {
      ...,
      "videoFileUrl": videoFile.asset->url
    }
  },
  "thumbnail": coalesce(thumbnail, mainImage, image, heroImage),
  "relatedBlogs": coalesce(relatedNews, relatedBlogs, relatedPosts)[]->{
    _id,
    title,
    shortTitle,
    description,
    slug,
    publishedAt,
    "category": category->name,
    "thumbnail": coalesce(thumbnail, mainImage, image, heroImage),
    "thumbnailAlt": coalesce(thumbnail.alt, thumbnailAlt)
  }
}`;

/** `$type` must be `news` (or your override from `sanity/constants.ts`), never `post` / `blogPost`. */
export const newsListQuery = `
  *[_type == $type && defined(slug.current)] | order(publishedAt desc)
  ${newsPostProjection}
`;

export const newsBySlugQuery = `
  *[_type == $type && slug.current == $slug][0]
  ${newsPostProjection}
`;

/** All category document names for the news listing filter (ordered). */
export const newsCategoriesQuery = `
  *[_type == "category" && defined(name)] | order(name asc) {
    name
  }
`;

/** All tag document names for the news listing filter (ordered). */
export const newsTagsQuery = `
  *[_type == "tag" && defined(name)] | order(name asc) {
    name
  }
`;

// ── Home Page ────────────────────────────────────────────────────────────────

/**
 * Reusable image projection that returns a stable shape for `imageWithAlt` fields:
 *   { url, lqip, alt, width, height }
 *
 * `width`/`height` come from the editor-supplied intrinsic-size hints (NOT the
 * raw asset dimensions); they map to the same `width`/`height` props on next/image
 * that the components were already using.
 */
const imageWithAltProjection = `{
  "url": image.asset->url,
  "lqip": image.asset->metadata.lqip,
  "alt": coalesce(alt, ""),
  "width": coalesce(width, 0),
  "height": coalesce(height, 0)
}`;

const richHeadingProjection = `[]{
  text,
  "highlight": coalesce(highlight, false),
  "lineBreakAfter": coalesce(lineBreakAfter, false)
}`;

/**
 * Full home-page projection. Keep the field shape in sync with `HomePageData`
 * in `sanity/home-types.ts`.
 *
 * Singleton id is `homePage` (set in `studio-structurely/schemaTypes/homePage.ts`
 * and `sanity.config.ts`). We also accept any `_type == "homePage"` doc as a
 * fallback in case the singleton id was changed in the dataset.
 */
export const homePageQuery = `
  *[_type == "homePage"] | order(_updatedAt desc)[0]{
    "seo": seo{
      title,
      description
    },
    "hero": hero{
      "headline": headline${richHeadingProjection},
      "subheading": coalesce(subheading, "")
    },
    "liveDemo": liveDemo{
      "prefix": coalesce(prefix, ""),
      "middle": coalesce(middle, ""),
      "suffix": coalesce(suffix, ""),
      "helperText": coalesce(helperText, "")
    },
    "heroAnimation": heroAnimation{
      "asset": asset{
        "mediaType": coalesce(mediaType, "rive"),
        "riveUrl": riveFile.asset->url,
        "image": image${imageWithAltProjection}
      }
    },
    "trustedLogos": trustedLogos{
      "lead": coalesce(lead, ""),
      "accent": coalesce(accent, ""),
      "logos": logos[]${imageWithAltProjection}
    },
    "automateVideo": automateVideo{
      "badge": coalesce(badge, ""),
      "headline": headline${richHeadingProjection},
      "videoSrc": videoSrc{
        "sourceType": coalesce(sourceType, "external"),
        "uploadUrl": videoFile.asset->url,
        "externalUrl": externalUrl
      },
      "videoPoster": videoPoster{
        "sourceType": coalesce(sourceType, "external"),
        "uploadUrl": videoFile.asset->url,
        "externalUrl": externalUrl
      },
      "videoTitle": coalesce(videoTitle, "")
    },
    "stats": stats{
      "stats": stats[]{
        end,
        "suffix": coalesce(suffix, ""),
        "decimals": coalesce(decimals, 0),
        label,
        "highlight": coalesce(highlight, false),
        "snap": snap
      }
    },
    "problem": problem{
      "badge": coalesce(badge, ""),
      "headline": headline${richHeadingProjection},
      "desktopLayers": desktopLayers[]${imageWithAltProjection},
      "mobileImage": mobileImage${imageWithAltProjection}
    },
    "crmLogos": crmLogos{
      "badge": coalesce(badge, ""),
      "headline": headline${richHeadingProjection},
      "logos": logos[]{
        "image": image${imageWithAltProjection},
        "smWidth": coalesce(smWidth, 0),
        "smHeight": coalesce(smHeight, 0),
        "hasShadow": coalesce(hasShadow, false)
      }
    },
    "aiFeatures": aiFeatures{
      "cards": cards[]{
        statText,
        heading,
        description,
        imageAlt,
        "riveSrc": riveSrc{ src }
      }
    },
    "howItWorks": howItWorks{
      "headline": coalesce(headline, ""),
      "features": features[]{
        title,
        description,
        "pillLabels": coalesce(pillLabels, []),
        "iconImage": iconImage${imageWithAltProjection},
        "iconWidth": coalesce(iconWidth, 0),
        "iconHeight": coalesce(iconHeight, 0)
      },
      "riveSrc": riveSrc{ src }
    },
    "smartOutreach": smartOutreach{
      "badge": coalesce(badge, ""),
      "headline": headline${richHeadingProjection},
      "rowOneChips": coalesce(rowOneChips, [])[]{ label, color, iconKey },
      "rowTwoChips": coalesce(rowTwoChips, [])[]{ label, color, iconKey }
    },
    "useCases": useCases{
      "headline": coalesce(headline, ""),
      "industrySelector": industrySelector{
        "riveSrc": riveSrc{ src },
        "handIcon": handIcon${imageWithAltProjection},
        "prevAriaLabel": coalesce(prevAriaLabel, ""),
        "nextAriaLabel": coalesce(nextAriaLabel, ""),
        "loadingLabel": coalesce(loadingLabel, ""),
        "industries": industries[]{
          title,
          description,
          riveState,
          "chat": chat{
            sender,
            subtitle,
            time,
            "messages": messages[]{ text, "fromUser": coalesce(fromUser, false) }
          }
        }
      }
    }
  }
`;

/**
 * Slim projection used by `generateMetadata`. Kept separate so the metadata
 * pass doesn't pull the entire document over the wire.
 */
export const homePageSeoQuery = `
  *[_type == "homePage"] | order(_updatedAt desc)[0]{
    "seo": seo{ title, description }
  }
`;

// ── Reusable projections shared across page singletons ──────────────────────

const seoProjection = `seo{ title, description }`;

const linkButtonProjection = `{
  "label": coalesce(label, ""),
  "href": coalesce(href, ""),
  "variant": coalesce(variant, "primary")
}`;

const trustedLogosProjection = `{
  "lead": coalesce(lead, ""),
  "accent": coalesce(accent, ""),
  "logos": coalesce(logos, [])[]${imageWithAltProjection}
}`;

const industrySelectorProjection = `{
  "riveSrc": riveSrc{ src },
  "handIcon": handIcon${imageWithAltProjection},
  "prevAriaLabel": coalesce(prevAriaLabel, ""),
  "nextAriaLabel": coalesce(nextAriaLabel, ""),
  "loadingLabel": coalesce(loadingLabel, ""),
  "industries": coalesce(industries, [])[]{
    title,
    description,
    riveState,
    "chat": chat{
      sender,
      subtitle,
      time,
      "messages": coalesce(messages, [])[]{ text, "fromUser": coalesce(fromUser, false) }
    }
  }
}`;

// ── About Page ──────────────────────────────────────────────────────────────

export const aboutPageQuery = `
  *[_type == "aboutPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "hero": hero{
      "headline": coalesce(headline, ""),
      "intro": coalesce(intro, ""),
      "bannerHighlight": coalesce(bannerHighlight, [])${richHeadingProjection}
    },
    "whoWeAre": whoWeAre{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "paragraphs": coalesce(paragraphs, []),
      "closingNote": coalesce(closingNote, [])${richHeadingProjection},
      "logo": logo${imageWithAltProjection},
      "riveAsset": riveAsset{
        "mediaType": coalesce(mediaType, "rive"),
        "riveUrl": riveFile.asset->url,
        "image": image${imageWithAltProjection}
      }
    },
    "whatWeBelieve": whatWeBelieve{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, ""),
      "tabLabel": coalesce(tabLabel, ""),
      "pillars": coalesce(pillars, [])[]{
        "label": coalesce(label, "")
      },
      "closingBelief": coalesce(closingBelief, [])${richHeadingProjection}
    },
    "problem": problem{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "intro": coalesce(intro, ""),
      "bridge": coalesce(bridge, ""),
      "problems": coalesce(problems, [])[]{
        "label": coalesce(label, ""),
        "iconKey": coalesce(iconKey, "leadsWait")
      },
      "closing": coalesce(closing, [])${richHeadingProjection}
    },
    "structuredSystem": structuredSystem{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "intro": coalesce(intro, ""),
      "requiresChip": coalesce(requiresChip, ""),
      "items": coalesce(items, [])[]{
        "label": coalesce(label, ""),
        "icon": icon${imageWithAltProjection}
      },
      "closingParagraphs": coalesce(closingParagraphs, [])
    },
    "byTheNumbers": byTheNumbers{
      "headline": coalesce(headline, ""),
      "stats": coalesce(stats, [])[]{
        "label": coalesce(label, ""),
        "value": coalesce(value, ""),
        "sublabel": coalesce(sublabel, "")
      }
    },
    "whyItMatters": whyItMatters{
      "headline": coalesce(headline, ""),
      "subtitle": coalesce(subtitle, ""),
      "bullets": coalesce(bullets, []),
      "closingParagraphs": coalesce(closingParagraphs, [])
    }
  }
`;

export const aboutPageSeoQuery = `
  *[_type == "aboutPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── How It Works Page ───────────────────────────────────────────────────────

export const howItWorksPageQuery = `
  *[_type == "howItWorksPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "leadCaptureHeader": leadCaptureHeader{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection}
    },
    "leadCapture": leadCapture{
      "sources": coalesce(sources, [])[]{
        "label": coalesce(label, ""),
        "icon": icon${imageWithAltProjection}
      },
      "closing": coalesce(closing, [])${richHeadingProjection}
    },
    "heroButtons": heroButtons{
      "primaryCta": primaryCta${linkButtonProjection},
      "secondaryCta": secondaryCta${linkButtonProjection}
    },
    "multiChannel": multiChannel{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "chip": coalesce(chip, ""),
      "channels": coalesce(channels, [])[]{
        "label": coalesce(label, ""),
        "iconKey": coalesce(iconKey, "sms")
      },
      "footerLine": coalesce(footerLine, [])${richHeadingProjection}
    },
    "structuredConversation": structuredConversation{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "tagline": coalesce(tagline, ""),
      "checklist": coalesce(checklist, []),
      "closing": coalesce(closing, ""),
      "riveSrc": riveSrc{ src }
    },
    "intelligentQualification": intelligentQualification{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "chip": coalesce(chip, ""),
      "signals": coalesce(signals, [])[]{
        "label": coalesce(label, ""),
        "icon": icon${imageWithAltProjection}
      },
      "chevronIcon": chevronIcon${imageWithAltProjection},
      "routingIntro": coalesce(routingIntro, ""),
      "routingOptions": coalesce(routingOptions, [])[]{
        "text": coalesce(text, "")
      }
    },
    "persistentFollowUp": persistentFollowUp{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "rightColumn": coalesce(rightColumn, [])${richHeadingProjection},
      "chip": coalesce(chip, ""),
      "timeline": coalesce(timeline, [])[]{
        "text": coalesce(text, "")
      },
      "backgroundImage": backgroundImage${imageWithAltProjection}
    },
    "noLeads": noLeads{
      "bannerText": coalesce(bannerText, "")
    },
    "crmSynchronization": crmSynchronization{
      "headline": coalesce(headline, [])${richHeadingProjection},
      "chip": coalesce(chip, ""),
      "steps": coalesce(steps, [])[]{
        "label": coalesce(label, ""),
        "icon": icon${imageWithAltProjection}
      },
      "closingLines": coalesce(closingLines, [])
    }
  }
`;

export const howItWorksPageSeoQuery = `
  *[_type == "howItWorksPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── Use Cases Page ──────────────────────────────────────────────────────────

export const useCasesPageQuery = `
  *[_type == "useCasesPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "hero": hero{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, ""),
      "body": coalesce(body, [])${richHeadingProjection}
    },
    "industrySelector": industrySelector${industrySelectorProjection},
    "leadEnvironments": leadEnvironments{
      "trustedLogos": trustedLogos${trustedLogosProjection},
      "bannerCtaLabel": coalesce(bannerCtaLabel, ""),
      "bannerCtaHref": coalesce(bannerCtaHref, "")
    }
  }
`;

export const useCasesPageSeoQuery = `
  *[_type == "useCasesPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── Try Page ────────────────────────────────────────────────────────────────

export const tryPageQuery = `
  *[_type == "tryPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "contact": contact{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "step1Title": coalesce(step1Title, ""),
      "step1Body": coalesce(step1Body, ""),
      "step2Title": coalesce(step2Title, ""),
      "step2Body": coalesce(step2Body, ""),
      "formLoadErrorMessage": coalesce(formLoadErrorMessage, "")
    },
    "trustedLogos": trustedLogos${trustedLogosProjection}
  }
`;

export const tryPageSeoQuery = `
  *[_type == "tryPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── Contact Page ────────────────────────────────────────────────────────────

export const contactPageQuery = `
  *[_type == "contactPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "contact": contact{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "formLoadErrorMessage": coalesce(formLoadErrorMessage, "")
    },
    "trustedLogos": trustedLogos${trustedLogosProjection}
  }
`;

export const contactPageSeoQuery = `
  *[_type == "contactPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── Pricing Page ────────────────────────────────────────────────────────────

export const pricingPageQuery = `
  *[_type == "pricingPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection},
    "hero": hero{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "subcopyDesktop": coalesce(subcopyDesktop, ""),
      "subcopyMobile": coalesce(subcopyMobile, ""),
      "middleChip": coalesce(middleChip, ""),
      "bullets": coalesce(bullets, [])
    },
    "comparison": comparison{
      "plans": coalesce(plans, [])[]{
        "name": coalesce(name, ""),
        "badge": coalesce(badge, ""),
        "description": coalesce(description, ""),
        "featuresLabel": coalesce(featuresLabel, ""),
        "features": coalesce(features, []),
        "ctaLabel": coalesce(ctaLabel, ""),
        "ctaHref": coalesce(ctaHref, "")
      }
    },
    "whiteLabel": whiteLabel{
      "headline": coalesce(headline, ""),
      "body": coalesce(body, ""),
      "bullets": coalesce(bullets, []),
      "outlineCtaLabel": coalesce(outlineCtaLabel, ""),
      "outlineCtaHref": coalesce(outlineCtaHref, ""),
      "accentBarText": coalesce(accentBarText, ""),
      "accentBarHref": coalesce(accentBarHref, "")
    },
    "addon": addon{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "paragraphs": coalesce(paragraphs, []),
      "ctaLabel": coalesce(ctaLabel, ""),
      "humanLabel": coalesce(humanLabel, ""),
      "aiLabel": coalesce(aiLabel, ""),
      "dynamicCaptions": coalesce(dynamicCaptions, [])[]{
        "mode": coalesce(mode, "human"),
        "text": coalesce(text, "")
      },
      "features": coalesce(features, [])[]{
        "title": coalesce(title, ""),
        "description": coalesce(description, ""),
        "iconKey": coalesce(iconKey, "toggleAiHuman")
      }
    },
    "actionCredits": actionCredits{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "intro": coalesce(intro, ""),
      "creditRows": coalesce(creditRows, [])[]{
        "topLabel": coalesce(topLabel, ""),
        "label": coalesce(label, ""),
        "subLabel": coalesce(subLabel, ""),
        "iconKey": coalesce(iconKey, "sms")
      },
      "footerNote": coalesce(footerNote, "")
    },
    "onboarding": onboarding{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, ""),
      "paragraphs": coalesce(paragraphs, []),
      "ctaLabel": coalesce(ctaLabel, ""),
      "featureRows": coalesce(featureRows, [])[]{
        "left": left{
          "title": coalesce(title, ""),
          "description": coalesce(description, ""),
          "iconKey": coalesce(iconKey, "platformSetup")
        },
        "right": right{
          "title": coalesce(title, ""),
          "description": coalesce(description, ""),
          "iconKey": coalesce(iconKey, "platformSetup")
        }
      }
    },
    "comparePlans": comparePlans{
      "headline": coalesce(headline, ""),
      "columnHeaders": coalesce(columnHeaders, []),
      "rows": coalesce(rows, [])[]{
        "label": coalesce(label, ""),
        "values": coalesce(values, [])
      }
    },
    "faq": faq{
      "headline": coalesce(headline, ""),
      "subtitle": coalesce(subtitle, ""),
      "defaultOpenIndex": defaultOpenIndex,
      "items": coalesce(items, [])[]{
        "question": coalesce(question, ""),
        "answer": coalesce(answer, "")
      }
    },
    "pilot": pilot{
      "badge": coalesce(badge, ""),
      "headline": coalesce(headline, [])${richHeadingProjection},
      "primaryCta": primaryCta${linkButtonProjection},
      "secondaryCta": secondaryCta${linkButtonProjection},
      "supportLine": coalesce(supportLine, ""),
      "riveSrc": riveSrc{ src }
    }
  }
`;

export const pricingPageSeoQuery = `
  *[_type == "pricingPage"] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

// ── Site Header / Footer (singletons) ───────────────────────────────────────

const siteNavLinkProjection = `{
  "label": coalesce(label, ""),
  "href": coalesce(href, ""),
  "external": coalesce(external, false)
}`;

export const siteHeaderQuery = `
  *[_type == "siteHeader"] | order(_updatedAt desc)[0]{
    "logo": logo${imageWithAltProjection},
    "logoHref": coalesce(logoHref, "/"),
    "navLinks": coalesce(navLinks, [])[]${siteNavLinkProjection},
    "companyMenu": companyMenu{
      "label": coalesce(label, "Company"),
      "links": coalesce(links, [])[]${siteNavLinkProjection}
    },
    "contactSalesLink": contactSalesLink${siteNavLinkProjection},
    "loginLink": loginLink${siteNavLinkProjection},
    "tryAiCta": tryAiCta${siteNavLinkProjection}
  }
`;

export const siteFooterQuery = `
  *[_type == "siteFooter"] | order(_updatedAt desc)[0]{
    "logo": logo${imageWithAltProjection},
    "logoHref": coalesce(logoHref, "/"),
    "contactBlocks": coalesce(contactBlocks, [])[]{
      "title": coalesce(title, ""),
      "body": coalesce(body, ""),
      "href": href
    },
    "primaryNavLinks": coalesce(primaryNavLinks, [])[]${siteNavLinkProjection},
    "accountLinks": coalesce(accountLinks, [])[]${siteNavLinkProjection},
    "copyright": coalesce(copyright, "")
  }
`;

// ── Generic Marketing Pages ─────────────────────────────────────────────────

const genericPageSectionProjection = `{
  _key,
  _type,
  _type == "heroSection" => {
    "headline": headline${richHeadingProjection},
    "subheading": coalesce(subheading, "")
  },
  _type == "liveDemoSection" => {
    "prefix": coalesce(prefix, ""),
    "middle": coalesce(middle, ""),
    "suffix": coalesce(suffix, ""),
    "helperText": coalesce(helperText, "")
  },
  _type == "heroAnimationSection" => {
    "asset": asset{
      "mediaType": coalesce(mediaType, "rive"),
      "riveUrl": riveFile.asset->url,
      "image": image${imageWithAltProjection}
    }
  },
  _type == "trustedLogosSection" => ${trustedLogosProjection},
  _type == "automateVideoSection" => {
    "badge": coalesce(badge, ""),
    "headline": headline${richHeadingProjection},
    "videoSrc": videoSrc{
      "sourceType": coalesce(sourceType, "external"),
      "uploadUrl": videoFile.asset->url,
      "externalUrl": externalUrl
    },
    "videoPoster": videoPoster{
      "sourceType": coalesce(sourceType, "external"),
      "uploadUrl": videoFile.asset->url,
      "externalUrl": externalUrl
    },
    "videoTitle": coalesce(videoTitle, "")
  },
  _type == "statsSection" => {
    "stats": coalesce(stats, [])[]{
      end,
      "suffix": coalesce(suffix, ""),
      "decimals": coalesce(decimals, 0),
      label,
      "highlight": coalesce(highlight, false),
      "snap": snap
    }
  },
  _type == "problemSection" => {
    "badge": coalesce(badge, ""),
    "headline": headline${richHeadingProjection},
    "desktopLayers": coalesce(desktopLayers, [])[]${imageWithAltProjection},
    "mobileImage": mobileImage${imageWithAltProjection}
  },
  _type == "crmLogosSection" => {
    "badge": coalesce(badge, ""),
    "headline": headline${richHeadingProjection},
    "logos": coalesce(logos, [])[]{
      "image": image${imageWithAltProjection},
      "smWidth": coalesce(smWidth, 0),
      "smHeight": coalesce(smHeight, 0),
      "hasShadow": coalesce(hasShadow, false)
    }
  },
  _type == "aiFeaturesSection" => {
    "cards": coalesce(cards, [])[]{
      statText,
      heading,
      description,
      imageAlt,
      "riveSrc": riveSrc{ src }
    }
  },
  _type == "howItWorksSection" => {
    "headline": coalesce(headline, ""),
    "features": coalesce(features, [])[]{
      title,
      description,
      "pillLabels": coalesce(pillLabels, []),
      "iconImage": iconImage${imageWithAltProjection},
      "iconWidth": coalesce(iconWidth, 0),
      "iconHeight": coalesce(iconHeight, 0)
    },
    "riveSrc": riveSrc{ src }
  },
  _type == "smartOutreachSection" => {
    "badge": coalesce(badge, ""),
    "headline": headline${richHeadingProjection},
    "rowOneChips": coalesce(rowOneChips, [])[]{ label, color, iconKey },
    "rowTwoChips": coalesce(rowTwoChips, [])[]{ label, color, iconKey }
  },
  _type == "industrySelector" => ${industrySelectorProjection},
  _type == "useCasesSection" => {
    "headline": coalesce(headline, ""),
    "industrySelector": industrySelector${industrySelectorProjection}
  },
  _type == "aboutHeroSection" => {
    "headline": coalesce(headline, ""),
    "intro": coalesce(intro, ""),
    "bannerHighlight": coalesce(bannerHighlight, [])${richHeadingProjection}
  },
  _type == "whoWeAreSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "paragraphs": coalesce(paragraphs, []),
    "closingNote": coalesce(closingNote, [])${richHeadingProjection},
    "logo": logo${imageWithAltProjection},
    "riveAsset": riveAsset{
      "mediaType": coalesce(mediaType, "rive"),
      "riveUrl": riveFile.asset->url,
      "image": image${imageWithAltProjection}
    }
  },
  _type == "whatWeBelieveSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, ""),
    "tabLabel": coalesce(tabLabel, ""),
    "pillars": coalesce(pillars, [])[]{
      "label": coalesce(label, "")
    },
    "closingBelief": coalesce(closingBelief, [])${richHeadingProjection}
  },
  _type == "aboutProblemSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "intro": coalesce(intro, ""),
    "bridge": coalesce(bridge, ""),
    "problems": coalesce(problems, [])[]{
      "label": coalesce(label, ""),
      "iconKey": coalesce(iconKey, "leadsWait")
    },
    "closing": coalesce(closing, [])${richHeadingProjection}
  },
  _type == "structuredSystemSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "intro": coalesce(intro, ""),
    "requiresChip": coalesce(requiresChip, ""),
    "items": coalesce(items, [])[]{
      "label": coalesce(label, ""),
      "icon": icon${imageWithAltProjection}
    },
    "closingParagraphs": coalesce(closingParagraphs, [])
  },
  _type == "byTheNumbersSection" => {
    "headline": coalesce(headline, ""),
    "stats": coalesce(stats, [])[]{
      "label": coalesce(label, ""),
      "value": coalesce(value, ""),
      "sublabel": coalesce(sublabel, "")
    }
  },
  _type == "whyItMattersSection" => {
    "headline": coalesce(headline, ""),
    "subtitle": coalesce(subtitle, ""),
    "bullets": coalesce(bullets, []),
    "closingParagraphs": coalesce(closingParagraphs, [])
  },
  _type == "leadCaptureHeaderSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection}
  },
  _type == "leadCaptureSection" => {
    "sources": coalesce(sources, [])[]{
      "label": coalesce(label, ""),
      "icon": icon${imageWithAltProjection}
    },
    "closing": coalesce(closing, [])${richHeadingProjection}
  },
  _type == "heroButtonsSection" => {
    "primaryCta": primaryCta${linkButtonProjection},
    "secondaryCta": secondaryCta${linkButtonProjection}
  },
  _type == "multiChannelSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "chip": coalesce(chip, ""),
    "channels": coalesce(channels, [])[]{
      "label": coalesce(label, ""),
      "iconKey": coalesce(iconKey, "sms")
    },
    "footerLine": coalesce(footerLine, [])${richHeadingProjection}
  },
  _type == "structuredConversationSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "tagline": coalesce(tagline, ""),
    "checklist": coalesce(checklist, []),
    "closing": coalesce(closing, ""),
    "riveSrc": riveSrc{ src }
  },
  _type == "intelligentQualificationSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "chip": coalesce(chip, ""),
    "signals": coalesce(signals, [])[]{
      "label": coalesce(label, ""),
      "icon": icon${imageWithAltProjection}
    },
    "chevronIcon": chevronIcon${imageWithAltProjection},
    "routingIntro": coalesce(routingIntro, ""),
    "routingOptions": coalesce(routingOptions, [])[]{
      "text": coalesce(text, "")
    }
  },
  _type == "persistentFollowUpSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "rightColumn": coalesce(rightColumn, [])${richHeadingProjection},
    "chip": coalesce(chip, ""),
    "timeline": coalesce(timeline, [])[]{
      "text": coalesce(text, "")
    },
    "backgroundImage": backgroundImage${imageWithAltProjection}
  },
  _type == "noLeadsSection" => {
    "bannerText": coalesce(bannerText, "")
  },
  _type == "crmSynchronizationSection" => {
    "headline": coalesce(headline, [])${richHeadingProjection},
    "chip": coalesce(chip, ""),
    "steps": coalesce(steps, [])[]{
      "label": coalesce(label, ""),
      "icon": icon${imageWithAltProjection}
    },
    "closingLines": coalesce(closingLines, [])
  },
  _type == "useCasesHeroSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, ""),
    "body": coalesce(body, [])${richHeadingProjection}
  },
  _type == "leadEnvironmentsSection" => {
    "trustedLogos": trustedLogos${trustedLogosProjection},
    "bannerCtaLabel": coalesce(bannerCtaLabel, ""),
    "bannerCtaHref": coalesce(bannerCtaHref, "")
  },
  _type == "tryContactSection" => {
    "formName": coalesce(formName, ""),
    "formLoadErrorMessage": coalesce(formLoadErrorMessage, "")
  },
  _type == "contactHeaderSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "formLoadErrorMessage": coalesce(formLoadErrorMessage, "")
  },
  _type == "contactSalesFormSection" => {
    "formName": coalesce(formName, "")
  },
  _type == "pricingHeroSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "subcopyDesktop": coalesce(subcopyDesktop, ""),
    "subcopyMobile": coalesce(subcopyMobile, ""),
    "middleChip": coalesce(middleChip, ""),
    "bullets": coalesce(bullets, [])
  },
  _type == "pricingComparisonSection" => {
    "plans": coalesce(plans, [])[]{
      "name": coalesce(name, ""),
      "badge": coalesce(badge, ""),
      "description": coalesce(description, ""),
      "featuresLabel": coalesce(featuresLabel, ""),
      "features": coalesce(features, []),
      "ctaLabel": coalesce(ctaLabel, ""),
      "ctaHref": coalesce(ctaHref, "")
    }
  },
  _type == "pricingWhiteLabelSection" => {
    "headline": coalesce(headline, ""),
    "body": coalesce(body, ""),
    "bullets": coalesce(bullets, []),
    "outlineCtaLabel": coalesce(outlineCtaLabel, ""),
    "outlineCtaHref": coalesce(outlineCtaHref, ""),
    "accentBarText": coalesce(accentBarText, ""),
    "accentBarHref": coalesce(accentBarHref, "")
  },
  _type == "pricingAddonSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "paragraphs": coalesce(paragraphs, []),
    "ctaLabel": coalesce(ctaLabel, ""),
    "humanLabel": coalesce(humanLabel, ""),
    "aiLabel": coalesce(aiLabel, ""),
    "dynamicCaptions": coalesce(dynamicCaptions, [])[]{
      "mode": coalesce(mode, "human"),
      "text": coalesce(text, "")
    },
    "features": coalesce(features, [])[]{
      "title": coalesce(title, ""),
      "description": coalesce(description, ""),
      "iconKey": coalesce(iconKey, "toggleAiHuman")
    }
  },
  _type == "actionCreditSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "intro": coalesce(intro, ""),
    "creditRows": coalesce(creditRows, [])[]{
      "topLabel": coalesce(topLabel, ""),
      "label": coalesce(label, ""),
      "subLabel": coalesce(subLabel, ""),
      "iconKey": coalesce(iconKey, "sms")
    },
    "footerNote": coalesce(footerNote, "")
  },
  _type == "pricingOnboardingSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, ""),
    "paragraphs": coalesce(paragraphs, []),
    "ctaLabel": coalesce(ctaLabel, ""),
    "featureRows": coalesce(featureRows, [])[]{
      "left": left{
        "title": coalesce(title, ""),
        "description": coalesce(description, ""),
        "iconKey": coalesce(iconKey, "platformSetup")
      },
      "right": right{
        "title": coalesce(title, ""),
        "description": coalesce(description, ""),
        "iconKey": coalesce(iconKey, "platformSetup")
      }
    }
  },
  _type == "comparePlansSection" => {
    "headline": coalesce(headline, ""),
    "columnHeaders": coalesce(columnHeaders, []),
    "rows": coalesce(rows, [])[]{
      "label": coalesce(label, ""),
      "values": coalesce(values, [])
    }
  },
  _type == "faqSection" => {
    "headline": coalesce(headline, ""),
    "subtitle": coalesce(subtitle, ""),
    "defaultOpenIndex": defaultOpenIndex,
    "items": coalesce(items, [])[]{
      "question": coalesce(question, ""),
      "answer": coalesce(answer, "")
    }
  },
  _type == "pilotSection" => {
    "badge": coalesce(badge, ""),
    "headline": coalesce(headline, [])${richHeadingProjection},
    "primaryCta": primaryCta${linkButtonProjection},
    "secondaryCta": secondaryCta${linkButtonProjection},
    "supportLine": coalesce(supportLine, ""),
    "riveSrc": riveSrc{ src }
  }
}`;

export const pageBySlugQuery = `
  *[
    _type == "page" &&
    slug.current == $slug &&
    !(slug.current in $reservedSlugs)
  ] | order(_updatedAt desc)[0]{
    _id,
    "title": coalesce(title, null),
    "slug": slug.current,
    "seo": ${seoProjection},
    "sections": coalesce(sections, [])[]${genericPageSectionProjection}
  }
`;

export const pageSeoBySlugQuery = `
  *[
    _type == "page" &&
    slug.current == $slug &&
    !(slug.current in $reservedSlugs)
  ] | order(_updatedAt desc)[0]{
    "seo": ${seoProjection}
  }
`;

export const pageSlugsQuery = `
  *[
    _type == "page" &&
    defined(slug.current) &&
    !(slug.current in $reservedSlugs)
  ] | order(slug.current asc) {
    "slug": slug.current
  }
`;
