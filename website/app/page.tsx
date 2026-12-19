import Link from 'next/link'
import {
  Adinkrahene,
  Akofena,
  Akoma,
  AnanseNtentan,
  Aya,
  Denkyem,
  Duafe,
  Dwennimmen,
  Eban,
  Fihankra,
  GyeNyame,
  MateMasie,
  Mmusuyidee,
  Nkyinkyim,
  Nyansapo,
  Sankofa,
} from '@ghicons/react'
import { icons } from 'ghicons'
import NavBar from './components/nav-bar'
import HomeRoot from './home-client'
import './home.css'

/**
 * Adinkra cloth is a grid of stamped symbols divided by comb-drawn lines
 * (nkyemu). The hero borrows that directly: real icons from the library,
 * stamped into a panel. It is the most characteristic image in this subject's
 * world, and it doubles as a live demo.
 */
const CLOTH = [
  GyeNyame, Sankofa, Adinkrahene, Dwennimmen,
  Akoma, Nkyinkyim, Aya, Duafe,
  Fihankra, Nyansapo, Akofena, Eban,
  MateMasie, Mmusuyidee, Denkyem, AnanseNtentan,
]

export const metadata = {
  // Absolute, so the layout's title suffix isn't appended twice.
  title: { absolute: 'GHIcons: Ghanaian symbols for software' },
  alternates: { canonical: '/' },
  description:
    'Adinkra, the cedi, the flag and other Ghanaian symbols as consistent SVG icons, React components and a JSON registry. Free and MIT licensed.',
}

export default function Home() {
  return (
    <HomeRoot>
      <NavBar />

      <header className="hero">
        <div className="heroText">
          <h1 className="heroTitle">Ghanaian symbols for software.</h1>
          <p className="heroLead">
            {icons.length} Ghanaian symbols so far, mostly Adinkra plus the cedi sign and national
            emblems. They&apos;re all drawn to the same grid, so they look right side by side. Use them as plain SVG, as React components, or
            through a JSON registry.
          </p>
          <div className="heroActions">
            <Link href="/icons" className="btn btnPrimary">
              Browse the icons
            </Link>
            <Link href="/docs" className="btn">
              Read the docs
            </Link>
          </div>
          <p className="heroNote">
            Free and open source (MIT). The core package has no dependencies.
          </p>
        </div>

        <div className="cloth" aria-hidden="true">
          <div className="clothGrid">
            {CLOTH.map((Symbol, i) => (
              <div className="clothCell" key={i} style={{ '--i': i } as React.CSSProperties}>
                <Symbol size="100%" />
              </div>
            ))}
          </div>
          <p className="clothCaption">
            Adinkra cloth is printed as a grid of carved stamps, divided by comb-drawn lines.
          </p>
        </div>
      </header>

      <main className="homeMain">
        <section className="band" id="why">
          <h2 className="bandTitle">Why I made this</h2>
          <div className="prose">
            <p>
              I kept needing Ghanaian symbols in my projects and kept finding them in bad shape. A
              search for Gye Nyame turns up PNGs, hand-traced SVGs with odd sizes and line weights,
              and screenshots. Getting two of them to match on the same page took more work than
              the page itself.
            </p>
            <p>
              GHIcons is my fix for that. Every icon is drawn on the same 24×24 canvas, uses the
              same colour model, follows the same naming rules and takes the same props, so you
              can drop any two next to each other and they&apos;ll fit.
            </p>
            <p>
              Many of these symbols mean something, so every icon also records its meaning and
              where that meaning comes from.{' '}
              <Link href="/about" className="inlineLink">
                More about the symbols and the research
              </Link>
            </p>
          </div>
        </section>

        <section className="band" id="scope">
          <h2 className="bandTitle">What counts as a Ghanaian symbol</h2>
          <div className="prose">
            <p>
              More than Adinkra. Adinkra is where I started and it&apos;s still most of the set,
              but I&apos;d like the collection to cover any symbol that&apos;s part of Ghanaian
              life.
            </p>
          </div>
          <ul className="scopeList">
            <li>
              <strong>Cultural symbols</strong>
              <span>Adinkra and the symbol systems of Ghana&apos;s peoples. Available now.</span>
            </li>
            <li>
              <strong>Currency</strong>
              <span>The cedi sign. Available now.</span>
            </li>
            <li>
              <strong>National and state emblems</strong>
              <span>The flag and the Black Star are in. The coat of arms needs colour support first.</span>
            </li>
            <li>
              <strong>Organisations and movements</strong>
              <span>Planned.</span>
            </li>
            <li>
              <strong>Ghanaian brands</strong>
              <span>
                Maybe, much later. Trademarks belong to their owners, so I&apos;d only add a brand
                with permission.
              </span>
            </li>
          </ul>
        </section>

        <section className="band bandSteps" id="how">
          <h2 className="bandTitle">How it works</h2>
          <p className="bandLead">
            Each icon exists once, as an SVG. The packages are generated from those files, so
            contributors only ever draw an icon.
          </p>
          <ol className="steps">
            <li className="step">
              <h3 className="stepTitle">One SVG per icon</h3>
              <p>
                Each symbol is a single file on a 24×24 canvas, filled with{' '}
                <code>currentColor</code>.
              </p>
            </li>
            <li className="step">
              <h3 className="stepTitle">Checked on every pull request</h3>
              <p>
                A validator checks the canvas, colours, file name and safety rules for the whole
                collection, so mistakes get caught before they ship.
              </p>
            </li>
            <li className="step">
              <h3 className="stepTitle">Packages generated from the SVGs</h3>
              <p>
                The published SVGs, the registry and the React components all come from those
                files. A Vue package would be another generator, with nothing to redraw.
              </p>
            </li>
          </ol>
        </section>

        <section className="band" id="install">
          <h2 className="bandTitle">Two packages</h2>
          <div className="packages">
            <div className="package">
              <h3 className="packageName">@ghicons/react</h3>
              <p className="packageWhat">
                React components with TypeScript types. Unused icons are tree-shaken away.
              </p>
              <pre className="snippet">
                <code>npm install @ghicons/react</code>
              </pre>
              <pre className="snippet snippetCode">
                <code>{`import { GyeNyame } from '@ghicons/react';

<GyeNyame size={32} color="gold" />`}</code>
              </pre>
            </div>

            <div className="package">
              <h3 className="packageName">ghicons</h3>
              <p className="packageWhat">
                The SVG files and the registry, for any framework or none.
              </p>
              <pre className="snippet">
                <code>npm install ghicons</code>
              </pre>
              <pre className="snippet snippetCode">
                <code>{`import { getIcon } from 'ghicons';

<img src="node_modules/ghicons/svg/GyeNyame.svg">`}</code>
              </pre>
            </div>
          </div>
          <p className="bandFoot">
            I&apos;m planning Vue, Svelte, Web Components and Flutter packages.{' '}
            <Link href="/about#roadmap" className="inlineLink">
              See the roadmap
            </Link>
          </p>
        </section>

        <section className="band bandClose">
          <h2 className="bandTitle">Add a symbol</h2>
          <div className="prose">
            <p>
              If a Ghanaian symbol is missing, I&apos;d love a contribution. Drawing one only
              takes an SVG; you don&apos;t write any React. You can also request a symbol, or
              correct a meaning you know to be wrong.
            </p>
          </div>
          <div className="heroActions">
            <Link href="/about#contributing" className="btn btnPrimary">
              How to contribute
            </Link>
            <a
              className="btn"
              href="https://github.com/ProfessorBlackman/ghicons"
              target="_blank"
              rel="noopener noreferrer"
            >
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
