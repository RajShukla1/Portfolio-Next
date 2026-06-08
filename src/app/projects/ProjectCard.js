"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div 
      className="project-case-study card glass"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="project-content">
        {project.image && (
          <div className="project-image-container" style={{ position: 'relative', width: '100%', height: '300px', marginBottom: '20px', borderRadius: '10px', overflow: 'hidden' }}>
            <Image 
              src={project.image} 
              alt={project.title} 
              fill
              style={{ objectFit: 'cover' }}
              className="project-image" 
            />
          </div>
        )}
        <h3 className="project-title" style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{project.title}</h3>
        <p className="project-short-desc" style={{ color: 'gray', marginBottom: '20px' }}>{project.shortDesc}</p>
        
        <div className="project-tech-stack" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {project.tech_stack.map((tech, i) => (
            <span key={i} className="tech-tag" style={{ background: '#e2e8f0', color: '#0f172a', padding: '5px 10px', borderRadius: '5px', fontSize: '0.9rem' }}>{tech}</span>
          ))}
        </div>

        <div className="project-details" style={{ marginBottom: '20px' }}>
          <div className="detail-section" style={{ marginBottom: '15px' }}>
            <h4 style={{ marginBottom: '5px' }}>The Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className="detail-section" style={{ marginBottom: '15px' }}>
            <h4 style={{ marginBottom: '5px' }}>The Solution</h4>
            <p>{project.solution}</p>
          </div>
          <div className="detail-section achievements">
            <h4 style={{ marginBottom: '10px' }}>Technical Achievements</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {project.achievements.map((achievement, i) => (
                <li key={i} style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
                  <CheckCircle size={16} className="check-icon" color="green" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="project-actions" style={{ display: 'flex', gap: '15px' }}>
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '10px 15px', background: '#3b82f6', color: 'white', borderRadius: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={18} /> Live Demo
            </a>
          )}
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '10px 15px', border: '1px solid gray', borderRadius: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaGithub size={18} /> Source Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
