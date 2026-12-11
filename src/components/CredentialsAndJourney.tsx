import { useState, useEffect, type ChangeEvent } from "react";
import { ArrowUpRight, Check, Edit3, ExternalLink, GitFork, Star, Upload } from "lucide-react";
import {
  INITIAL_CERTIFICATES,
  INITIAL_CODING_PROFILES,
  JOURNEY_MILESTONES,
  VERIFIED_PROFILE,
  type CertificateRecord,
  type CodingProfileItem,
} from "../data/portfolioData";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: string;
  created_at: string;
}

interface GitHubPayload {
  profile: {
    login: string;
    name: string;
    bio: string | null;
    html_url: string;
    public_repos: number;
    followers: number;
    following: number;
  };
  repos: GitHubRepo[];
  events: GitHubEvent[];
  languages: { name: string; count: number }[];
  fetchedAt: string;
}

const CERTS_STORAGE_KEY = "codex_certificates_v1";
const CODING_STORAGE_KEY = "codex_coding_profiles_v1";

function sanitizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export default function CredentialsAndJourney() {
  // Editable Certificates State
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() => {
    try {
      const saved = localStorage.getItem(CERTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return INITIAL_CERTIFICATES;
  });
  const [certPreviews, setCertPreviews] = useState<Record<string, string>>({});
  const [editingCertId, setEditingCertId] = useState<string | null>(null);

  // Editable Coding Profiles State
  const [codingProfiles, setCodingProfiles] = useState<CodingProfileItem[]>(() => {
    try {
      const saved = localStorage.getItem(CODING_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return INITIAL_CODING_PROFILES;
  });
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);

  // GitHub Live API State
  const [ghData, setGhData] = useState<GitHubPayload | null>(null);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(certificates));
    } catch {
      // Ignore storage error
    }
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem(CODING_STORAGE_KEY, JSON.stringify(codingProfiles));
    } catch {
      // Ignore storage error
    }
  }, [codingProfiles]);

  useEffect(() => {
    let active = true;
    async function loadGithub() {
      setGhLoading(true);
      setGhError(null);
      try {
        const res = await fetch("/api/github");
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || `GitHub fetch error (${res.status})`);
        }
        if (active) setGhData(json);
      } catch (err: unknown) {
        if (active) {
          setGhError(err instanceof Error ? err.message : "Unable to load GitHub data.");
        }
      } finally {
        if (active) setGhLoading(false);
      }
    }
    loadGithub();
    return () => {
      active = false;
    };
  }, []);

  const updateCert = (id: string, field: keyof CertificateRecord, value: string) => {
    setCertificates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value, isPlaceholder: false } : c))
    );
  };

  const handleCertImageUpload = (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const objectUrl = URL.createObjectURL(file);
    setCertPreviews((prev) => ({ ...prev, [id]: objectUrl }));
  };

  const updateCodingProfile = (id: string, field: keyof CodingProfileItem, value: string) => {
    setCodingProfiles((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              [field]: value,
              isVerified: field === "url" ? Boolean(sanitizeUrl(value)) : p.isVerified,
            }
          : p
      )
    );
  };

  return (
    <>
      {/* CERTIFICATES GALLERY */}
      <section
        id="certificates"
        className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] py-16 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                07. Verified Issuers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                Certificates &amp; Credentials
              </h2>
            </div>
            <p className="text-sm text-[#666666] dark:text-[#A1A19E] max-w-md">
              Exact titles, dates, credential IDs, verification links, and preview scans remain editable placeholders until verified records are attached.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => {
              const isEditing = editingCertId === cert.id;
              const safeVerifyUrl = sanitizeUrl(cert.verificationUrl);
              const previewImg = certPreviews[cert.id];

              return (
                <article
                  key={cert.id}
                  className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Preview Surface or Clean Typographic Frame */}
                    <div className="aspect-[16/9] border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] overflow-hidden flex flex-col items-center justify-center p-4 text-center">
                      {previewImg ? (
                        <img
                          src={previewImg}
                          alt={`${cert.issuer} certificate preview`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="space-y-1">
                          <span className="font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
                            {cert.issuer}
                          </span>
                          <span className="block font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                            Preview Placeholder
                          </span>
                        </div>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="space-y-2.5 text-xs">
                        <input
                          type="text"
                          value={cert.title}
                          onChange={(e) => updateCert(cert.id, "title", e.target.value)}
                          placeholder="Exact Certificate Title"
                          className="w-full px-3 py-2 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={cert.date}
                            onChange={(e) => updateCert(cert.id, "date", e.target.value)}
                            placeholder="Issue Date"
                            className="w-full px-3 py-2 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                          />
                          <input
                            type="text"
                            value={cert.credentialId}
                            onChange={(e) => updateCert(cert.id, "credentialId", e.target.value)}
                            placeholder="Credential ID"
                            className="w-full px-3 py-2 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                          />
                        </div>
                        <input
                          type="url"
                          value={cert.verificationUrl}
                          onChange={(e) => updateCert(cert.id, "verificationUrl", e.target.value)}
                          placeholder="https:// verification URL"
                          className="w-full px-3 py-2 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <label className="inline-flex items-center gap-2 px-3 py-2 border border-[#E5E5E5] dark:border-[#2A2A2A] cursor-pointer hover:border-[#111111]">
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Attach Preview Image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleCertImageUpload(cert.id, e)}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                          <span>{cert.issuer}</span>
                          <span>{cert.date}</span>
                        </div>
                        <h3 className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
                          {cert.title}
                        </h3>
                        <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                          Credential ID: {cert.credentialId}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center justify-between gap-3">
                    {safeVerifyUrl ? (
                      <a
                        href={safeVerifyUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                        Verification URL Pending
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditingCertId(isEditing ? null : cert.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] cursor-pointer"
                    >
                      {isEditing ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Done</span>
                        </>
                      ) : (
                        <>
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNICAL JOURNEY */}
      <section id="journey" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6 space-y-2">
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
              08. Progression
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
              Technical Journey
            </h2>
          </div>

          <ol className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A] border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
            {JOURNEY_MILESTONES.map((step) => (
              <li
                key={step.phase}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 font-mono-label text-sm text-[#3157D5] dark:text-[#5C7EF2] tabular-nums">
                  Stage {step.phase}
                </span>
                <h3 className="md:col-span-4 font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
                  {step.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                  {step.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GITHUB REST API & CODING PROFILES */}
      <section
        id="profiles"
        className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] py-16 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                09. Open Source &amp; Practice
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                GitHub &amp; Coding Profiles
              </h2>
            </div>
            <a
              href={VERIFIED_PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline whitespace-nowrap shrink-0"
            >
              <span>github.com/mayurimundkar609-pixel</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Live GitHub Panel */}
          <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] p-6 sm:p-8 space-y-8">
            {ghLoading && (
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                Fetching live repository data from GitHub REST API...
              </p>
            )}

            {ghError && !ghLoading && (
              <div className="space-y-2">
                <p className="text-sm text-[#111111] dark:text-[#F4F4F2]">
                  Unable to retrieve live GitHub metadata right now ({ghError}).
                </p>
                <a
                  href={VERIFIED_PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                >
                  <span>Visit GitHub profile directly</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {ghData && !ghLoading && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
                  <div>
                    <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                      Public Repositories
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      {ghData.profile.public_repos}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                      Followers / Following
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      {ghData.profile.followers} / {ghData.profile.following}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                      Detected Languages
                    </p>
                    <p className="mt-1 text-sm text-[#111111] dark:text-[#F4F4F2]">
                      {ghData.languages.length > 0
                        ? ghData.languages.map((l) => `${l.name} (${l.count})`).join(" · ")
                        : "None detected across public repos"}
                    </p>
                  </div>
                </div>

                {/* Repositories Grid */}
                <div className="space-y-4">
                  <h3 className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
                    Public Repositories
                  </h3>
                  {ghData.repos.length === 0 ? (
                    <p className="text-sm text-[#666666] dark:text-[#A1A19E]">
                      No public repositories found on this account yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {ghData.repos.map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#3157D5] dark:hover:border-[#5C7EF2] transition-colors flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2] truncate">
                                {repo.name}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#666666]" aria-hidden="true" />
                            </div>
                            <p className="text-xs text-[#666666] dark:text-[#A1A19E] line-clamp-2">
                              {repo.description || "Repository without public description."}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 text-[11px] font-mono-label text-[#666666] dark:text-[#A1A19E] tabular-nums">
                            <span>{repo.language || "Unclassified"}</span>
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3 h-3" aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3 h-3" aria-hidden="true" />
                              {repo.forks_count}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Public Activity */}
                <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#2A2A2A] space-y-3">
                  <h3 className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
                    Recent Public Activity
                  </h3>
                  {ghData.events.length === 0 ? (
                    <p className="text-sm text-[#666666] dark:text-[#A1A19E]">
                      No recent public GitHub events available in the current API window.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
                      {ghData.events.map((ev) => (
                        <li
                          key={ev.id}
                          className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-label"
                        >
                          <span className="text-[#111111] dark:text-[#F4F4F2]">
                            {ev.type} · {ev.repo}
                          </span>
                          <span className="text-[#666666] dark:text-[#A1A19E] tabular-nums">
                            {new Date(ev.created_at).toLocaleDateString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Understated Coding Profile Panels (Editable Placeholders) */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
              Competitive &amp; AI Coding Profiles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {codingProfiles.map((cp) => {
                const isEditing = editingProfileId === cp.id;
                const safeUrl = sanitizeUrl(cp.url);

                return (
                  <div
                    key={cp.id}
                    className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] p-5 flex flex-col justify-between gap-4"
                  >
                    {isEditing ? (
                      <div className="space-y-2.5 text-xs">
                        <p className="font-display text-sm font-semibold">{cp.platform}</p>
                        <input
                          type="text"
                          value={cp.handle}
                          onChange={(e) => updateCodingProfile(cp.id, "handle", e.target.value)}
                          placeholder="Username / Handle"
                          className="w-full px-2.5 py-1.5 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <input
                          type="url"
                          value={cp.url}
                          onChange={(e) => updateCodingProfile(cp.id, "url", e.target.value)}
                          placeholder="https:// profile link"
                          className="w-full px-2.5 py-1.5 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingProfileId(null)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] cursor-pointer"
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Save</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
                              {cp.platform}
                            </span>
                            <button
                              type="button"
                              onClick={() => setEditingProfileId(cp.id)}
                              aria-label={`Edit ${cp.platform} profile`}
                              className="text-[#666666] hover:text-[#111111] dark:hover:text-[#F4F4F2] cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E] truncate">
                            {cp.handle}
                          </p>
                          <p className="text-xs text-[#666666] dark:text-[#A1A19E] leading-relaxed">
                            {cp.summary}
                          </p>
                        </div>

                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline"
                          >
                            <span>Open Profile</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                            Link Placeholder
                          </span>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
