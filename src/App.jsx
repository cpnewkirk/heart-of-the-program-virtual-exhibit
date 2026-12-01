import { useState } from "react";
import chapterData from "./chapters.json";
import engineeringBroaderImpacts from "./assets/engineering-broader-impacts.png";
import minorityEngineering from "./assets/minority-engineering-program.png";
import multiculturalEngineering from "./assets/multicultural-engineering-program.jpg";
import diversityInclusion from "./assets/diversity-inclusion-office.jpg";
import heartOfProgramHorizontalLogo from "./assets/heart-of-the-program-horizontal-logo.png";
import livingArchiveLabsLogo from "./assets/living-archive-labs-logo.jpg";

const BASE_URL = import.meta.env.BASE_URL;
const ARTIFACT_ARCHIVE_URL = "https://drive.google.com/drive/folders/1eJKaJn6LhmDDtKEmRfM23CXBATjiM865?usp=sharing";
const GET_INVOLVED_PDF = `${BASE_URL}how-to-get-involved.pdf`;
const DONATE_URL = ""; // Add the approved giving URL when it is ready.

const LINKS = {
  linktree: "https://linktr.ee/heartoftheprogram",
  instagram: "https://www.instagram.com/the_heart_of_the_program",
  discord: "https://discord.com/invite/2CeMxPURh7",
  linkedin: "https://www.linkedin.com/groups/2313295/",
  facebook: "https://www.facebook.com/groups/135881932778/",
  volunteer: "https://us20.list-manage.com/survey?u=064e3d1353cbaa6e926284512&id=f4cebdc08d&attribution=false"
};

const resources = {
  cook: `${BASE_URL}resources/elizabeth-cook-2009.pdf`,
  sooner: `${BASE_URL}resources/sooner-magazine-2015.pdf`,
  booklet: `${BASE_URL}resources/gcoe-recruitment-2017.pdf`,
  daily: `${BASE_URL}resources/ou-daily-2023.pdf`,
  impacts: `${BASE_URL}resources/engineering-broader-impacts.pdf`
};

const chapterImages = { minorityEngineering, multiculturalEngineering, diversityInclusion, engineeringBroaderImpacts };
const chapters = chapterData.map((chapter) => ({
  ...chapter,
  image: chapterImages[chapter.image],
  sources: chapter.sources.map((source) => ({
    ...source,
    href: source.external ? source.href : `${BASE_URL}${source.href}`
  }))
}));

const milestones = [
  { date: "AUGUST 2026", title: "The community came together", text: "About 15 alumni and 55 students came together for interviews, presentations, an engineering challenge, and the Pillar of Hope. More than 100 responses were shared to 30 prompts." },
  { date: "ARCHIVE SO FAR", title: "1,100+ photographs and artifacts", text: "Historical materials gathered to help document the people, places, and experiences behind the program." },
  { date: "LOOKING AHEAD · 2030", title: "A documentary and living archive", text: "The planned feature documentary and expanded digital archive will mark the program's 50th anniversary." }
];

const giving = {
  alumni: {
    label: "Alumni giving",
    tiers: [
      ["$50", "History Advocate", "Campaign graphic and group supporter acknowledgment."],
      ["$100", "Opportunity Builder", "All previous recognition, plus name in the documentary end credits."],
      ["$250", "Trailblazer", "All previous recognition, plus an individual supporter spotlight."],
      ["$500", "Program Champion", "All previous recognition, plus an invitation to an early screening. "]
    ]
  },
  organizations: {
    label: "Organizational sponsorships",
    tiers: [
      ["$500", "Heritage Partner", "Organization name in a group thank-you and documentary end credits."],
      ["$1,000", "Opportunity Partner", "All previous recognition, plus a sponsor spotlight and logo in selected project communications."],
      ["$2,500", "Tradition Partner", "All previous recognition, plus prominent logo placement and an early screening invitation."],
      ["$5,000", "Presenting Partner", "All previous recognition, plus a dedicated sponsor feature and premiere recognition."]
    ]
  }
};

