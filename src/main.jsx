import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const initialResume = {
  personal: {
    name: "Suresh Lama",
    phone: "+358468025578",
    email: "sureshunigo@gmail.com",
    linkedin: "sureshlama9",
    website: "sureshlama.com.np",
    location: "Vaasa, Finland"
  },
  summary:
    "Master's student in Intelligent Systems with 6+ years of software development experience and a strong foundation in Java. Focused on applying LLMs and agent-based workflows to real engineering problems, with hands-on experience building AI-assisted systems using prompting, RAG pipelines, and structured evaluation. Applied Python for data processing and validation workflows, including testable pipelines, model evaluation, and structured output generation. Interested in designing reliable AI-driven systems that support testing, validation, and engineering decision-making.",
  coreSkills: [
    {
      title: "AI / LLM Engineering",
      autoBullets: true,
      skills: [
        "Prompt Engineering (structured outputs, templates)",
        "Retrieval-Augmented Generation (RAG)",
        "LLM evaluation (accuracy, consistency, hallucination control)",
        "Agent workflows (prompt -> retrieval -> structured output -> validation)"
      ]
    },
    {
      title: "Test Automation & Validation",
      autoBullets: true,
      skills: [
        "Test case generation and validation",
        "Test data analysis and coverage assessment",
        "Pass/fail criteria definition",
        "Similarity and duplicate detection",
        "Quality metrics tracking (precision, recall, consistency)"
      ]
    },
    {
      title: "Programming & Data",
      autoBullets: true,
      skills: [
        "Java (strong), Python (applied for data processing and AI workflows)",
        "Data preprocessing and transformation",
        "API design and integration"
      ]
    },
    {
      title: "Data & AI Pipelines",
      autoBullets: true,
      skills: [
        "Structured data extraction and processing",
        "Workflow automation using scripts",
        "Pipeline design for AI-assisted systems"
      ]
    },
    {
      title: "Tools & Engineering Practices",
      autoBullets: true,
      skills: [
        "Git, CI/CD fundamentals",
        "Streamlit, Hugging Face, Google Colab",
        "OpenCV (structured output pipelines)"
      ]
    }
  ],
  projects: [
    {
      name: "AI-Assisted Pipe Roundness Inspection System",
      type: "Computer Vision + Structured Evaluation Pipeline",
      autoBullets: true,
      bullets: [
        "Built a computer vision system to evaluate geometric roundness using OpenCV and mathematical models (LSC, MCC, MIC, MZC)",
        "Designed a structured evaluation pipeline comparing outputs against tolerance standards",
        "Structured model outputs into consistent formats to enable validation, comparison, and downstream analysis",
        "Processed and analyzed measurement data to detect inconsistencies and accuracy limitations",
        "Developed a Streamlit-based interface for real-time visualization and validation"
      ]
    },
    {
      name: "AI Food Label Assistant (Thesis Project)",
      type: "LLM-based decision support system",
      autoBullets: true,
      bullets: [
        "Designed an AI-assisted application to evaluate food products based on user-defined constraints (allergy, ethical, lifestyle)",
        "Built structured decision workflows on top of AI outputs to improve consistency and interpretability",
        "Implemented data extraction pipeline (barcode scanning -> ingredient parsing -> evaluation)",
        "Collected and analyzed user feedback to refine system outputs and usability",
        "Exploring lightweight model fine-tuning and knowledge distillation for domain-specific reasoning"
      ]
    },
    {
      name: "HAR Studio",
      type: "Human Activity Recognition Platform",
      autoBullets: false,
      bullets: [
        "Built an end-to-end pipeline for activity classification using real sensor data (butterfly, breaststroke, freestyle, backstroke)",
        "Implemented data preprocessing, feature extraction, and model evaluation workflows",
        "Compared multiple classifiers and analyzed performance using structured metrics",
        "Designed system for reproducible experimentation and dataset-driven evaluation"
      ]
    }
  ],
  experience: [
    {
      role: "Software Developer ",
      company: "Multiple Roles",
      date: "2024 - Present",
      autoBullets: true,
      bullets: [
        "Developed and maintained mobile and web applications across domains (health, education, e-commerce)",
        "Automated workflows and improved system reliability through structured logic and validation",
        "Worked with data-driven systems, backend integrations, and API-based architectures",
        "Collaborated with cross-functional teams to translate requirements into functional systems"
      ]
    }
  ],
  education: [
    {
      degree: "Master of Engineering - Intelligent Systems",
      school: "Novia University of Applied Sciences, Finland",
      date: "Expected 2026"
    }
  ],
  awards: [{ name: "Study Grant", issuer: "Swedish Ostrobothnia Cultural Fund", date: "Award" }],
  reference: {
    name: "Ray P\u00f6rn",
    role: "Head of Degree Programme, Novia University of Applied Sciences",
    email: "ray.poern@novia.fi"
  }
};

