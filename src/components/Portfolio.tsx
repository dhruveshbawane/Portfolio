import type { CSSProperties } from "react";
import { CERTIFICATES, LINKS, METRICS, PROJECT_LINKS } from "../content/site.ts";
import { localeOf } from "../content/locales.ts";
import type { Content, Project } from "../content/types.ts";
import { CountUp } from "./CountUp.tsx";
import { ConnectDock, CopyEmail, Header, ProjectStage, Ribbon } from "./Controls.tsx";
import { BrandMark, Icon } from "./icons.tsx";
import { Motion } from "./Motion.tsx";
import { SignalField } from "./SignalField.tsx";
import { FanWord, Lines, Rich, SectionHead } from "./text.tsx";

type Part = { content: Content };
const external = { target: "_blank", rel: "noreferrer" } as const;

function Hero({ content: { hero, locale } }: Part) {
  const { region } = localeOf(locale);
  return (
    // Not id="top": this section is pinned while scrolling, so a link to it would stop at About.
    // Without such an id, browsers take #top to the start of the page.
    <section className="hero" id="start" aria-labelledby="hero-title">
      <SignalField />
      <h1 id="hero-title" className="hero-name display">
        <span className="sr-only">Dhruvesh Bawane</span>
        <span aria-hidden="true"><FanWord text="DHRUVESH" /><FanWord text="BAWANE." className="fan-second" /></span>
      </h1>
      <div className="hero-foot">
        <div className="hero-intro">
          <p>{hero.tagline}</p>
          <div className="hero-actions">
            <a className="button" href="#projects"><span>{hero.projects}</span><i><Icon name="arrow" /></i></a>
            <a className="text-link" href="#experience"><span>{hero.experience}</span><Icon name="down" /></a>
          </div>
        </div>
        <dl className="hero-figures">
          <div><dt>{hero.alerts}</dt><dd className="display"><CountUp value={METRICS.alerts} locale={region} /></dd></div>
          <div><dt>{hero.endpoints}</dt><dd className="display"><CountUp value={METRICS.endpoints} locale={region} /></dd></div>
        </dl>
      </div>
      <p className="hero-caption">{hero.field}</p>
    </section>
  );
}

