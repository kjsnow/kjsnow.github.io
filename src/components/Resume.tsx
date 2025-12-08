'use client';

import { RESUME_CONSTANTS } from './Constants';
import { useState } from 'react';

export function Resume() {
  const [activeSection, setActiveSection] = useState('experience');

  const sections = RESUME_CONSTANTS.sections;

  const resumeData = {
    experience: RESUME_CONSTANTS.experience,
    education: RESUME_CONSTANTS.education,
    skills: RESUME_CONSTANTS.skills,
    professionalDevelopment: RESUME_CONSTANTS.professionalDevelopment
  };

  const downloadResume = () => {
    // Download the resume PDF from public directory
    const link = document.createElement('a');
    link.href = RESUME_CONSTANTS.pdfPath;
    link.download = 'kyle-snow-resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{RESUME_CONSTANTS.title}</h2>
          <p className="text-text-secondary mb-6">
            {RESUME_CONSTANTS.description}
          </p>
          <button
            onClick={downloadResume}
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {RESUME_CONSTANTS.downloadButton}
          </button>
        </div>

        <div className="bg-card rounded-xl border border-border p-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                  activeSection === section.id
                    ? 'bg-accent text-white'
                    : 'bg-muted text-text-secondary hover:text-foreground'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {activeSection === 'experience' && (
              <div className="space-y-8">
                {resumeData.experience.map((job, index) => (
                  <div key={index} className="border-l-2 border-accent pl-6">
                    <div className="flex flex-wrap items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-foreground">
                        {job.title}
                      </h3>
                      <span className="text-text-secondary text-sm">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-accent font-medium mb-3">{job.company}</p>
                    <p className="text-text-secondary mb-4">{job.description}</p>
                    <ul className="space-y-2">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span className="text-text-secondary">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'education' && (
              <div className="space-y-6">
                {resumeData.education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-accent pl-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-accent font-medium mb-1">{edu.school}</p>
                    <p className="text-text-secondary text-sm mb-2">{edu.period}</p>
                    <p className="text-text-secondary text-sm mb-2">GPA: {edu.gpa}</p>
                    <p className="text-text-secondary">{edu.relevant}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'development' && (
              <div className="space-y-6">
                {resumeData.professionalDevelopment.map((item, index) => (
                  <div key={index} className="border-l-2 border-accent pl-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'skills' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Technical Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.technical.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-text-secondary rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Soft Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.soft.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-text-secondary rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
