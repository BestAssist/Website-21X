import {ArchiveIcon, CogIcon, EarthGlobeIcon} from '@sanity/icons'
import type {StructureBuilder} from 'sanity/structure'
import {HOME_PAGE_21X_ID} from './documents/homePage'
import {PRODUCT_PAGE_21X_ID} from './documents/productPage'
import {SITE_FOOTER_21X_ID, SITE_HEADER_21X_ID, SITE_SETTINGS_ID} from './documents/site'
import {CHANGED, OLDER_SINGLETONS, OLDER_TITLES, RETIRED, REUSED} from './older'

/** One fixed document each: no create, duplicate or delete in the Studio. */
export const SINGLETONS_21X: Record<string, string> = {
  siteSettings: SITE_SETTINGS_ID,
  siteHeader21x: SITE_HEADER_21X_ID,
  siteFooter21x: SITE_FOOTER_21X_ID,
  homePage21x: HOME_PAGE_21X_ID,
  productPage21x: PRODUCT_PAGE_21X_ID,
}

const single = (S: StructureBuilder, type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(SINGLETONS_21X[type]).title(title))

/** An older type: its one fixed document for page singletons, otherwise the list of its documents. */
const olderItem = (S: StructureBuilder, type: string) =>
  OLDER_SINGLETONS.has(type)
    ? S.listItem()
        .title(OLDER_TITLES[type])
        .id(type)
        .schemaType(type)
        .child(S.document().schemaType(type).documentId(type).title(OLDER_TITLES[type]))
    : S.documentTypeListItem(type).title(OLDER_TITLES[type])

/**
 * How editors find things in the Studio, in the order of the site:
 *   Site (settings, header, footer) · Homepage, Product, Industry pages · the pages that already read Sanity
 *   (Pricing, About, Contact Sales, Try the AI) and News · Older content, kept but no longer on the site.
 * The older types follow older.ts: reused and changed ones stay in the main list, retired ones move under one folder
 * so nobody edits them thinking they change the new pages.
 */
export const structure21x = (S: StructureBuilder) =>
  S.list()
    .title('21X website')
    .items([
      S.listItem()
        .title('Site')
        .id('site21x')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Site')
            .items([
              single(S, 'siteSettings', 'Site settings'),
              single(S, 'siteHeader21x', 'Header'),
              single(S, 'siteFooter21x', 'Footer'),
            ]),
        ),
      S.divider(),
      single(S, 'homePage21x', 'Homepage'),
      single(S, 'productPage21x', 'Product'),
      S.listItem()
        .title('Industry pages')
        .id('industryPage')
        .icon(EarthGlobeIcon)
        .child(
          S.documentTypeList('industryPage')
            .title('Industry pages')
            .defaultOrdering([{field: 'order', direction: 'asc'}]),
        ),
      S.divider(),
      ...Object.keys(CHANGED).map((type) => olderItem(S, type)),
      ...Object.keys(REUSED)
        .filter((type) => type !== 'seo')
        .map((type) => olderItem(S, type)),
      S.divider(),
      S.listItem()
        .title('Older content (not on the site)')
        .id('older')
        .icon(ArchiveIcon)
        .child(
          S.list()
            .title('Older content, kept for the record')
            .items(Object.keys(RETIRED).map((type) => olderItem(S, type))),
        ),
    ])