function About({ content: { about } }: Part) {
  return (
    <section className="section about" id="about" data-section="about" aria-labelledby="about-title">
      <SectionHead id="about" title={about.title} />
      <div className="about-grid">
        <div className="about-text" data-reveal>
          <p className="lead"><Rich text={about.lead} /></p>
          <p>{about.body}</p>
        </div>
        <div className="about-focus" data-reveal>
          <h3>{about.focusTitle}</h3>
          <ul>{about.focus.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.proof}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Experience({ content: { experience } }: Part) {
  return (
    <section className="section experience" id="experience" data-section="experience" aria-labelledby="experience-title">
      <SectionHead id="experience" title={experience.title} note={<><strong>{experience.employer.name}</strong><span>{experience.employer.place}</span><span>{experience.employer.period}</span></>} />
      <ol className="timeline">
        {experience.roles.map((role) => (
          <li className="role" key={role.period} data-reveal>
            <div className="role-side">
              <h3><Lines lines={role.title} /></h3>
              <p>{role.period}</p>
              {role.context && <p className="role-context">{role.context}</p>}
              {role.figures && (
                <dl>{role.figures.map((figure) => <div key={figure.label}><dt>{figure.label}</dt><dd className="display">{figure.value}</dd></div>)}</dl>
              )}
            </div>
            <ul className="role-points">
              {role.points.map((point) => <li key={point}><Rich text={point} /></li>)}
              {role.award && <li>{role.award.before}<strong>{role.award.name}</strong>{role.award.after}</li>}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills({ content: { skills } }: Part) {
  return (
    <section className="section skills" id="skills" data-section="skills" aria-labelledby="skills-title">
      <SectionHead id="skills" title={skills.title} note={skills.note} />
      <div className="skill-grid">
        {skills.groups.map((group) => (
          <article key={group.name} data-reveal>
            <h3>{group.name}</h3>
            <ul>{group.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tools({ content: { tools } }: Part) {
  return (
    <section className="section tools" id="tools" data-section="skills" aria-labelledby="tools-title">
      <SectionHead id="tools" title={tools.title} note={tools.note} />
      <dl className="tool-table">
        {tools.groups.map((group) => (
          <div key={group.name} data-reveal><dt>{group.name}</dt><dd><ul>{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd></div>
        ))}
      </dl>
    </section>
  );
}

const SHOTS = {
  vantage: [
    { src: "/images/projects/vantage-overview-1440.webp", srcSet: "/images/projects/vantage-overview-800.webp 800w, /images/projects/vantage-overview-1440.webp 1440w", width: 1440, height: 900 },
    { src: "/images/projects/vantage-alert-580.webp", width: 580, height: 1212 },
  ],
  overwatch: [
    { src: "/images/projects/overwatch-dashboard-1600.webp", srcSet: "/images/projects/overwatch-dashboard-800.webp 800w, /images/projects/overwatch-dashboard-1600.webp 1600w", width: 1600, height: 950 },
    { src: "/images/projects/overwatch-finding-918.webp", width: 918, height: 812 },
  ],
};

function ProjectEntry({ project, content }: { project: Project; content: Content }) {
  const { projects, ui } = content;
  const links = [
    { kind: "dashboard", icon: "dashboard" },
    { kind: "report", icon: "report" },
    { kind: "source", icon: "github" },
  ] as const;
  return (
    <article className={`project project-${project.key}`} aria-labelledby={`${project.key}-name`}>
      <div className="project-cover">
        <h3 id={`${project.key}-name`} className="display" style={{ "--fit": project.fit } as CSSProperties} data-reveal><span className="rise">{project.name}</span></h3>
        <ProjectStage name={project.key} label={`${project.name}: ${ui.views}`} views={project.views} images={SHOTS[project.key]} />
      </div>
      <div className="project-body">
        <div className="project-text" data-reveal>
          <h4>{project.kind}</h4>
          {project.summary.map((text) => <p key={text}><Rich text={text} /></p>)}
        </div>
        <div className="project-facts" data-reveal>
          <dl className="project-meta">{project.meta.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          <dl className="project-figures">{project.figures.map((item) => <div key={item.label}><dt>{item.label}</dt><dd className="display">{item.value}</dd></div>)}</dl>
        </div>
      </div>
      <div className="flow" data-reveal>
        <h4>{project.flowTitle}</h4>
        <ol>{project.flow.map((step, i) => <li key={step.name} style={{ "--i": i } as CSSProperties}><strong>{step.name}</strong><span>{step.detail}</span></li>)}</ol>
      </div>
      <ul className="line-links line-links-three" data-reveal>
        {links.map(({ kind, icon }) => (
          <li key={kind}>
            <a className="line-link" href={PROJECT_LINKS[project.key][kind]} {...external} aria-label={`${project.name}: ${projects.linkTitles[kind]} (${ui.newTab})`}>
              <Icon name={icon} /><span><b>{projects.linkTitles[kind]}</b><small>{project.links[kind]}</small></span><Icon name="arrow" />
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Projects({ content }: Part) {
  return (
    <section className="section projects" id="projects" data-section="projects" aria-labelledby="projects-title">
      <SectionHead id="projects" title={content.projects.title} note={content.projects.note} />
      {content.projects.items.map((project) => <ProjectEntry key={project.key} project={project} content={content} />)}
    </section>
  );
}

function Education({ content: { education, locale } }: Part) {
  const format = new Intl.NumberFormat(localeOf(locale).region);
  return (
    <section className="section education" id="education" data-section="education" aria-labelledby="education-title">
      <SectionHead id="education" title={education.title} note={`${education.university}, ${education.place}`} />
      <div className="education-grid">
        <div data-reveal>
          <p className="degree">{education.degree}</p>
          <h3 lang="en"><Lines lines={education.subject} /></h3>
          <dl className="education-facts">{education.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        </div>
        <div className="ranks" data-reveal>
          <h4>{education.rankTitle}</h4>
          {education.ranks.map((rank) => (
            <div className="rank" key={rank.label} style={{ "--at": rank.place / rank.total } as CSSProperties}>
              <p><strong className="display" aria-hidden="true">{rank.place}</strong><span><b>{rank.label}</b>{rank.sentence}</span></p>
              <div className="rank-track" aria-hidden="true"><i /><span>1</span><span>{format.format(rank.total)}</span></div>
            </div>
          ))}
          <p className="rank-note">{education.rankNote}</p>
        </div>
      </div>
      <div className="coursework" data-reveal>
        <h4>{education.courseworkTitle}</h4>
        <dl>{education.coursework.map((group) => <div key={group.name}><dt>{group.name}</dt><dd><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>)}</dl>
      </div>
    </section>
  );
}

function Certifications({ content: { certifications: text, ui } }: Part) {
  return (
    <section className="section certifications" id="certifications" data-section="certifications" aria-labelledby="certifications-title">
      <SectionHead id="certifications" title={text.title} note={text.note} />
      <ul className="credentials">
        {CERTIFICATES.map((item, i) => {
          const detail = text.items[i]!;
          return (
            <li key={item.name} data-reveal>
              <img src={item.badge} alt="" width={112} height={112} loading="lazy" decoding="async" />
              <div>
                <h3 lang="en">{item.name}</h3>
                <dl>
                  <div><dt>{text.issuer}</dt><dd>{item.issuer}</dd></div>
                  <div><dt>{text.earned}</dt><dd>{detail.earned}</dd></div>
                  {detail.valid && <div><dt>{text.validUntil}</dt><dd>{detail.valid}</dd></div>}
                </dl>
                <a className="text-link" href={item.href} {...external} aria-label={`${detail.action}: ${item.name} (${ui.newTab})`}><span>{detail.action}</span><Icon name="arrow" /></a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Contact({ content: { contact, ui } }: Part) {
  const links = [
    { icon: "email", title: ui.email, text: contact.links.email, href: `mailto:${LINKS.email}` },
    { icon: "linkedin", title: "LinkedIn", text: contact.links.linkedin, href: LINKS.linkedin },
    { icon: "github", title: "GitHub", text: contact.links.github, href: LINKS.github },
    { icon: "download", title: ui.cv, text: contact.links.cv, href: LINKS.cv },
  ] as const;
  return (
    <section className="section contact" id="contact" data-section="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="display" data-reveal>
        <span className="sr-only">{contact.lineOne.text} {contact.lineTwo.text}</span>
        <span className="contact-one" aria-hidden="true" style={{ "--fit": contact.lineOne.fit } as CSSProperties}><FanWord text={contact.lineOne.text} /></span>
        <span className="contact-two" aria-hidden="true" style={{ "--fit": contact.lineTwo.fit } as CSSProperties}><FanWord text={contact.lineTwo.text} /></span>
      </h2>
      <div className="contact-note" data-reveal><p>{contact.text}</p><CopyEmail ui={ui} /></div>
      <ul className="line-links line-links-four" data-reveal>
        {links.map((link) => (
          <li key={link.title}>
            <a className="line-link" href={link.href} {...(link.href.startsWith("http") ? { ...external, "aria-label": `${link.title} (${ui.newTab})` } : {})} {...(link.icon === "download" ? { download: true } : {})}>
              <Icon name={link.icon} /><span><b>{link.title}</b><small>{link.text}</small></span><Icon name={link.icon === "download" ? "down" : "arrow"} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer({ content: { footer, nav, ui } }: Part) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-identity"><BrandMark variant="large" /><strong>Dhruvesh Bawane</strong></div>
        <nav aria-label={footer.nav}><h2>{footer.nav}</h2><ul>{nav.map((item) => <li key={item.id}><a className="nav-link" href={`#${item.id}`}>{item.label}</a></li>)}</ul></nav>
        <div><h2>{footer.elsewhere}</h2><ul>
          <li><a className="nav-link" href={LINKS.linkedin} {...external}>LinkedIn</a></li>
          <li><a className="nav-link" href={LINKS.github} {...external}>GitHub</a></li>
          <li><a className="nav-link" href={`mailto:${LINKS.email}`}>{ui.email}</a></li>
        </ul></div>
      </div>
      <div className="footer-end"><p>© 2026 Dhruvesh Bawane. {footer.rights}</p><a className="to-top" href="#top"><span>{ui.top}</span><i><Icon name="up" /></i></a></div>
    </footer>
  );
}

export function Portfolio({ content }: Part) {
  return (
    <>
      <a className="skip-link" href="#main">{content.ui.skip}</a>
      <Header content={content} />
      <main id="main" tabIndex={-1}>
        <div className="opening">
          <Hero content={content} />
          <div className="sheet paper opening-sheet">
            <Ribbon items={content.skills.groups.map((group) => group.name)} ui={content.ui} />
            <About content={content} />
          </div>
        </div>
        <div className="sheet"><Experience content={content} /><Skills content={content} /></div>
        <div className="sheet paper"><Tools content={content} /></div>
        <div className="sheet"><Projects content={content} /></div>
        <div className="sheet paper"><Education content={content} /></div>
        <div className="sheet sheet-last"><Certifications content={content} /><Contact content={content} /></div>
      </main>
      <Footer content={content} />
      <ConnectDock content={content} />
      <Motion />
    </>
  );
}
