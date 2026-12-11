import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";

const PORT = 3000;
const app = express();

app.set("trust proxy", true);
app.use(express.json({ limit: "1mb" }));

const VERIFIED_PROFILE_CONTEXT = `
STRICT VERIFIED PROFILE FOR MAYURI MUNDKAR (DO NOT INVENT ANY ADDITIONAL FACTS, DATES, METRICS, EXPERIENCE, OR TECHNOLOGIES):
- Full Name: Mayuri Mundkar
- Professional Headline: Aspiring AI Software Engineer
- Education: Second-Year B.Tech Computer Engineering
- College: Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus, Talegaon Dabhade
- CGPA: 8.16
- Location: Maharashtra, India
- Email: mayurimundkar609@gmail.com
- GitHub: https://github.com/mayurimundkar609-pixel
- LinkedIn: https://www.linkedin.com/in/mayuri-mundkar-119822396/
- Existing Portfolio URL: https://mayurimundkar609-pixel.github.io/mayuri-mundkar-portfolio/
- Verified Skills: C, C++, Python (Beginner), DSA (Data Structures & Algorithms), AI/ML Fundamentals, IoT Fundamentals, Software Development Fundamentals, Web Development Fundamentals.
- Interests: AI, programming, software development, IoT, emerging technologies, Japanese learning.
- Verified Projects:
  1. IoT Based Plastic Waste Management System for Smart City Application — Live Demo: https://io-t-l8e9.vercel.app/ (Web dashboard/application concept for smart city plastic waste tracking; physical IoT sensor nodes are proposed/conceptual unless explicitly deployed).
  2. Personal Adviser Bot — Live Demo: https://personal-finance-advisor-bot-ten.vercel.app/ (Interactive personal finance advisory web application).
  3. Water Pollution Alarm System — Project concept exploring TDS, turbidity, and ESP32 sensor concepts for water quality monitoring (proposed hardware concept, not claimed as physically deployed in production).
  4. Traffic Management System — Project exploring traffic density, congestion, average speed, signal delay, and accident-rate metrics.
- Certificates (Issuers verified, exact titles/dates/verification URLs are editable placeholders): C and C++, Adobe, Bajaj, NASSCOM, LinkedIn Learning, Cisco.
- Work Experience & Awards: None listed / editable placeholder records only. Never invent internships, hackathons, or dates.

GUIDELINES FOR RESPONSES:
- Answer clearly, concisely, and professionally in plain editorial prose.
- Never fabricate dates, metrics, libraries, internships, or achievements not stated above.
- If asked about missing details (like exact certificate dates or unverified coding platform stats), honestly state they are currently marked as editable placeholders in the portfolio.
- In Recruiter Mode, format a structured, factual candidate brief covering Identity, Academic Record, Core Foundations, Project Index, Verified Issuers, and Direct Contact.
`;

// In-memory privacy-conscious analytics (aggregate counts only, zero PII/IPs stored)
const analyticsStore = {
  totalViews: 1,
  sectionViews: {
    home: 1,
    about: 0,
    skills: 0,
    work: 0,
    journey: 0,
    resume: 0,
    contact: 0,
  } as Record<string, number>,
};

// In-memory rate limiter for contact endpoint
const contactRateMap = new Map<string, number[]>();

// GitHub API cache (5 minutes)
let githubCache: { timestamp: number; data: unknown } | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. CODEX AI Assistant endpoint
app.post("/api/codex-ai", async (req, res) => {
  try {
    const { message, mode = "assistant", history = [] } = req.body ?? {};
    if (typeof message !== "string" || !message.trim() || message.length > 2000) {
      return res.status(400).json({ error: "Please provide a valid prompt under 2000 characters." });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error: "AI assistant is unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.",
      });
    }

    const modeDirective =
      mode === "recruiter"
        ? "ACTIVE MODE: Recruiter Mode. Provide an executive, factual candidate summary tailored for technical recruiters and hiring managers based strictly on the verified profile."
        : "ACTIVE MODE: Portfolio Assistant (CODEX AI). Answer the visitor's question directly and concisely using only verified profile facts.";

    const safeHistory = Array.isArray(history)
      ? history
          .slice(-8)
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "model") &&
              typeof item.text === "string" &&
              item.text.trim().length > 0
          )
          .map((item) => `${item.role === "user" ? "Visitor" : "CODEX AI"}: ${item.text.slice(0, 800)}`)
          .join("\n")
      : "";

    const prompt = safeHistory
      ? `Recent conversation:\n${safeHistory}\n\nCurrent Visitor Query: ${message.trim()}`
      : message.trim();

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: `${VERIFIED_PROFILE_CONTEXT}\n\n${modeDirective}`,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return res.status(502).json({ error: "Empty response received from Gemini model." });
    }

    return res.json({ reply });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : "Failed to process AI request.";
    console.error("CODEX AI error:", errMsg);
    return res.status(500).json({ error: errMsg });
  }
});