const initialCoverLetter = {
  personal: {
    name: "Suresh Lama",
    location: "Vaasa, Finland",
    phone: "+358 468025578",
    email: "sureshunigo@gmail.com"
  },
  greeting: "Dear Hiring Team,",
  body: [
    "I am applying for the Test Automation & AI Summer Intern position at u-blox in Tampere.",
    "I am currently pursuing a Master's degree in Intelligent Systems at Novia University of Applied Sciences, with a background of over six years in software development. My recent work has focused on applying AI, particularly LLMs and structured workflows, to real engineering problems.",
    "In my projects, I have worked on building pipelines that transform raw data into structured outputs that can be validated and analyzed. For example, I developed a computer vision system for pipe roundness inspection where outputs were structured and compared against tolerance standards, and a human activity recognition platform where I evaluated classification models using clear performance metrics. Through these projects, I have gained practical experience in designing evaluation workflows, working with data pipelines, and ensuring outputs are consistent and testable.",
    "Alongside this, I have explored LLM-based systems using prompting and RAG approaches to generate structured results and support decision-making. I am particularly interested in how these techniques can be applied to automate and improve test case generation, validation, and coverage analysis, which is exactly what this role focuses on.",
    "I bring a strong engineering foundation in Java, along with applied experience in Python for data processing and AI workflows. I am comfortable working with data, iterating on systems, and collaborating with others to refine and validate solutions.",
    "I am interested in this role because it sits at the intersection of AI and practical engineering. The opportunity to work with real test data, improve validation workflows, and collaborate with experienced engineers is exactly the environment I am looking for.",
    "Thank you for your consideration. I would welcome the opportunity to contribute and learn within the u-blox team."
  ],
  closing: "Sincerely,",
  signature: "Suresh Lama"
};

