/**
 * The 21X content model for Sanity: the document types for the new pages and the building blocks they share.
 *
 * These files belong to the Studio (website-sanity, project kptmy5fb), not to the website build: they import
 * `sanity`, which only the Studio installs, so tsconfig and eslint skip this folder. They go into the Studio as
 * schemaTypes/21x and are added next to the existing types:
 *
 *   schemaTypes: [...schemaTypes, ...schemaTypes21x]
 *   structure: structure21x
 *
 * older.ts says which older Structurely types are reused, which change and which are retired; the menu follows it.
 *
 * The Studio also needs @sanity/icons in its dependencies (it comes with sanity; listed so the import is explicit).
 *
 * New documents
 * - Site settings: live call pill, main links, award line, switches, default SEO and share image.
 * - Header and Footer of the new design (the old siteHeader and siteFooter stay for the legal pages until they move).
 * - Homepage: hero, logos, industries, story cards, results, Meet 21X, Two ways to build, security, closing.
 * - Industry page: one document per industry; the menu, footer, homepage cards and sitemap follow them.
 * - Product: hero, CRM logos, the four steps, guardrails and closing.
 *
 * Pricing, About, Contact Sales, Try the AI and News keep their current documents; their fields are brought in line
 * with the reskinned pages later in the plan. Every page keeps today's copy from code as the fallback until its
 * Sanity version is filled in and checked, so the live site never shows an empty section.
 *
 * Files (videos, posters, artwork) stay on the site under /public with their paths editable here; logos and the
 * share image can also be uploaded.
 */

import {homePage21x} from './documents/homePage'
import {industryPage} from './documents/industryPage'
import {productPage21x} from './documents/productPage'
import {siteFooter21x, siteHeader21x, siteSettings} from './documents/site'
import {customerStory, ctaLink, metricItem, securityBadge, storyCard} from './objects/content'
import {channelExchange, conversationCard, storyMoment, useCaseTab} from './objects/conversation'
import {heroVideo, logoItem, videoWithPoster} from './objects/media'
import {navGroup, navItem} from './objects/navigation'

export const schemaTypes21x = [
  // Documents
  siteSettings,
  siteHeader21x,
  siteFooter21x,
  homePage21x,
  industryPage,
  productPage21x,

  // Building blocks
  ctaLink,
  heroVideo,
  videoWithPoster,
  logoItem,
  channelExchange,
  storyMoment,
  useCaseTab,
  conversationCard,
  metricItem,
  securityBadge,
  customerStory,
  storyCard,
  navItem,
  navGroup,
]

export {SINGLETONS_21X, structure21x} from './structure'