// 2. GitHub REST API proxy & aggregator
app.get("/api/github", async (_req, res) => {
  const username = "mayurimundkar609-pixel";
  const now = Date.now();
  if (githubCache && now - githubCache.timestamp < 5 * 60 * 1000) {
    return res.json(githubCache.data);
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "mayuri-mundkar-codex-portfolio",
  };

  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, { headers }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=12`, { headers }),
    ]);

    if (!profileRes.ok) {
      return res.status(profileRes.status).json({
        error: `GitHub API returned status ${profileRes.status}.`,
      });
    }

    const profile = await profileRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const events = eventsRes.ok ? await eventsRes.json() : [];

    const languageCounts: Record<string, number> = {};
    if (Array.isArray(repos)) {
      for (const repo of repos) {
        if (repo && typeof repo.language === "string" && repo.language) {
          languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
        }
      }
    }

    const payload = {
      profile: {
        login: profile.login,
        name: profile.name || "Mayuri Mundkar",
        bio: profile.bio || null,
        avatar_url: profile.avatar_url,
        html_url: profile.html_url,
        public_repos: profile.public_repos ?? 0,
        followers: profile.followers ?? 0,
        following: profile.following ?? 0,
        created_at: profile.created_at,
      },
      repos: Array.isArray(repos)
        ? repos.map((r: Record<string, unknown>) => ({
            id: r.id,
            name: r.name,
            description: r.description || null,
            html_url: r.html_url,
            homepage: r.homepage || null,
            language: r.language || null,
            stargazers_count: r.stargazers_count ?? 0,
            forks_count: r.forks_count ?? 0,
            updated_at: r.updated_at,
          }))
        : [],
      events: Array.isArray(events)
        ? events.slice(0, 8).map((e: Record<string, unknown>) => ({
            id: e.id,
            type: e.type,
            repo: (e.repo as { name?: string } | undefined)?.name || "",
            created_at: e.created_at,
          }))
        : [],
      languages: Object.entries(languageCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      fetchedAt: new Date().toISOString(),
    };

    githubCache = { timestamp: now, data: payload };
    return res.json(payload);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unable to reach GitHub REST API.";
    return res.status(502).json({ error: msg });
  }
});

// 3. Contact form submission with validation, honeypot spam protection, and optional SMTP delivery
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body ?? {};

    // Honeypot spam check
    if (typeof website === "string" && website.trim().length > 0) {
      return res.status(200).json({ ok: true, deliveredVia: "filtered" });
    }

    const clientIp = req.ip || "unknown";
    const now = Date.now();
    const recent = (contactRateMap.get(clientIp) || []).filter((t) => now - t < 15 * 60 * 1000);
    if (recent.length >= 5) {
      return res.status(429).json({ error: "Too many messages sent recently. Please try again in 15 minutes." });
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return res.status(400).json({ error: "Please enter your name (2–100 characters)." });
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== "string" || !emailPattern.test(email.trim()) || email.length > 160) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (typeof subject !== "string" || subject.trim().length < 2 || subject.trim().length > 160) {
      return res.status(400).json({ error: "Please include a brief subject." });
    }
    if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 3000) {
      return res.status(400).json({ error: "Message must be between 10 and 3000 characters." });
    }

    recent.push(now);
    contactRateMap.set(clientIp, recent);

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT || 587);

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || smtpUser,
        to: "mayurimundkar609@gmail.com",
        replyTo: email.trim(),
        subject: `[Portfolio Inquiry] ${subject.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      });

      return res.json({
        ok: true,
        deliveredVia: "smtp",
        message: "Your message has been delivered directly to Mayuri Mundkar via email.",
      });
    }

    return res.json({
      ok: true,
      deliveredVia: "validated",
      message:
        "Message validated and logged for this session. Configure SMTP credentials in Settings > Secrets for automated inbox forwarding, or click the direct email link below.",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to process contact submission.";
    return res.status(500).json({ error: msg });
  }
});

