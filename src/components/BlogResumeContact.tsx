import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  Download,
  FileText,
  Printer,
  Send,
  Upload,
  X,
} from "lucide-react";
import {
  EDITORIAL_NOTES,
  PROJECTS,
  SKILL_CATEGORIES,
  VERIFIED_PROFILE,
  type EditorialNote,
} from "../data/portfolioData";

export default function BlogResumeContact() {
  // Technical Blog / Learning Notes modal state
  const [selectedNote, setSelectedNote] = useState<EditorialNote | null>(null);

  // Resume Viewer & Custom PDF upload state
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [customPdfUrl, setCustomPdfUrl] = useState<string | null>(null);
  const [customPdfName, setCustomPdfName] = useState<string | null>(null);

  // Contact Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot spam trap
  const [submitting, setSubmitting] = useState(false);
  const [formResult, setFormResult] = useState<{
    ok: boolean;
    text: string;
    deliveredVia?: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNote(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleResumeUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== "application/pdf") return;
    const url = URL.createObjectURL(file);
    setCustomPdfUrl(url);
    setCustomPdfName(file.name);
    setShowPdfViewer(true);
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormResult(null);

    if (name.trim().length < 2) {
      setFormResult({ ok: false, text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormResult({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    if (subject.trim().length < 2) {
      setFormResult({ ok: false, text: "Please enter a subject." });
      return;
    }
    if (message.trim().length < 10) {
      setFormResult({ ok: false, text: "Message should be at least 10 characters." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Unable to send message.");
      }
      setFormResult({
        ok: true,
        text: json.message || "Your inquiry has been submitted.",
        deliveredVia: json.deliveredVia,
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      setFormResult({
        ok: false,
        text: err instanceof Error ? err.message : "Failed to submit contact form.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const activePdfSrc = customPdfUrl || "/api/resume/pdf?inline=1";

  return (
    <>
      {/* TECHNICAL BLOG / BUILD LOGS & LEARNING NOTES */}
      <section id="notes" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24 no-print">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                10. Engineering Notebook
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                Build Logs &amp; Learning Notes
              </h2>
            </div>
            <p className="text-sm text-[#666666] dark:text-[#A1A19E] max-w-md">
              Reflective technical notes grounded strictly in documented projects and foundational coursework—no fabricated published articles.
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A] border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
            {EDITORIAL_NOTES.map((note) => (
              <article
                key={note.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
              >
                <div className="lg:col-span-3 flex items-center gap-2 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                  <span>{note.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{note.readingTime}</span>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
                    {note.title}
                  </h3>
                  <p className="text-sm text-[#666666] dark:text-[#A1A19E] leading-relaxed">
                    {note.intro}
                  </p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedNote(note)}
                    className="text-xs font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Read Note →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs overflow-y-auto p-4 sm:p-8"
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="max-w-[740px] mx-auto bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A] p-6 sm:p-10 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-4">
              <div className="flex items-center gap-2 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                <span>{selectedNote.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedNote.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedNote.readingTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNote(null)}
                aria-label="Close note"
                className="p-1.5 border border-[#E5E5E5] dark:border-[#2A2A2A] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <h3 id="note-modal-title" className="font-display text-2xl font-semibold text-balance">
              {selectedNote.title}
            </h3>

            <div className="space-y-4 text-base leading-relaxed text-[#666666] dark:text-[#A1A19E]">
              {selectedNote.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MINIMALIST RESUME SECTION */}
      <section
        id="resume"
        className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] py-16 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6 no-print">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                11. Curriculum Vitae
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                Resume
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPdfViewer((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] hover:border-[#111111] dark:hover:border-[#F4F4F2] cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showPdfViewer ? "Show Editorial Sheet" : "Open PDF Viewer"}</span>
              </button>

              <a
                href={customPdfUrl || "/api/resume/pdf"}
                download={customPdfName || "Mayuri_Mundkar_Resume.pdf"}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] hover:border-[#111111] dark:hover:border-[#F4F4F2] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Resume</span>
              </button>

              <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-dashed border-[#666666] dark:border-[#A1A19E] hover:border-[#3157D5] cursor-pointer whitespace-nowrap shrink-0">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{customPdfName ? "Replace PDF" : "Upload Custom PDF"}</span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {showPdfViewer ? (
            <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] p-4 space-y-3 no-print">
              <div className="flex items-center justify-between text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                <span>
                  {customPdfName
                    ? `Previewing Uploaded File: ${customPdfName}`
                    : "Generated Verified Resume PDF (/api/resume/pdf)"}
                </span>
                {customPdfUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomPdfUrl(null);
                      setCustomPdfName(null);
                    }}
                    className="text-[#3157D5] hover:underline cursor-pointer"
                  >
                    Revert to Generated PDF
                  </button>
                )}
              </div>
              <iframe
                title="Mayuri Mundkar Resume PDF Viewer"
                src={activePdfSrc}
                className="w-full h-[640px] border border-[#E5E5E5] dark:border-[#2A2A2A]"
              />
            </div>
          ) : (
            /* Printable Editorial Resume Sheet */
            <div className="print-resume-sheet border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] p-8 sm:p-12 max-w-[920px] mx-auto space-y-8">
              <header className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {VERIFIED_PROFILE.name}
                  </h3>
                  <p className="text-sm text-[#666666] dark:text-[#A1A19E]">
                    {VERIFIED_PROFILE.headline} · {VERIFIED_PROFILE.location}
                  </p>
                </div>
                <div className="text-xs font-mono-label text-[#666666] dark:text-[#A1A19E] sm:text-right space-y-0.5">
                  <p>{VERIFIED_PROFILE.email}</p>
                  <p>github.com/mayurimundkar609-pixel</p>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-4 space-y-6">
                  <section className="space-y-2">
                    <h4 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                      Education
                    </h4>
                    <p className="font-display text-sm font-semibold">
                      B.Tech Computer Engineering
                    </p>
                    <p className="text-xs text-[#666666] dark:text-[#A1A19E]">
                      Second Year · CGPA {VERIFIED_PROFILE.cgpa}
                    </p>
                    <p className="text-xs text-[#666666] dark:text-[#A1A19E]">
                      {VERIFIED_PROFILE.college}
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h4 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                      Technical Skills
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[#111111] dark:text-[#F4F4F2]">
                      {SKILL_CATEGORIES.map((cat) => (
                        <li key={cat.category}>
                          <span className="font-semibold">{cat.category}:</span>{" "}
                          <span className="text-[#666666] dark:text-[#A1A19E]">
                            {cat.items.map((i) => `${i.name} (${i.level})`).join(", ")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h4 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                      Certificate Issuers
                    </h4>
                    <p className="text-xs text-[#666666] dark:text-[#A1A19E]">
                      C and C++ · Adobe · Bajaj · NASSCOM · LinkedIn Learning · Cisco
                    </p>
                  </section>
                </div>

                <div className="md:col-span-8 space-y-6">
                  <section className="space-y-4">
                    <h4 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                      Verified Projects
                    </h4>
                    <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
                      {PROJECTS.map((p) => (
                        <div key={p.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="font-display text-sm font-semibold">{p.title}</h5>
                            <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                              {p.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#666666] dark:text-[#A1A19E] leading-relaxed">
                            {p.shortDescription}
                          </p>
                          {p.demoUrl && (
                            <p className="font-mono-label text-[11px] text-[#3157D5] dark:text-[#5C7EF2]">
                              {p.demoUrl}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-1.5 pt-4 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
                    <h4 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                      Interests
                    </h4>
                    <p className="text-xs text-[#666666] dark:text-[#A1A19E]">
                      {VERIFIED_PROFILE.interests.join(" · ")}
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24 no-print">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Verified Contact Directory */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                12. Correspondence
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                Contact
              </h2>
              <p className="text-sm sm:text-base text-[#666666] dark:text-[#A1A19E] leading-relaxed">
                Open to academic collaborations, AI software engineering mentorship, and internship inquiries.
              </p>
            </div>

            <dl className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A] border-t border-b border-[#E5E5E5] dark:border-[#2A2A2A] text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${VERIFIED_PROFILE.email}`}
                    className="font-medium text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2]"
                  >
                    {VERIFIED_PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">LinkedIn</dt>
                <dd>
                  <a
                    href={VERIFIED_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                  >
                    <span>Verified Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">GitHub</dt>
                <dd>
                  <a
                    href={VERIFIED_PROFILE.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                  >
                    <span>@mayurimundkar609-pixel</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Archive Site</dt>
                <dd>
                  <a
                    href={VERIFIED_PROFILE.portfolio}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                  >
                    <span>GitHub Pages Portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">WhatsApp</dt>
                <dd className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                  Placeholder (Not Listed Publicly)
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Other Platforms</dt>
                <dd className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                  Placeholder (Link on Request)
                </dd>
              </div>
            </dl>
          </div>

          {/* Validated Contact Form with Spam Protection */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] p-6 sm:p-8 space-y-5"
            >
              {/* Hidden Honeypot Field for Bot Filtering */}
              <div className="sr-only" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:border-[#3157D5] dark:focus:border-[#5C7EF2]"
                  />
                </label>

                <label className="block space-y-1.5 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:border-[#3157D5] dark:focus:border-[#5C7EF2]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                <span>Subject</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship inquiry, project collaboration, or question"
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:border-[#3157D5] dark:focus:border-[#5C7EF2]"
                />
              </label>

              <label className="block space-y-1.5 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                <span>Message</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:border-[#3157D5] dark:focus:border-[#5C7EF2]"
                />
              </label>

              {formResult && (
                <div
                  role="status"
                  className={`p-3.5 text-xs border ${
                    formResult.ok
                      ? "border-[#3157D5] bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2]"
                      : "border-[#B91C1C] bg-white dark:bg-[#101010] text-[#B91C1C] dark:text-[#F87171]"
                  }`}
                >
                  <p>{formResult.text}</p>
                  {formResult.ok && formResult.deliveredVia !== "smtp" && (
                    <a
                      href={`mailto:${VERIFIED_PROFILE.email}`}
                      className="inline-block mt-1.5 font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                    >
                      Open direct email client →
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                  Protected by server validation &amp; spam filtering
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
