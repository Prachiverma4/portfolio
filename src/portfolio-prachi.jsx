import React from "react";

export default function App() {
  const handlePrint = () => window.print();

  const resume = {
    name: "Prachi Verma",
    title: "Frontend Engineer",
    contact: {
      email: "pv04052001@gmai.com",
      phone: "(+91) 8810550768",
      location: "India, New Delhi",
      website: "https://prachi-verma-portfolio.app/",
      linkedin: "https://www.linkedin.com/in/prachi-verma-535b92261?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      github: "github.com/PrachiVerma4",
    },
    summary:
    " I am a fresher in Frontend Development with a strong foundation in HTML, CSS, JavaScript, and React. Team player with problem solving skill. I am eager to contribute my skills and enthusiasm to a dynamic development team.",
    skills: [

      "React",
      " HTML & CSS",
      "C",
      "c++",
      "java",
      "python",
    ],
    experience: [
      {
        company: "Aashman Foundation",
        title: " Intership  Frontend Engineer",
        date: " Jan 2023 — April 2023",
        bullets: [
          " Mantaning social meduia handles.",
          "Designed poster using Canva for various events and campaigns.",
        ],
      },
    ],
    education: [
      {
        school: "PDM University",
        degree: "B.Teach- Computer Science and Engineering",
        date: "2019 - 2023",
      }
    ],
  };

  return (
    <div className="app">
      <style>{`
        :root {
          --bg: #f7f8fb;
          --card: #ffffff;
          --muted: #6b7280;
          --accent: #0f62fe;
          --text: #0f172a;
          --max-width: 900px;
        }
        * { box-sizing: border-box; }
        body, .app { margin: 0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; color: var(--text); background: var(--bg); }
        .container { max-width: var(--max-width); margin: 32px auto; padding: 24px; background: var(--card); border-radius: 12px; box-shadow: 0 6px 24px rgba(15,23,42,0.08); }
        .header { display: flex; justify-content: space-between; align-items: start; gap: 16px; }
        .name { font-size: 1.6rem; font-weight: 700; margin: 0; }
        .title { color: var(--muted); margin-top: 4px; font-size: 0.95rem; }
        .contact { text-align: right; color: var(--muted); font-size: 0.9rem; line-height: 1.4; }
        .section { margin-top: 20px; }
        .section h3 { margin: 0 0 8px 0; font-size: 1.05rem; color: var(--accent); }
        .summary { color: var(--text); line-height: 1.5; }
        ul { margin: 8px 0 0 16px; padding: 0; }
        .two-col { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
        .card { background: transparent; }
        .skill-list { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; color: var(--muted); }
        .experience-item { margin-bottom: 12px; }
        .exp-meta { color: var(--muted); font-size: 0.92rem; display:flex; justify-content:space-between; gap:8px; }
        .print-btn { background: var(--accent); color: white; border: none; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-weight: 600; }
        .controls { display:flex; gap:8px; align-items:center; }
        @media (max-width: 880px) {
          .two-col { grid-template-columns: 1fr; }
          .contact { text-align: left; margin-top: 8px; }
        }
        /* Print styles */
        @media print {
          body, .app { background: white; }
          .container { box-shadow: none; border-radius: 0; max-width: 100%; margin: 0; padding: 0; }
          .controls { display: none; }
        }
      `}</style>

      <div className="container" role="main">
        <div className="controls" style={{ justifyContent: "flex-end" }}>
          <button className="print-btn" onClick={handlePrint} aria-label="Print resume">
            Print / Save PDF
          </button>
        </div>

        <header className="header" aria-labelledby="profile-name">
          <div>
            <h1 id="profile-name" className="name">
              {resume.name}
            </h1>
            <div className="title">{resume.title}</div>
          </div>

          <div className="contact" aria-label="Contact">
            <div>{resume.contact.email} • {resume.contact.phone}</div>
            <div>{resume.contact.location}</div>
            <div style={{ marginTop: 6 }}>
              <a href={resume.contact.website} target="_blank" rel="noreferrer">{resume.contact.website}</a> •{" "}
              <a href={"https://" + resume.contact.linkedin} target="_blank" rel="noreferrer">{resume.contact.linkedin}</a>
            </div>
          </div>
        </header>

        <div className="two-col">
          <main>
            <section className="section" aria-labelledby="summary-heading">
              <h3 id="summary-heading">Summary</h3>
              <p className="summary">{resume.summary}</p>
            </section>

            <section className="section" aria-labelledby="experience-heading">
              <h3 id="experience-heading">Experience</h3>
              {resume.experience.map((exp, i) => (
                <div key={i} className="experience-item">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                    <strong>{exp.company}</strong>
                    <span className="exp-meta" aria-hidden>
                      <span>{exp.title}</span>
                      <span style={{ marginLeft: 12 }}>{exp.date}</span>
                    </span>
                  </div>
                  <ul>
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="section" aria-labelledby="education-heading">
              <h3 id="education-heading">Education</h3>
              {resume.education.map((edu, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <strong>{edu.school}</strong>
                    <span className="exp-meta">{edu.date}</span>
                  </div>
                  <div style={{ color: "var(--muted)" }}>{edu.degree}</div>
                </div>
              ))}
            </section>
          </main>

          <aside className="card" aria-labelledby="skills-heading">
            <section className="section">
              <h3 id="skills-heading">Skills</h3>
              <div className="skill-list">
                {resume.skills.map((s, i) => (
                  <div key={i} style={{ paddingRight: 8 }}>{s}</div>
                ))}
              </div>
            </section>

            <section className="section" aria-labelledby="projects-heading">
              <h3 id="projects-heading">Selected Projects</h3>
              <div style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                • Smoke detector and fire alarm <br />
                • Virtual pet<br />
                • Robotic car<br />
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}