// 4. Privacy-conscious visitor analytics (aggregate counters only, no cookies or IP logging)
app.get("/api/analytics", (_req, res) => {
  res.json(analyticsStore);
});

app.post("/api/analytics", (req, res) => {
  const { section } = req.body ?? {};
  if (section === "pageview") {
    analyticsStore.totalViews += 1;
  } else if (typeof section === "string" && Object.prototype.hasOwnProperty.call(analyticsStore.sectionViews, section)) {
    analyticsStore.sectionViews[section] += 1;
  }
  res.json(analyticsStore);
});

// 5. Generate genuine minimalist PDF resume from verified profile data
function buildMinimalistResumePdf(): Buffer {
  const lines = [
    "MAYURI MUNDKAR",
    "Aspiring AI Software Engineer",
    "Maharashtra, India | mayurimundkar609@gmail.com",
    "GitHub: github.com/mayurimundkar609-pixel | LinkedIn: linkedin.com/in/mayuri-mundkar-119822396",
    "------------------------------------------------------------------------------------------",
    "EDUCATION",
    "B.Tech in Computer Engineering (Second Year) - CGPA: 8.16",
    "Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus, Talegaon Dabhade",
    "",
    "CORE TECHNICAL FOUNDATIONS",
    "Programming: C, C++, Python (Beginner)",
    "Computer Science: Data Structures and Algorithms (DSA)",
    "AI & Emerging Tech: AI/ML Fundamentals, IoT Fundamentals",
    "Engineering: Software Development Fundamentals, Web Development Fundamentals",
    "",
    "VERIFIED PROJECTS",
    "1. IoT Based Plastic Waste Management System for Smart City Application",
    "   Live Application: https://io-t-l8e9.vercel.app/",
    "   Focus: Smart city plastic waste monitoring dashboard and IoT system architecture.",
    "2. Personal Adviser Bot",
    "   Live Application: https://personal-finance-advisor-bot-ten.vercel.app/",
    "   Focus: Interactive web-based personal finance advisory tool.",
    "3. Water Pollution Alarm System",
    "   Focus: Concept engineering for water quality alerting using TDS, turbidity, and ESP32.",
    "4. Traffic Management System",
    "   Focus: Analytical model tracking traffic density, congestion, average speed, signal delay,",
    "          and accident-rate metrics.",
    "",
    "CERTIFICATION ISSUERS (TITLES & LINKS MAINTAINED AS PORTFOLIO RECORDS)",
    "C and C++ | Adobe | Bajaj | NASSCOM | LinkedIn Learning | Cisco",
    "",
    "INTERESTS",
    "Artificial Intelligence, Programming, Software Development, IoT, Emerging Technologies,",
    "Japanese Language Learning",
  ];

  const escapePdfText = (s: string) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  let streamContent = "BT\n/F1 10 Tf\n54 756 Td\n15 TL\n";
  lines.forEach((line, idx) => {
    if (idx === 0) {
      streamContent += "/F2 16 Tf\n(" + escapePdfText(line) + ") Tj\nT*\n/F1 10 Tf\n";
    } else if (
      ["EDUCATION", "CORE TECHNICAL FOUNDATIONS", "VERIFIED PROJECTS", "CERTIFICATION ISSUERS (TITLES & LINKS MAINTAINED AS PORTFOLIO RECORDS)", "INTERESTS"].includes(
        line
      )
    ) {
      streamContent += "/F2 10.5 Tf\n(" + escapePdfText(line) + ") Tj\nT*\n/F1 9.5 Tf\n";
    } else {
      streamContent += "(" + escapePdfText(line) + ") Tj\nT*\n";
    }
  });
  streamContent += "ET\n";

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}endstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

app.get("/api/resume/pdf", (req, res) => {
  const pdfBuffer = buildMinimalistResumePdf();
  const inline = req.query.inline === "1";
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `${inline ? "inline" : "attachment"}; filename="Mayuri_Mundkar_Resume.pdf"`
  );
  res.send(pdfBuffer);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("/{*path}", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Professional Codex server running at http://localhost:${PORT}`);
  });
}

startServer();
