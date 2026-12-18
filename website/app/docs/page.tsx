import Link from 'next/link'
import NavBar from '../components/nav-bar'
import { openGraphFor } from '../lib/og'
import DocsRoot from './docs-client'
import '../docs/docs.css'

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="codeBlock">
      <code>{children}</code>
    </pre>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="docSection">
      <h2 className="sectionTitle">{title}</h2>
      {children}
    </section>
  )
}

const REPO = 'https://github.com/ProfessorBlackman/ghicons'

export const metadata = {
  title: 'Docs',
  alternates: { canonical: '/docs/' },
  openGraph: openGraphFor({ url: '/docs/' }),
  description:
    'How to install and use GHIcons, with React or with any other framework.',
}

export default function DocsPage() {
  return (
    <DocsRoot>
      <NavBar />

      <div className="docsContent">
        <aside className="docsSidebar">
          <nav className="sidebarNav">
            <p className="sidebarHeading">On this page</p>
            <a href="#packages" className="sidebarLink">Which package?</a>
            <a href="#installation" className="sidebarLink">Installation</a>
            <a href="#basic-usage" className="sidebarLink">React usage</a>
            <a href="#props" className="sidebarLink">Props</a>
            <a href="#typescript" className="sidebarLink">TypeScript</a>
            <a href="#without-react" className="sidebarLink">Without React</a>
            <a href="#registry" className="sidebarLink">The icon registry</a>
            <a href="#accessibility" className="sidebarLink">Accessibility</a>
            <a href="#upgrading" className="sidebarLink">Upgrading to 1.0</a>
            <a href="#raise-issue" className="sidebarLink">Raise an issue</a>
            <a href="#contributing" className="sidebarLink">Contributing</a>
            <div className="sidebarDivider" />
            <p className="sidebarHeading">Links</p>
            <a href="https://www.npmjs.com/package/@ghicons/react" target="_blank" rel="noopener noreferrer" className="sidebarLink sidebarExternal">
              @ghicons/react ↗
            </a>
            <a href="https://www.npmjs.com/package/ghicons" target="_blank" rel="noopener noreferrer" className="sidebarLink sidebarExternal">
              ghicons (core) ↗
            </a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="sidebarLink sidebarExternal">
              GitHub repo ↗
            </a>
            <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" className="sidebarLink sidebarExternal">
              Issues ↗
            </a>
          </nav>
        </aside>

        <main className="docsMain">
          <div className="docsHero">
            <h1 className="docsTitle">Documentation</h1>
            <p className="docsLead">
              GHIcons is a set of Ghanaian symbols (Adinkra, the cedi sign, national emblems) kept
              as optimised SVGs. The React components are generated from those SVGs, and the SVGs
              are published too, so you can use the icons with any framework or none.
            </p>
            <div className="heroLinks">
              <a href="https://www.npmjs.com/package/@ghicons/react" target="_blank" rel="noopener noreferrer" className="heroBtn heroBtnPrimary">
                @ghicons/react on npm
              </a>
              <a href="https://www.npmjs.com/package/ghicons" target="_blank" rel="noopener noreferrer" className="heroBtn">
                ghicons on npm
              </a>
              <a href={REPO} target="_blank" rel="noopener noreferrer" className="heroBtn">
                GitHub repo
              </a>
            </div>
          </div>

          <Section id="packages" title="Which package?">
            <div className="propsTable">
              <div className="propsRow propsRowWide propsHeader">
                <span>You are building with</span>
                <span>Install</span>
              </div>
              <div className="propsRow propsRowWide">
                <span>React</span>
                <code className="propName">@ghicons/react</code>
              </div>
              <div className="propsRow propsRowWide">
                <span>Vue, Svelte, Angular, Astro, Django, Laravel, WordPress, plain HTML…</span>
                <code className="propName">ghicons</code>
              </div>
              <div className="propsRow propsRowWide">
                <span>An icon picker, docs site, or your own generator</span>
                <code className="propName">ghicons</code>
              </div>
            </div>
            <p className="docsPara">
              <code>ghicons</code> holds the SVG files and a JSON registry describing them, and has
              no dependencies. <code>@ghicons/react</code> is generated from the same SVGs.
            </p>
          </Section>

          <Section id="installation" title="Installation">
            <CodeBlock>{`# React components
npm install @ghicons/react

# the SVGs and the registry, for anything else
npm install ghicons`}</CodeBlock>
            <p className="docsPara">
              <code>@ghicons/react</code> needs React 18 or 19 as a peer dependency and has no other
              dependencies. <code>ghicons</code> has none at all.
            </p>
          </Section>

          <Section id="basic-usage" title="React usage">
            <p className="docsPara">
              Import each icon by name. Only the icons you import end up in your bundle.
            </p>
            <CodeBlock>{`import { GyeNyame, Sankofa } from '@ghicons/react';

function MyComponent() {
  return (
    <div>
      <GyeNyame />
      <Sankofa size={40} color="#b30000" />
    </div>
  );
}`}</CodeBlock>
            <p className="docsPara">
              The <Link href="/icons" className="docsLink">icon browser</Link> has a snippet you
              can copy for every icon.
            </p>
          </Section>

          <Section id="props" title="Props">
            <p className="docsPara">Every icon takes the same optional props:</p>
            <div className="propsTable">
              <div className="propsRow propsHeader">
                <span>Prop</span>
                <span>Type</span>
                <span>Default</span>
                <span>Description</span>
              </div>
              <div className="propsRow">
                <code className="propName">size</code>
                <code className="propType">number | string</code>
                <code className="propDefault">24</code>
                <span>Width and height. A number, or a string of digits, is pixels; any other string is used as given (<code>&quot;2rem&quot;</code>, <code>&quot;100%&quot;</code>, <code>&quot;var(--icon-size)&quot;</code>).</span>
              </div>
              <div className="propsRow">
                <code className="propName">color</code>
                <code className="propType">string</code>
                <code className="propDefault">inherited</code>
                <span>Any CSS color. Omit it to inherit the text color of the parent element.</span>
              </div>
              <div className="propsRow">
                <code className="propName">title</code>
                <code className="propType">string</code>
                <code className="propDefault">none</code>
                <span>Accessible name, rendered as a <code>&lt;title&gt;</code> inside the svg. See <a href="#accessibility" className="docsLink">Accessibility</a>.</span>
              </div>
              <div className="propsRow">
                <code className="propName">className</code>
                <code className="propType">string</code>
                <code className="propDefault">none</code>
                <span>Additional CSS class names applied to the root <code>&lt;svg&gt;</code>.</span>
              </div>
              <div className="propsRow">
                <code className="propName">style</code>
                <code className="propType">CSSProperties</code>
                <code className="propDefault">none</code>
                <span>Inline styles applied to the root <code>&lt;svg&gt;</code>.</span>
              </div>
            </div>
            <p className="docsPara">
              Icons render a plain <code>&lt;svg&gt;</code>, so any other SVG attribute works too:{' '}
              <code>onClick</code>, <code>aria-*</code>, <code>data-*</code>, <code>role</code> and
              so on. Icons forward their <code>ref</code> to the{' '}
              <code>&lt;svg&gt;</code>, and work in both Client and Server Components.
            </p>

            <h3 className="subsectionTitle">Sizing</h3>
            <CodeBlock>{`<Adinkrahene size={32} />       {/* 32px */}
<Adinkrahene size="2.5rem" />    {/* 2.5rem */}`}</CodeBlock>

            <h3 className="subsectionTitle">Coloring</h3>
            <p className="docsPara">
              Icons use <code>currentColor</code>, so they pick up the surrounding text color. Pass{' '}
              <code>color</code> to set one yourself.
            </p>
            <CodeBlock>{`{/* Inherits text color from parent */}
<div style={{ color: 'blue' }}>
  <Akoben />
</div>

{/* Explicit color */}
<Akoben color="gold" />`}</CodeBlock>

            <h3 className="subsectionTitle">Classes and inline styles</h3>
            <CodeBlock>{`<Fihankra className="my-icon" style={{ marginTop: '8px' }} />`}</CodeBlock>
          </Section>

          <Section id="typescript" title="TypeScript">
            <p className="docsPara">
              Types are included. Use <code>IconProps</code> when you wrap an icon in your own
              component, and <code>IconComponent</code> when you accept an icon as a prop.
            </p>
            <CodeBlock>{`import { GyeNyame, type IconProps } from '@ghicons/react';

interface IconButtonProps extends IconProps {
  label: string;
}

const IconButton = ({ label, ...iconProps }: IconButtonProps) => (
  <button>
    <GyeNyame {...iconProps} />
    {label}
  </button>
);`}</CodeBlock>
          </Section>

          <Section id="without-react" title="Without React">
            <p className="docsPara">
              The <code>ghicons</code> package contains the SVG files, one per icon, at{' '}
              <code>svg/&lt;Name&gt;.svg</code>. You don&apos;t need a build step.
            </p>
            <CodeBlock>{`npm install ghicons`}</CodeBlock>
            <CodeBlock>{`<img src="node_modules/ghicons/svg/GyeNyame.svg" alt="Gye Nyame">`}</CodeBlock>
            <p className="docsPara">
              Or load them from a CDN without installing anything:
            </p>
            <CodeBlock>{`<img src="https://unpkg.com/ghicons@1/svg/GyeNyame.svg" alt="Gye Nyame">`}</CodeBlock>

            <div className="callout">
              <p className="calloutTitle">To control the color, inline the SVG</p>
              <p className="docsPara">
                Icons use <code>fill=&quot;currentColor&quot;</code>, which only works when the SVG
                is part of the page. Browsers don&apos;t let an <code>&lt;img&gt;</code> inherit your
                CSS colour, so it always draws in black. Paste the markup inline, or use a
                build-time inliner such as <code>vite-plugin-svg-icons</code>.
              </p>
            </div>

            <CodeBlock>{`<span class="icon">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="…" />
  </svg>
</span>

<style>
  .icon { color: #b8860b; }
  .icon svg { width: 2rem; height: 2rem; }
</style>`}</CodeBlock>

            <p className="docsPara">
              I&apos;m planning Vue, Svelte, Web Components and Flutter packages (see the{' '}
              <a href={`${REPO}/blob/master/docs/wiki/Roadmap.md`} target="_blank" rel="noopener noreferrer" className="docsLink">
                roadmap ↗
              </a>
              ). Until then, the <code>ghicons</code> package works with all of them.
            </p>
          </Section>

          <Section id="registry" title="The icon registry">
            <p className="docsPara">
              <code>ghicons</code> also includes <code>registry.json</code>, which lists every icon
              with its name, category, file and meaning. This website is built from it.
            </p>
            <CodeBlock>{`import { icons, categories, getIcon, iconsByCategory } from 'ghicons';

getIcon('gye-nyame');
// { name: 'GyeNyame', title: 'Gye Nyame', slug: 'gye-nyame',
//   category: 'adinkra', viewBox: '0 0 24 24', file: 'svg/GyeNyame.svg',
//   meaning: 'Except God…', keywords: […], references: […] }

iconsByCategory('national');   // [BlackStar, GhanaFlag]
categories;                    // ['adinkra', 'general', 'national']`}</CodeBlock>
            <p className="docsPara">
              It&apos;s plain JSON, so you can read it from any language:
            </p>
            <CodeBlock>{`import registry from 'ghicons/registry.json';`}</CodeBlock>
            <p className="docsPara">
              <code>name</code>, <code>title</code>, <code>slug</code>, <code>category</code>,{' '}
              <code>viewBox</code> and <code>file</code> are always present. <code>meaning</code>,{' '}
              <code>note</code>, <code>keywords</code>, <code>aliases</code> and{' '}
              <code>references</code> are optional. The registry is also published as a JSON Schema,{' '}
              <code>ghicons/registry.schema.json</code>. Every export is listed in the{' '}
              <a href={`${REPO}/blob/master/docs/API.md`} target="_blank" rel="noopener noreferrer" className="docsLink">API reference ↗</a>.
            </p>
          </Section>

          <Section id="accessibility" title="Accessibility">
            <p className="docsPara">
              By default an icon is treated as decoration and hidden from screen readers with{' '}
              <code>aria-hidden=&quot;true&quot;</code>. If the icon carries meaning, give it a{' '}
              <code>title</code> (or an <code>aria-label</code>) and it becomes{' '}
              <code>role=&quot;img&quot;</code> with that name.
            </p>
            <CodeBlock>{`{/* Meaningful: give it an accessible name */}
<GyeNyame title="Gye Nyame" />

{/* Decorative, the default: hidden from screen readers */}
<button>
  <GyeNyame />
  Learn more
</button>`}</CodeBlock>
            <p className="docsPara">
              For an inlined raw SVG, add <code>role=&quot;img&quot;</code> and an{' '}
              <code>aria-label</code>, or <code>aria-hidden=&quot;true&quot;</code>, yourself. No
              CSS file is required in either case.
            </p>
          </Section>

          <Section id="upgrading" title="Upgrading to 1.0">
            <p className="docsPara">
              <code>1.0.0</code> is the first stable release. From here on, icon names, props and
              registry fields only change in a major version. 1.0 itself didn&apos;t break anything,
              but if you&apos;re coming from an older <code>0.x</code>, these releases need changes
              in your code:
            </p>
            <ul className="docsList">
              <li><strong>0.1.0:</strong> <code>ghicons</code> became the framework-agnostic core and the React components moved to <code>@ghicons/react</code>.</li>
              <li><strong>0.3.0:</strong> SVG files are flat (<code>ghicons/svg/GyeNyame.svg</code>), <code>SankofaHeart</code> is now <code>Sankofa2</code>, icons are decorative by default, and <code>references</code> in the registry are objects rather than strings.</li>
              <li><strong>0.4.0:</strong> fourteen Adinkra icons were renamed to the spelling their sources use, such as <code>AnanseNtontan</code> → <code>AnanseNtentan</code>.</li>
            </ul>
            <p className="docsPara">
              Each one has a guide with the full details in the{' '}
              <a href={`${REPO}/blob/master/docs/MIGRATION.md`} target="_blank" rel="noopener noreferrer" className="docsLink">
                migration guides ↗
              </a>
              .
            </p>
          </Section>

          <Section id="raise-issue" title="Raise an issue">
            <p className="docsPara">
              If you find a bug, an icon that renders badly, or a symbol that&apos;s missing,
              please open an issue. I read all of them.
            </p>
            <div className="callout">
              <p className="calloutTitle">Before opening an issue</p>
              <ul className="calloutList">
                <li>Check the <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" className="docsLink">existing issues</a> first, in case someone has already reported it.</li>
                <li>Include the package and version (<code>npm list @ghicons/react</code> or <code>npm list ghicons</code>), your framework version, and a minimal reproduction.</li>
                <li>For an icon request, include the symbol&apos;s name, what it means, and a reference image.</li>
              </ul>
            </div>
            <a
              href={`${REPO}/issues/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="heroBtn heroBtnPrimary"
              style={{ display: 'inline-flex', marginTop: '8px' }}
            >
              Open an issue on GitHub ↗
            </a>
          </Section>

          <Section id="contributing" title="Contributing">
            <p className="docsPara">
              The most useful contribution is a new icon, and all it takes is an SVG. The React
              components are generated from it, so you don&apos;t write any framework code.
            </p>

            <h3 className="subsectionTitle">Ways to help</h3>
            <ul className="docsList">
              <li>Draw a missing symbol: add an SVG under <code>svg/&lt;category&gt;/</code> and open a pull request.</li>
              <li>Only have a PNG or JPEG? Attach it to an issue and someone will convert it for you.</li>
              <li>Request a symbol with its name, its meaning and a reference image.</li>
              <li>Correct a meaning or a drawing that&apos;s wrong, with a source.</li>
              <li>Review open pull requests against the icon specification.</li>
              <li>Build a Vue, Svelte, Web Components or Flutter package. Nobody has claimed those yet.</li>
            </ul>

            <h3 className="subsectionTitle">SVG requirements</h3>
            <p className="docsPara">
              A validator checks these on every pull request, for the whole collection.
            </p>
            <div className="propsTable">
              <div className="propsRow propsHeader">
                <span>Requirement</span>
                <span>Detail</span>
              </div>
              <div className="propsRow propsRow2col">
                <code className="propName">viewBox</code>
                <span>Must be exactly <code>0 0 24 24</code></span>
              </div>
              <div className="propsRow propsRow2col">
                <code className="propName">Color</code>
                <span>Use <code>fill=&quot;currentColor&quot;</code> or <code>none</code>. No hardcoded colors, not even white</span>
              </div>
              <div className="propsRow propsRow2col">
                <code className="propName">Naming</code>
                <span>UpperCamelCase, like <code>GyeNyame.svg</code>. A second form of a symbol gets a number, starting at 2 (<code>Sankofa2</code>). No <code>Icon</code> suffix</span>
              </div>
              <div className="propsRow propsRow2col">
                <code className="propName">Paths</code>
                <span>Vector paths only: no embedded images, base64 data or editor leftovers</span>
              </div>
              <div className="propsRow propsRow2col">
                <code className="propName">Safety</code>
                <span>No <code>&lt;script&gt;</code>, no <code>@import</code>, no remote references</span>
              </div>
            </div>

            <CodeBlock>{`<!-- A valid icon -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
  <path d="M18.24 3.38L16.16 1.3L12 5.46..." />
</svg>`}</CodeBlock>

            <p className="docsPara">
              The full rules are in the{' '}
              <a href={`${REPO}/blob/master/docs/ICON-SPEC.md`} target="_blank" rel="noopener noreferrer" className="docsLink">
                icon specification ↗
              </a>
              , and the steps for a pull request are in{' '}
              <a href={`${REPO}/blob/master/docs/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="docsLink">
                CONTRIBUTING.md ↗
              </a>
              .
            </p>
          </Section>
        </main>
      </div>
      <footer className="siteFooter">
        <a href="https://methuselah.site" target="_blank" rel="noopener noreferrer">
          Built by The Laughing Chicken
        </a>
      </footer>
    </DocsRoot>
  )
}