function Field({ label, value, onChange, multiline = false, rows = 5 }) {
  const Input = multiline ? "textarea" : "input";
  const handleKeyDown = (event) => {
    if (!multiline || event.key !== "Enter" || (!event.metaKey && !event.ctrlKey)) {
      return;
    }

    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const nextValue = `${value.slice(0, start)}\n${value.slice(end)}`;
    onChange(nextValue);

    requestAnimationFrame(() => {
      target.selectionStart = start + 1;
      target.selectionEnd = start + 1;
    });
  };

  return (
    <label className="field">
      <span>{label}</span>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={multiline ? rows : undefined}
      />
    </label>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

function SectionRow({ icon, title, action, visible = true }) {
  return (
    <button className="section-row" type="button">
      <span className="row-icon" aria-hidden="true">
        {icon}
      </span>
      <span>{title}</span>
      <span className="row-actions">{visible ? action : "+"}</span>
    </button>
  );
}

function externalUrl(value) {
  if (!value) {
    return "";
  }

  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function linkedinUrl(value) {
  if (!value) {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.includes("linkedin.com")) {
    return `https://${value}`;
  }

  return `https://www.linkedin.com/in/${value.replace(/^@/, "")}`;
}

function toLines(value) {
  return value.split("\n");
}

function TextLines({ lines, autoBullets }) {
  const visibleLines = lines.filter((line) => line.trim());

  if (autoBullets) {
    return (
      <ul>
        {visibleLines.map((line, index) => (
          <li key={`${line}-${index}`}>{line}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="line-list">
      {visibleLines.map((line, index) => (
        <p key={`${line}-${index}`}>{line}</p>
      ))}
    </div>
  );
}

function normalizeResumeJson(value) {
  const asArray = (items) => (Array.isArray(items) ? items : []);

  return {
    personal: {
      ...initialResume.personal,
      ...(value.personal || {})
    },
    summary: value.summary || "",
    coreSkills: asArray(value.coreSkills).map((group) => ({
      title: group.title || "",
      autoBullets: Boolean(group.autoBullets),
      skills: asArray(group.skills).map(String)
    })),
    projects: asArray(value.projects).map((project) => ({
      name: project.name || "",
      type: project.type || "",
      autoBullets: Boolean(project.autoBullets),
      bullets: asArray(project.bullets).map(String)
    })),
    experience: asArray(value.experience).map((job) => ({
      role: job.role || "",
      company: job.company || "",
      date: job.date || "",
      autoBullets: Boolean(job.autoBullets),
      bullets: asArray(job.bullets).map(String)
    })),
    education: asArray(value.education).map((item) => ({
      degree: item.degree || "",
      school: item.school || "",
      date: item.date || ""
    })),
    awards: asArray(value.awards).map((award) => ({
      name: award.name || "",
      issuer: award.issuer || "",
      date: award.date || ""
    })),
    reference: {
      ...initialResume.reference,
      ...(value.reference || {})
    }
  };
}

const resumeJsonExample = JSON.stringify(
  {
    personal: {
      name: "Your Name",
      phone: "+358 000000000",
      email: "you@example.com",
      linkedin: "your-linkedin-id",
      website: "yourwebsite.com",
      location: "City, Country"
    },
    summary: "Short professional summary.",
    coreSkills: [
      {
        title: "Skill Group",
        autoBullets: true,
        skills: ["Skill one", "Skill two"]
      }
    ],
    projects: [
      {
        name: "Project Name",
        type: "Project Type",
        autoBullets: true,
        bullets: ["Project result", "Project responsibility"]
      }
    ],
    experience: [
      {
        role: "Job Title",
        company: "Company Name",
        date: "2024 - Present",
        autoBullets: true,
        bullets: ["Responsibility", "Impact"]
      }
    ],
    education: [
      {
        degree: "Degree Name",
        school: "School Name",
        date: "2026"
      }
    ],
    awards: [
      {
        name: "Award Name",
        issuer: "Issuer Name",
        date: "2025"
      }
    ],
    reference: {
      name: "Reference Name",
      role: "Reference Role",
      email: "reference@example.com"
    }
  },
  null,
  2
);

function Editor({ resume, setResume }) {
  const [downloadStatus, setDownloadStatus] = useState("");
  const [jsonInput, setJsonInput] = useState("");
  const [jsonStatus, setJsonStatus] = useState("");

  const downloadPdf = async () => {
    setDownloadStatus("Generating...");

    try {
      const response = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resume)
      });

      if (!response.ok) {
        throw new Error("PDF generation failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Suresh_Lama_CV.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setDownloadStatus("Downloaded");
    } catch (error) {
      setDownloadStatus("Run npm run serve for direct download");
    }
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Suresh_Lama_CV.json";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadStatus("JSON downloaded");
  };

  const setPersonal = (key, value) => {
    setResume((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [key]: value
      }
    }));
  };

  const setSummary = (value) => {
    setResume((current) => ({ ...current, summary: value }));
  };

  const setListItem = (section, index, key, value) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const setLineList = (section, index, key, value) => {
    setListItem(section, index, key, toLines(value));
  };

  const setReference = (key, value) => {
    setResume((current) => ({
      ...current,
      reference: {
        ...current.reference,
        [key]: value
      }
    }));
  };

  const addItem = (section, item) => {
    setResume((current) => ({
      ...current,
      [section]: [...current[section], item]
    }));
  };

  const removeItem = (section, index) => {
    setResume((current) => ({
      ...current,
      [section]: current[section].filter((_item, itemIndex) => itemIndex !== index)
    }));
  };

  const applyJson = () => {
    try {
      const parsed = JSON.parse(jsonInput);

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Resume JSON must be an object.");
      }

      setResume(normalizeResumeJson(parsed));
      setJsonStatus("Resume updated from JSON");
    } catch (error) {
      setJsonStatus(`Invalid JSON: ${error.message}`);
    }
  };

  const fillJsonExample = () => {
    setJsonInput(resumeJsonExample);
    setJsonStatus("Example added. Edit it, then apply JSON.");
  };

  return (
    <aside className="editor">
      <div className="editor-head">
        <h2>Resume</h2>
        <div className="download-actions">
          <button className="download-btn secondary" type="button" onClick={downloadJson}>
            JSON
          </button>
          <button className="download-btn" type="button" onClick={downloadPdf}>
            PDF
          </button>
        </div>
      </div>
      {downloadStatus ? <p className="download-status">{downloadStatus}</p> : null}

      <SectionRow icon="JS" title="Import Resume JSON" action="paste >" />
      <div className="json-import-panel">
        <p>
          Paste a resume JSON object here and click Apply JSON. This updates all resume fields: personal,
          summary, coreSkills, projects, experience, education, awards, and reference.
        </p>
        <p>
          Arrays use one object per item. Bullet fields must be arrays of text. Use autoBullets true or false.
          You can also paste the JSON file downloaded from this page.
        </p>
        <textarea
          aria-label="Resume JSON"
          value={jsonInput}
          onChange={(event) => setJsonInput(event.target.value)}
          placeholder={resumeJsonExample}
          rows={12}
        />
        <div className="json-actions">
          <button className="add-btn" type="button" onClick={fillJsonExample}>
            Use Example
          </button>
          <button className="download-btn" type="button" onClick={applyJson}>
            Apply JSON
          </button>
        </div>
        {jsonStatus ? <p className="json-status">{jsonStatus}</p> : null}
      </div>

      <SectionRow icon="PD" title="Personal Details" action=">" />
      <div className="panel-grid">
        <Field label="Name" value={resume.personal.name} onChange={(value) => setPersonal("name", value)} />
        <Field label="Phone" value={resume.personal.phone} onChange={(value) => setPersonal("phone", value)} />
        <Field label="Email" value={resume.personal.email} onChange={(value) => setPersonal("email", value)} />
        <Field label="Location" value={resume.personal.location} onChange={(value) => setPersonal("location", value)} />
        <Field label="Website" value={resume.personal.website} onChange={(value) => setPersonal("website", value)} />
        <Field label="LinkedIn" value={resume.personal.linkedin} onChange={(value) => setPersonal("linkedin", value)} />
      </div>

      <SectionRow icon="SM" title="Summary" action="view >" />
      <Field label="Summary text" value={resume.summary} onChange={setSummary} multiline rows={6} />

      <SectionRow icon="CS" title="Core Skills" action="+" />
      <div className="editor-list">
        {resume.coreSkills.map((group, index) => (
          <div className="editor-card" key={`${group.title}-${index}`}>
            <div className="card-actions">
              <button className="delete-btn" type="button" onClick={() => removeItem("coreSkills", index)}>
                Delete
              </button>
            </div>
            <Field
              label="Skill group"
              value={group.title}
              onChange={(value) => setListItem("coreSkills", index, "title", value)}
            />
            <Field
              label="Skills, one per line"
              value={group.skills.join("\n")}
              onChange={(value) => setLineList("coreSkills", index, "skills", value)}
              multiline
              rows={4}
            />
            <Toggle
              label="Use automatic bullets"
              checked={group.autoBullets}
              onChange={(value) => setListItem("coreSkills", index, "autoBullets", value)}
            />
          </div>
        ))}
        <button
          className="add-btn"
          type="button"
          onClick={() => addItem("coreSkills", { title: "New Skill Group", autoBullets: false, skills: ["New skill"] })}
        >
          Add Core Skill Group
        </button>
      </div>

      <SectionRow icon="PR" title="Projects" action="+" />
      <div className="editor-list">
        {resume.projects.map((project, index) => (
          <div className="editor-card" key={`${project.name}-${index}`}>
            <div className="card-actions">
              <button className="delete-btn" type="button" onClick={() => removeItem("projects", index)}>
                Delete
              </button>
            </div>
            <div className="panel-grid">
              <Field label="Project name" value={project.name} onChange={(value) => setListItem("projects", index, "name", value)} />
              <Field label="Project type" value={project.type} onChange={(value) => setListItem("projects", index, "type", value)} />
            </div>
            <Field
              label="Project bullets, one per line"
              value={project.bullets.join("\n")}
              onChange={(value) => setLineList("projects", index, "bullets", value)}
              multiline
              rows={3}
            />
            <Toggle
              label="Use automatic bullets"
              checked={project.autoBullets}
              onChange={(value) => setListItem("projects", index, "autoBullets", value)}
            />
          </div>
        ))}
        <button
          className="add-btn"
          type="button"
          onClick={() =>
            addItem("projects", {
              name: "New Project",
              type: "Project Type",
              autoBullets: false,
              bullets: ["Project result or responsibility."]
            })
          }
        >
          Add Project
        </button>
      </div>

      <SectionRow icon="EX" title="Experience" action="+" />
      <div className="editor-list">
        {resume.experience.map((job, index) => (
          <div className="editor-card" key={`${job.role}-${index}`}>
            <div className="card-actions">
              <button className="delete-btn" type="button" onClick={() => removeItem("experience", index)}>
                Delete
              </button>
            </div>
            <div className="panel-grid">
              <Field label="Role" value={job.role} onChange={(value) => setListItem("experience", index, "role", value)} />
              <Field label="Date" value={job.date} onChange={(value) => setListItem("experience", index, "date", value)} />
              <Field label="Company" value={job.company} onChange={(value) => setListItem("experience", index, "company", value)} />
            </div>
            <Field
              label="Experience bullets, one per line"
              value={job.bullets.join("\n")}
              onChange={(value) => setLineList("experience", index, "bullets", value)}
              multiline
              rows={4}
            />
            <Toggle
              label="Use automatic bullets"
              checked={job.autoBullets}
              onChange={(value) => setListItem("experience", index, "autoBullets", value)}
            />
          </div>
        ))}
        <button
          className="add-btn"
          type="button"
          onClick={() =>
            addItem("experience", {
              role: "New Role",
              company: "Company",
              date: "Date",
              autoBullets: false,
              bullets: ["Responsibility or impact."]
            })
          }
        >
          Add Experience
        </button>
      </div>

      <SectionRow icon="ED" title="Education" action="+" />
      <div className="editor-list">
        {resume.education.map((item, index) => (
          <div className="editor-card" key={`${item.degree}-${index}`}>
            <div className="card-actions">
              <button className="delete-btn" type="button" onClick={() => removeItem("education", index)}>
                Delete
              </button>
            </div>
            <div className="panel-grid">
              <Field label="Degree" value={item.degree} onChange={(value) => setListItem("education", index, "degree", value)} />
              <Field label="Date" value={item.date} onChange={(value) => setListItem("education", index, "date", value)} />
              <Field label="School" value={item.school} onChange={(value) => setListItem("education", index, "school", value)} />
            </div>
          </div>
        ))}
        <button
          className="add-btn"
          type="button"
          onClick={() => addItem("education", { degree: "New Degree", school: "School", date: "Date" })}
        >
          Add Education
        </button>
      </div>

      <SectionRow icon="AW" title="Awards & Honors" action="+" />
      <div className="editor-list">
        {resume.awards.map((award, index) => (
          <div className="editor-card" key={`${award.name}-${index}`}>
            <div className="card-actions">
              <button className="delete-btn" type="button" onClick={() => removeItem("awards", index)}>
                Delete
              </button>
            </div>
            <div className="panel-grid">
              <Field label="Award" value={award.name} onChange={(value) => setListItem("awards", index, "name", value)} />
              <Field label="Date" value={award.date} onChange={(value) => setListItem("awards", index, "date", value)} />
              <Field label="Issuer" value={award.issuer} onChange={(value) => setListItem("awards", index, "issuer", value)} />
            </div>
          </div>
        ))}
        <button
          className="add-btn"
          type="button"
          onClick={() => addItem("awards", { name: "New Award", issuer: "Issuer", date: "Date" })}
        >
          Add Award
        </button>
      </div>

      <SectionRow icon="RF" title="Reference" action="+" />
      <div className="editor-list">
        <div className="editor-card">
          <Field label="Name" value={resume.reference.name} onChange={(value) => setReference("name", value)} />
          <Field label="Role" value={resume.reference.role} onChange={(value) => setReference("role", value)} />
          <Field label="Email" value={resume.reference.email} onChange={(value) => setReference("email", value)} />
        </div>
      </div>
    </aside>
  );
}

function CoverLetterEditor({ coverLetter, setCoverLetter }) {
  const [downloadStatus, setDownloadStatus] = useState("");

  const setPersonal = (key, value) => {
    setCoverLetter((current) => ({
      ...current,
      personal: {
        ...current.personal,
        [key]: value
      }
    }));
  };

  const setField = (key, value) => {
    setCoverLetter((current) => ({ ...current, [key]: value }));
  };

  const downloadPdf = async () => {
    setDownloadStatus("Generating...");

    try {
      const response = await fetch("/api/cover-letter-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coverLetter)
      });

      if (!response.ok) {
        throw new Error("PDF generation failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Suresh_Lama_Cover_Letter.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setDownloadStatus("Downloaded");
    } catch (error) {
      setDownloadStatus("Run npm run serve for direct download");
    }
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(coverLetter, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Suresh_Lama_Cover_Letter.json";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadStatus("JSON downloaded");
  };

  return (
    <aside className="editor">
      <div className="editor-head">
        <h2>Cover Letter</h2>
        <div className="download-actions">
          <button className="download-btn secondary" type="button" onClick={downloadJson}>
            JSON
          </button>
          <button className="download-btn" type="button" onClick={downloadPdf}>
            PDF
          </button>
        </div>
      </div>
      {downloadStatus ? <p className="download-status">{downloadStatus}</p> : null}

      <SectionRow icon="PD" title="Personal Details" action=">" />
      <div className="panel-grid">
        <Field label="Name" value={coverLetter.personal.name} onChange={(value) => setPersonal("name", value)} />
        <Field label="Location" value={coverLetter.personal.location} onChange={(value) => setPersonal("location", value)} />
        <Field label="Phone" value={coverLetter.personal.phone} onChange={(value) => setPersonal("phone", value)} />
        <Field label="Email" value={coverLetter.personal.email} onChange={(value) => setPersonal("email", value)} />
      </div>

      <SectionRow icon="CL" title="Letter Content" action=">" />
      <Field label="Greeting" value={coverLetter.greeting} onChange={(value) => setField("greeting", value)} />
      <Field
        label="Body paragraphs, one paragraph per blank line"
        value={coverLetter.body.join("\n\n")}
        onChange={(value) => setField("body", value.split(/\n\s*\n/))}
        multiline
        rows={18}
      />
      <div className="panel-grid">
        <Field label="Closing" value={coverLetter.closing} onChange={(value) => setField("closing", value)} />
        <Field label="Signature" value={coverLetter.signature} onChange={(value) => setField("signature", value)} />
      </div>
    </aside>
  );
}

function ResumePreview({ resume }) {
  return (
    <main className="preview-wrap">
      <article className="paper" id="resume-preview">
        <header className="resume-header">
          <div>
            <h1>{resume.personal.name}</h1>
          </div>
          <ul className="contact">
            <li><span aria-hidden="true">☎</span> <a href={`tel:${resume.personal.phone}`}>{resume.personal.phone}</a></li>
            <li><span aria-hidden="true">✉</span> <a href={`mailto:${resume.personal.email}`}>{resume.personal.email}</a></li>
            <li><span aria-hidden="true">in</span> <a href={linkedinUrl(resume.personal.linkedin)} target="_blank" rel="noreferrer">{resume.personal.linkedin}</a></li>
            <li><span aria-hidden="true">🌐</span> <a href={externalUrl(resume.personal.website)} target="_blank" rel="noreferrer">{resume.personal.website}</a></li>
            <li><span aria-hidden="true">📍</span> {resume.personal.location}</li>
          </ul>
        </header>

        <ResumeSection title="Summary">
          <p>{resume.summary}</p>
        </ResumeSection>

        <ResumeSection title="Core Skills">
          <div className="core-skills">
            {resume.coreSkills.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <TextLines lines={group.skills} autoBullets={group.autoBullets} />
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Projects">
          {resume.projects.map((project) => (
            <div className="resume-item" key={project.name}>
              <div className="item-head">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>
              </div>
              <TextLines lines={project.bullets} autoBullets={project.autoBullets} />
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Experience">
          {resume.experience.map((job) => (
            <div className="resume-item" key={`${job.role}-${job.company}`}>
              <div className="item-head">
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                </div>
                <span>{job.date}</span>
              </div>
              <TextLines lines={job.bullets} autoBullets={job.autoBullets} />
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Education">
          {resume.education.map((item) => (
            <div className="resume-item" key={item.degree}>
              <div className="item-head">
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Awards & Honors">
          {resume.awards.map((award) => (
            <div className="resume-item" key={award.name}>
              <div className="item-head">
                <div>
                  <h3>{award.name}</h3>
                  <p>{award.issuer}</p>
                </div>
                <span>{award.date}</span>
              </div>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Reference">
          <div className="resume-item reference-block">
            <h3>{resume.reference.name}</h3>
            <p>{resume.reference.role}</p>
            <p><a href={`mailto:${resume.reference.email}`}>{resume.reference.email}</a></p>
          </div>
        </ResumeSection>
      </article>
    </main>
  );
}

function CoverLetterPreview({ coverLetter }) {
  const paragraphs = coverLetter.body.filter((paragraph) => paragraph.trim());

  return (
    <main className="preview-wrap">
      <article className="paper cover-paper" id="cover-letter-preview">
        <header className="letter-header">
          <h1>{coverLetter.personal.name}</h1>
          <p>{coverLetter.personal.location}</p>
          <p>{coverLetter.personal.phone}</p>
          <p><a href={`mailto:${coverLetter.personal.email}`}>{coverLetter.personal.email}</a></p>
        </header>

        <section className="letter-body">
          <p>{coverLetter.greeting}</p>
          {paragraphs.map((paragraph, index) => (
            <p key={`${paragraph}-${index}`}>{paragraph}</p>
          ))}
          <p>{coverLetter.closing}</p>
          <p>{coverLetter.signature}</p>
        </section>
      </article>
    </main>
  );
}

function ResumeSection({ title, children }) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [resume, setResume] = useState(initialResume);
  const [coverLetter, setCoverLetter] = useState(initialCoverLetter);
  const [mode, setMode] = useState("resume");

  return (
    <div>
      <nav className="mode-tabs" aria-label="Document type">
        <button className={mode === "resume" ? "active" : ""} type="button" onClick={() => setMode("resume")}>
          Resume
        </button>
        <button className={mode === "cover" ? "active" : ""} type="button" onClick={() => setMode("cover")}>
          Cover Letter
        </button>
      </nav>
      <div className="app">
        {mode === "resume" ? (
          <>
            <ResumePreview resume={resume} />
            <Editor resume={resume} setResume={setResume} />
          </>
        ) : (
          <>
            <CoverLetterPreview coverLetter={coverLetter} />
            <CoverLetterEditor coverLetter={coverLetter} setCoverLetter={setCoverLetter} />
          </>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
