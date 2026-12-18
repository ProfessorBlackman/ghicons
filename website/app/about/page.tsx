import Link from 'next/link'
import { Adinkrahene, GhanaCedi, GhanaFlag } from '@ghicons/react'
import { icons } from 'ghicons'
import NavBar from '../components/nav-bar'
import { openGraphFor } from '../lib/og'
import HomeRoot from '../home-client'
import '../home.css'
import './about.css'

const REPO = 'https://github.com/ProfessorBlackman/ghicons'

const countIn = (category: string) => icons.filter((i) => i.category === category).length

export const metadata = {
  title: 'About',
  alternates: { canonical: '/about/' },
  openGraph: openGraphFor({ url: '/about/' }),
  description:
    'Why I started GHIcons, what goes into the collection, how the meanings are sourced, and how you can help.',
}

export default function AboutPage() {
  return (
    <HomeRoot>
      <NavBar />

      <header className="aboutHead">
        <h1 className="heroTitle aboutTitle">About GHIcons</h1>
        <p className="heroLead">
          I&apos;m Methuselah, a developer in Ghana. I started GHIcons after one too many evenings
          spent hunting for a usable Gye Nyame SVG. This page explains what the collection covers,
          where the meanings come from, and how you can help.
        </p>
      </header>

      <main className="homeMain">
        <section className="band" id="scope">
          <h2 className="bandTitle">What goes in the collection</h2>
          <div className="prose">
            <p>
              Any symbol that&apos;s Ghanaian or part of everyday Ghanaian life. Adinkra is where I
              started, and it&apos;s still most of the set. I also want the cedi, the flag and other
              state emblems, and eventually the marks of Ghanaian organisations and movements.
            </p>
            <p>
              Brands would be useful too, but they belong to their owners. I won&apos;t add any
              without permission and a clear way for an owner to ask for removal.
            </p>
            <p>
              My test for a new symbol is simple: would someone building software for a Ghanaian
              audience reasonably want it?
            </p>
          </div>
        </section>

        <section className="band" id="adinkra">
          <h2 className="bandTitle">What Adinkra symbols are</h2>
          <div className="prose">
            <p>
              Adinkra are Akan symbols, most closely associated with the Asante. Each one stands for
              an idea or a proverb. Gye Nyame is about the supremacy of God, Sankofa about going
              back for what you&apos;ve forgotten, and Dwennimmen (ram&apos;s horns) about humility
              alongside strength.
            </p>
            <p>
              They&apos;re traditionally stamped onto cloth with carved calabash stamps, in a grid
              ruled with a comb. The home page borrows that grid. It&apos;s also why they work so
              well as icons: they were made to be repeated and recognised at a glance.
            </p>
          </div>
        </section>

        <section className="band" id="categories">
          <h2 className="bandTitle">What&apos;s in it today</h2>
          <div className="categoryList">
            <article className="categoryItem">
              <Adinkrahene className="categoryMark" aria-hidden="true" />
              <div>
                <h3 className="categoryName">
                  Adinkra <span className="categoryCount">{countIn('adinkra')}</span>
                </h3>
                <p>Traditional Akan symbols, each with its meaning and the sources for it.</p>
              </div>
            </article>

            <article className="categoryItem">
              <GhanaFlag className="categoryMark" aria-hidden="true" />
              <div>
                <h3 className="categoryName">
                  National <span className="categoryCount">{countIn('national')}</span>
                </h3>
                <p>
                  The flag and the Black Star. Every icon is a single colour for now, so the flag
                  is drawn as a silhouette. Proper colour support is on the roadmap.
                </p>
              </div>
            </article>

            <article className="categoryItem">
              <GhanaCedi className="categoryMark" aria-hidden="true" />
              <div>
                <h3 className="categoryName">
                  General <span className="categoryCount">{countIn('general')}</span>
                </h3>
                <p>
                  Everything else, starting with the cedi sign. I expect this category to grow the
                  most.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="band" id="accuracy">
          <h2 className="bandTitle">How I handle meanings</h2>
          <div className="prose">
            <p>
              A meaning in GHIcons ends up in every app that installs the package, so I try to be
              careful with them. Each one cites where it came from. About half rest on W. Bruce
              Willis&apos;s <em>The Adinkra Dictionary</em> or G. F. Kojo Arthur&apos;s{' '}
              <em>Cloth as Metaphor</em>, and most also cite adinkrasymbols.org. Where sources
              disagree, the icon&apos;s note says so.
            </p>
            <p className="statLine">
              All {icons.length} icons have a sourced meaning.
            </p>
            <p>
              Those meanings haven&apos;t yet been checked by people who know the symbols
              first-hand, and a few rest on a single website. If you know better, I&apos;d really
              like to hear from you.{' '}
              <a
                className="inlineLink"
                href={`${REPO}/wiki/Cultural-Guidelines`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the cultural guidelines
              </a>
            </p>
          </div>
        </section>

        <section className="band" id="contributing">
          <h2 className="bandTitle">How you can help</h2>
          <p className="bandLead">You don&apos;t need to write code for most of these.</p>

          <div className="ways">
            <article className="way">
              <h3 className="wayTitle">Draw a symbol</h3>
              <p>
                If a Ghanaian symbol is missing, you can add it. All you need is one SVG on a 24×24
                canvas that uses <code>currentColor</code>. The React components and everything else
                are generated from it.
              </p>
              <a
                className="inlineLink"
                href={`${REPO}/blob/dev/docs/ICON-SPEC.md`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the icon specification
              </a>
            </article>

            <article className="way">
              <h3 className="wayTitle">Request a symbol</h3>
              <p>
                Can&apos;t draw it yourself? Open a request with the name, what it means and a
                reference image, and I or another contributor will pick it up.
              </p>
              <a
                className="inlineLink"
                href={`${REPO}/issues/new?template=icon_request.md`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request a symbol
              </a>
            </article>

            <article className="way">
              <h3 className="wayTitle">Correct a meaning or a drawing</h3>
              <p>
                If an icon is named, drawn or explained wrongly, open an issue with a source. A good
                correction is worth as much to me as a new icon.
              </p>
              <a className="inlineLink" href={`${REPO}/issues/new`} target="_blank" rel="noopener noreferrer">
                Open an issue
              </a>
            </article>

            <article className="way">
              <h3 className="wayTitle">Build an integration</h3>
              <p>
                I&apos;d like Vue, Svelte, Web Components and Flutter packages, and nobody has
                claimed them yet. Each one is a generator over the existing SVGs, so nobody has to
                redraw anything.
              </p>
              <a
                className="inlineLink"
                href={`${REPO}/blob/dev/docs/ARCHITECTURE.md`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the architecture notes
              </a>
            </article>
          </div>
        </section>

        <section className="band bandClose" id="roadmap">
          <h2 className="bandTitle">What&apos;s next</h2>
          <div className="prose">
            <p>
              Version 1.0 is out, so icon names, props and the registry format are stable. They
              won&apos;t change without a major version. Here&apos;s what I&apos;m working towards:
            </p>
          </div>
          <ul className="roadmap">
            <li>
              <span className="roadmapWhen">Next</span>
              Colour support, for symbols like the coat of arms that aren&apos;t one colour in real
              life
            </li>
            <li>
              <span className="roadmapWhen">Next</span>
              More symbols: Adinkra I haven&apos;t covered yet, state emblems, the Golden Stool and
              Kente motifs
            </li>
            <li>
              <span className="roadmapWhen">Later</span>
              Downloadable packs per category, and a CDN run by the project
            </li>
            <li>
              <span className="roadmapWhen">Later</span>
              Vue, Svelte, Web Components and Flutter packages
            </li>
          </ul>
          <p className="bandFoot">
            The full list is on the{' '}
            <a className="inlineLink" href={`${REPO}/wiki/Roadmap`} target="_blank" rel="noopener noreferrer">
              roadmap
            </a>
            .
          </p>
          <div className="heroActions">
            <Link href="/icons" className="btn btnPrimary">
              Browse the icons
            </Link>
            <a className="btn" href={REPO} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <a href="https://methuselah.site" target="_blank" rel="noopener noreferrer">
          Built by The Laughing Chicken
        </a>
      </footer>
    </HomeRoot>
  )
}
