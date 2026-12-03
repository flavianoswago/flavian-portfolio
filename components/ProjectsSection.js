"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import profileImage from "@/app/images/profile.png";
import Icon from "@/components/Icon";
import projects from "@/app/projects";

const filters = [
  ["All", "All"],
  ["Websites", "Websites"],
  ["Dashboards", "Dashboards"],
  ["Applications", "Applications"],
];

function SafeProjectLink({ href, className, children }) {
  if (typeof href !== "string" || !href) return null;
  const isInternal = href.startsWith("/");
  const isExternal = /^https?:\/\//i.test(href);
  if (!isInternal && !isExternal) return null;
  return (
    <a className={className} href={href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}

function PortfolioPreview() {
  return (
    <div className="project-preview-window portfolio-preview" aria-label="Illustrative portfolio visual preview">
      <div className="project-preview-browser"><i/><i/><i/><span>portfolio preview</span></div>
      <div className="portfolio-preview-body">
        <div className="portfolio-preview-heading">
          <span>FLAVIAN OSWAGO</span>
          <b>Building digital<br/><em>experiences.</em></b>
          <small>Web development · Frontend · Design</small>
          <span className="portfolio-preview-cta">Explore projects ↗</span>
        </div>
        <div className="portfolio-preview-photo"><Image src={profileImage} alt="" fill sizes="180px"/></div>
      </div>
      <span className="project-preview-caption">Illustrative preview · not a screenshot</span>
    </div>
  );
}

function QuizPreview() {
  return (
    <div className="project-preview-window quiz-preview" aria-label="Illustrative English quiz concept preview">
      <div className="project-preview-browser"><i/><i/><i/><span>quiz concept</span></div>
      <div className="quiz-preview-body">
        <span className="quiz-preview-label">ENGLISH PRACTICE · QUESTION 01</span>
        <b>Choose the correct word:</b>
        <p>“They ___ going to school.”</p>
        <div className="quiz-preview-options"><span>A&nbsp; is</span><span>B&nbsp; are</span><span>C&nbsp; am</span></div>
        <small>Illustrative concept preview · no live game linked</small>
      </div>
    </div>
  );
}

function ProjectArtwork({ project, index }) {
  return (
    <div className={"project-art " + project.id}>
      <span className="project-index">0{index + 1}</span>
      {project.screenshot ? (
        <div className="project-screenshot-wrap">
          <Image src={project.screenshot} alt={project.screenshotAlt || project.title + " project screenshot"} fill sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw" className="project-screenshot"/>
        </div>
      ) : project.preview === "portfolio" ? (
        <PortfolioPreview/>
      ) : project.preview === "quiz" ? (
        <QuizPreview/>
      ) : (
        <div className="art-window" aria-label={project.title + " preview"}>
          <div className="art-window-bar"><i/><i/><i/></div>
          <div className="future-mock"><Icon name={project.icon}/><span>{project.title.toUpperCase()}</span><small>Preview not provided</small></div>
        </div>
      )}
    </div>
  );
}

function ProjectDetails({ project, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);

  return (
    <div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1}>
        <button ref={closeRef} type="button" className="project-modal-close" onClick={onClose} aria-label="Close project details">&times;</button>
        <p className="project-type">{project.category} · {project.status}</p>
        <h2 id="project-modal-title">{project.title}</h2>
        <p className="project-modal-description">{project.description}</p>
        {project.objectives?.length > 0 && <section className="project-detail-section"><h3>Project focus</h3><ul>{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul></section>}
        {project.features?.length > 0 && <section className="project-detail-section"><h3>Details</h3><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>}
        {project.technologies?.length > 0 && <section className="project-technologies"><h3>Confirmed technologies</h3><div className="tag-row">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div></section>}
        {project.liveUrl || project.repositoryUrl ? (
          <div className="project-modal-actions">
            <SafeProjectLink href={project.liveUrl} className="button button-primary">View Project ↗</SafeProjectLink>
            <SafeProjectLink href={project.repositoryUrl} className="button button-secondary">GitHub ↗</SafeProjectLink>
          </div>
        ) : <p className="project-link-note">No live project or source link is available for this concept yet.</p>}
      </section>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleProjects = activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <div className="project-filter-bar" role="group" aria-label="Filter projects by category">
        {filters.map(([label, category]) => (
          <button key={category} type="button" className={activeCategory === category ? "project-filter is-active" : "project-filter"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
            {label}<span>{category === "All" ? projects.length : projects.filter((project) => project.category === category).length}</span>
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <article className="project-card" key={project.id} style={{ "--project-index": index }}>
            <ProjectArtwork project={project} index={index}/>
            <div className="project-info">
              <div className="project-card-meta"><span className="project-category">{project.category}</span><span className={"project-status status-" + project.status.toLowerCase().replace(/\s+/g, "-")}>{project.status}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.technologies?.length > 0 && <div className="project-tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
              <div className="project-card-actions">
                {project.liveUrl && <SafeProjectLink href={project.liveUrl} className="button button-primary">View Project <span aria-hidden="true">↗</span></SafeProjectLink>}
                {project.screenshot && <SafeProjectLink href={project.screenshot} className="button button-secondary">View Screenshot <span aria-hidden="true">↗</span></SafeProjectLink>}
                <button type="button" className="button button-secondary" onClick={() => setSelectedProject(project)}>View Details <span aria-hidden="true">↗</span></button>
                {project.repositoryUrl && <SafeProjectLink href={project.repositoryUrl} className="button button-secondary">GitHub ↗</SafeProjectLink>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {selectedProject && <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)}/>}
    </>
  );
}
