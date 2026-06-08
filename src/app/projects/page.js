import { ProjectList } from "../../data/ProjectData";
import ProjectCard from "./ProjectCard";
import "../../Components/Projects/Projects.css";

export const metadata = {
  title: "Case Studies | Raj Pawan Shukla",
  description: "Detailed case studies of my recent work, including Magento 2 e-commerce platforms and full-stack React applications.",
  openGraph: {
    title: "Case Studies | Raj Pawan Shukla",
    description: "Detailed case studies of my recent work, including Magento 2 e-commerce platforms and full-stack React applications.",
  }
};

export default function Projects() {
  return (
    <section className="projects-section container" style={{ marginTop: '80px' }}>
      <div className="section-header">
        <h2 className="section-title">Featured Case Studies</h2>
        <p className="section-subtitle">Deep dives into complex problems I've solved.</p>
      </div>

      <div className="projects-list">
        {ProjectList.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