function ExternalLink({ href, className = "", children, ...props }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>;
}

function SocialIcon({ type }) {
  const paths = {
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r=".8" fill="currentColor" stroke="none" /></>,
    facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4C17.3 1.2 16.3 1 15 1c-3.2 0-5 1.9-5 5.3V9H7v4h3v8z" />,
    linkedin: <><path d="M5 8.5V20M5 4.5v.1M10 20v-6.5c0-2 1.2-3.3 3-3.3s3 1.3 3 3.3V20M10 10.5V20M3 8.5h4M8 20h4M15 20h4" /><circle cx="5" cy="4.5" r="1" /></>,
    discord: <path d="M7 7c3-1.5 7-1.5 10 0l2 10c-2 1.5-4 2-7 2s-5-.5-7-2L7 7zm2.5 5.5h.1m4.8 0h.1M9 15c1.8 1.2 4.2 1.2 6 0" />,
    link: <><path d="M10 13a5 5 0 0 0 7.1 0l2-2A5 5 0 0 0 12 4l-1.2 1.2" /><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20l1.2-1.2" /></>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" /></>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{paths[type]}</svg>;
}

function Header({ givePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const home = givePage ? "./" : "";
  const links = [
    ["About", `${home}#about`],
    ["The Story", `${home}#history`],
    ["Collection", `${home}#archive`],
    ["Volunteer", `${home}#volunteer`],
    ["Contact", `${home}#contact`],
    ["Give", "?page=give", "nav-cta"]
  ];
  return (
    <header className="site-header">
      <a className="wordmark" href={givePage ? "./" : "#top"} aria-label="Heart of the Program home">
        <img src={heartOfProgramHorizontalLogo} alt="Heart of the Program: Stories, Legacy, Community" />
      </a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-nav" className={`primary-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href, className = ""]) => <a key={label} className={className} href={href} onClick={() => setMenuOpen(false)} aria-current={givePage && label === "Give" ? "page" : undefined}>{label}</a>)}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">An independent community history project at the University of Oklahoma</p>
        <h1>The people behind the <em>program.</em></h1>
        <p className="hero-lede">An alumni-led effort to preserve the history and experiences of the people who shaped generations of engineering at the University of Oklahoma.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#history">Read the story <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure className="hero-image">
        <img src={diversityInclusion} alt="A group of engineering students and community members gathered for a group portrait indoors." fetchPriority="high" />
        <figcaption>One community, many generations.<span>Photograph from the project archive</span></figcaption>
      </figure>
    </section>
  );
}

function About() {
  return (
    <section className="intro-section section-wrap" id="about">
      <p className="section-kicker">About the project</p>
      <div className="intro-grid">
        <h2>A program is more than an office. <em>It is a community.</em></h2>
        <div className="intro-copy">
          <p>Heart of the Program is an alumni-led documentary and historical preservation project about the students, educators, staff, and communities connected to the University of Oklahoma's engineering diversity programs.</p>
          <p>Through interviews, photographs, documents, and personal memories, we are tracing how the office changed over time and what its work meant to the people who experienced it. The project will culminate in a feature documentary and a living archive for the program's 50th anniversary in 2030.</p>
        </div>
      </div>
      <div className="milestone-heading"><p className="section-kicker">Project milestones</p></div>
      <div className="milestone-strip" aria-label="Project milestones">
        {milestones.map((item) => <article className="milestone-card" key={item.title}><span>{item.date}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>
  );
}

function ChapterCard({ chapter, index }) {
  return (
    <details className="generation-accordion" id={chapter.id}>
      <summary className="generation-summary">
        <span className="generation-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="generation-summary-copy">
          {chapter.date && <span className="generation-date">{chapter.date}</span>}
          <span className="generation-title">{chapter.title}</span>
          <span className="generation-description">{chapter.paragraphs[0]}</span>
        </span>
        <span className="generation-toggle" aria-hidden="true"><span></span></span>
      </summary>
      <div className={`generation-expanded ${index % 2 === 1 ? "reverse" : ""}`}>
        <div className="generation-copy">
          <figure className={`generation-photo ${chapter.id === "minority-engineering" ? "photo-archive" : ""}`}>
            <img src={chapter.image} alt={chapter.alt} loading="lazy" />
            <figcaption>{chapter.caption}</figcaption>
          </figure>
          {chapter.paragraphs.map((paragraph, paragraphIndex) => <p className="chapter-paragraph" key={paragraphIndex}>{paragraph}</p>)}
          {chapter.quotes?.length > 0 && <div className={`chapter-quotes ${chapter.quotes.length > 1 ? "has-multiple" : ""}`}>
            <p className="chapter-quotes-label">In their words</p>
            <div className="chapter-quotes-grid">
              {chapter.quotes.map((quote, quoteIndex) => <figure className="chapter-quote" key={`${quote.attribution}-${quoteIndex}`}>
                <span className="chapter-quote-mark" aria-hidden="true">“</span>
                <blockquote><p>{quote.text}</p></blockquote>
                <figcaption><cite>{quote.attribution}</cite></figcaption>
              </figure>)}
            </div>
          </div>}
          <div className="chapter-sources">
            <span>Sources</span>
            <ul>{chapter.sources.map((source) => <li key={source.label}><ExternalLink href={source.href}>{source.label} ↗</ExternalLink></li>)}</ul>
          </div>
        </div>
      </div>
    </details>
  );
}

function History() {
  return (
    <section className="generations-section" id="history">
      <div className="section-wrap">
        <div className="section-heading">
          <div><p className="section-kicker">The story</p><h2>Four eras. <em>One continuing history.</em></h2></div>
          <p>The names and structure changed over time. These chapters follow the documented history of the office and the people who carried its work forward.</p>
        </div>
        <div className="generation-list">{chapters.map((chapter, index) => <ChapterCard key={chapter.id} chapter={chapter} index={index} />)}</div>
      </div>
    </section>
  );
}

function ArchiveCta() {
  return <section className="archive-cta-section" id="archive"><div className="section-wrap archive-cta-inner"><div><p className="eyebrow">Explore the collection</p><h2>Go beyond the photographs.</h2><p>Browse documents, photographs, and materials that help tell this community's story.</p></div><ExternalLink href={ARTIFACT_ARCHIVE_URL} className="button button-light">Explore the artifact archive ↗</ExternalLink></div></section>;
}


function SocialLinks() {
  const socials = [["Instagram", "instagram", LINKS.instagram], ["Facebook", "facebook", LINKS.facebook], ["LinkedIn", "linkedin", LINKS.linkedin], ["Discord", "discord", LINKS.discord], ["Linktree", "link", LINKS.linktree]];
  return <div className="contact-socials" aria-label="Follow Heart of the Program">
    <span className="contact-socials-label">Follow the project</span>
    <div>{socials.map(([label, type, href]) => <ExternalLink key={label} href={href} aria-label={label} title={label}><SocialIcon type={type} /><span>{label}</span></ExternalLink>)}</div>
  </div>;
}

function GetInvolved() {
  return (
    <>
      <section className="get-involved-section" id="volunteer">
        <div className="section-wrap">
          <div className="involved-intro">
            <p className="section-kicker">Get involved</p>
            <h2>Help preserve the <em>whole story.</em></h2>
            <p className="involved-lede">Have a story, photograph, or memory to share? Or would you like to help with the research, interviews, or documentary? We would love to hear from you.</p>
          </div>
          <div className="involvement-paths">
            <article className="involvement-path">
              <h3>Share your story</h3>
              <p>Share a memory, photograph, document, or the story of someone who helped shape the program.</p>
            </article>
            <article className="involvement-path">
              <h3>Volunteer your time</h3>
              <p>Help with interviews, archival research, organizing materials, documentary production, or alumni outreach.</p>
            </article>
          </div>
          <div className="involved-actions">
            <ExternalLink href={LINKS.volunteer} className="button button-dark">Share your story or get involved ↗</ExternalLink>
            <ExternalLink href={GET_INVOLVED_PDF} className="text-link">Read the project guide (PDF) ↓</ExternalLink>
          </div>
          <p className="small-note">Please keep original photographs and documents safe. We will coordinate with you before collecting any materials.</p>
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div className="contact-copy">
            <p className="section-kicker">Get in touch</p>
            <h2>Let's keep the <em>conversation going.</em></h2>
            <p>Have a question, want to collaborate, or know someone whose story should be part of this project? Reach out to the team.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-outline" href="mailto:heartoftheprogram@gmail.com">Email the project ↗</a>
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  );
}

function GivePage() {
  const [group, setGroup] = useState("alumni");
  return (
    <main className="give-page" id="main">
      <section className="give-hero"><div className="section-wrap"><p className="section-kicker">Give</p><h1>Help preserve the <em>stories that shaped us.</em></h1><p>Every contribution helps support interviews, archival preservation, documentary production, and a lasting public record of OU Engineering's community.</p>{DONATE_URL ? <ExternalLink href={DONATE_URL} className="button button-light">Give to the project ↗</ExternalLink> : <div className="giving-note"><strong>Giving details are being finalized.</strong><span>Online giving information will be shared here once arrangements are in place.</span></div>}</div></section>
      <section className="giving-content section-wrap"><h2>Ways to give</h2><p>Recognition opportunities are outlined below for alumni and organizational supporters.</p><div className="toggle" role="group" aria-label="Choose giving type">{Object.entries(giving).map(([key, value]) => <button type="button" key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>{value.label}</button>)}</div><div className="tiers">{giving[group].tiers.map(([amount, name, description]) => <article className="tier" key={name}><p className="tier-amount">{amount}</p><h3>{name}</h3><p>{description}</p></article>)}</div><p className="small-note">Recognition and screening opportunities are subject to final production, website, and distribution plans. Screening invitations and organizational arrangements will be coordinated closer to the documentary’s release.</p><div className="give-return"><a className="text-link" href="./#about">← Return to the project</a></div></section>
    </main>
  );
}

function Footer({ givePage }) {
  const home = givePage ? "./" : "";
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-project">
          <p>An alumni-led effort to preserve the history and experiences of engineering communities at the University of Oklahoma.</p>
          <div className="footer-partner">
            <span className="partner-label">Project partner</span>
            <a className="partner-brand" href="https://www.livingarchivelabs.com/" target="_blank" rel="noreferrer"><img src={livingArchiveLabsLogo} alt="Living Archive Labs" className="partner-brand-logo" /></a>
            <p>Creative technology and digital storytelling support for community history and public access.</p>
          </div>
        </div>
        <nav className="footer-nav" aria-label="Explore">
          <h2>Explore</h2>
          <a href={`${home}#about`}>About</a>
          <a href={`${home}#history`}>The Story</a>
          <a href={`${home}#archive`}>Collection</a>
          <a href={`${home}#volunteer`}>Get Involved</a>
        </nav>
        <nav className="footer-nav" aria-label="Connect">
          <h2>Connect</h2>
          <a href={`${home}#contact`}>Contact</a>
          <a href="?page=give">Give</a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={LINKS.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </nav>
      </div>
      <div className="footer-bottom"><p className="independence-note">Heart of the Program is independently produced and is not an official University of Oklahoma website or publication.</p><a href={givePage ? "./#top" : "#top"}>Back to top ↑</a></div>
    </footer>
  );
}

export default function App() {
  const givePage = new URLSearchParams(window.location.search).get("page") === "give";
  return <><a className="skip-link" href="#main">Skip to content</a><Header givePage={givePage} />{givePage ? <GivePage /> : <main id="main"><Hero /><About /><History /><ArchiveCta /><GetInvolved /></main>}<Footer givePage={givePage} /></>;
}
