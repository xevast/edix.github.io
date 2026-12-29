import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileCheck2, LockKeyhole, PencilRuler } from "lucide-react";
import { FeatureCatalog } from "@/components/feature-catalog";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const requirementsPdf = `${basePath}/docs/requirements/PDF_Editor_App_Complete_Features_List.pdf`;

const capabilities = [
  {
    icon: FileCheck2,
    title: "Read locally",
    description:
      "Open a PDF in your browser. The document is not uploaded to an EDIX server.",
  },
  {
    icon: PencilRuler,
    title: "Mark up pages",
    description:
      "Draw freehand annotations and export a new copy with your marks included.",
  },
  {
    icon: LockKeyhole,
    title: "Keep control",
    description:
      "Your original file stays unchanged; clear it from the workspace whenever you want.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="EDIX home">
          <Image
            src={`${basePath}/assets/edix.jpeg`}
            alt=""
            width={44}
            height={44}
            className="brand-logo"
            priority
          />
          <span>
            <strong>EDIX</strong>
            <small>BY XEVAST</small>
          </span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#feature-catalog">Features</a>
          <a href="#roadmap">Roadmap</a>
          <Link className="button button-outline" href="/editor">
            Open editor <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> PDF WORKSPACE · IN BROWSER</p>
          <h1>Your documents.<br /><span>Your way.</span></h1>
          <p className="hero-description">
            A focused place to read and mark up PDFs. Start with the local editor;
            the larger EDIX platform is being built in verified stages.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/editor">
              Open a PDF <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="button button-muted" href="#features">Explore the workspace</a>
          </div>
          <p className="hero-note">No account required · Local browser processing · 25 MiB limit</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Image src={`${basePath}/assets/edix.jpeg`} alt="" width={340} height={340} priority />
          <div className="hero-art-caption">Create · Edit · Convert</div>
        </div>
      </section>

      <section className="section features" id="features">
        <div className="section-heading">
          <p className="eyebrow">AVAILABLE IN THIS BUILD</p>
          <h2>Start with the essentials.</h2>
        </div>
        <div className="feature-grid">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <article className="feature-card" key={title}>
              <span className="feature-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <FeatureCatalog />

      <section className="roadmap section" id="roadmap">
        <div>
          <p className="eyebrow">THE FULL REQUIREMENTS</p>
          <h2>41 sections.<br />866 requirements.</h2>
          <p>
            The source specification is preserved in the repository. Features
            stay on the roadmap until their real behavior is implemented and tested.
          </p>
        </div>
        <a
          className="button button-outline"
          href={requirementsPdf}
          target="_blank"
          rel="noreferrer"
        >
          View source requirements <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>

      <footer className="site-footer">
        <span>EDIX by XEVAST</span>
        <span>PDF files in the editor are processed in your browser.</span>
      </footer>
    </main>
  );
}
