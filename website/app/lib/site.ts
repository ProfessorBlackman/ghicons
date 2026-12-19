/**
 * The canonical origin, needed in absolute form by the sitemap, robots.txt and
 * the Open Graph tags — relative URLs are not valid in any of them.
 *
 * It is a constant rather than an environment variable because the site is a
 * static export with exactly one home: `public/CNAME` pins the domain, and a
 * build that guessed a different origin would silently emit the wrong canonical
 * URLs.
 */
export const SITE_URL = 'https://ghicons.methuselah.site'

export const SITE_NAME = 'GHIcons'

export const SITE_TAGLINE = 'GHIcons: Ghanaian symbols for software'

export const SITE_DESCRIPTION =
  'Adinkra, the cedi, the flag and other Ghanaian symbols as consistent SVG icons, React components and a JSON registry. Free and MIT licensed.'

export const REPO_URL = 'https://github.com/ProfessorBlackman/ghicons'
