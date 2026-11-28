import { Resend } from "resend";

const TOPICS = ["Full-stack app", "API / Backend", "Database optimisation", "AI integration", "Hiring / Job offer", "Other"];
const PRIORITIES = ["Urgent", "In the next few weeks", "No rush"];

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.RESEND_FROM ?? "Portfolio Contact <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const priority = PRIORITIES.includes(str(body.priority, 50)) ? str(body.priority, 50) : "Not specified";
  const topic = str(body.topic, 50);
  const message = str(body.message, 5000);

  if (!name) return Response.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!TOPICS.includes(topic)) return Response.json({ error: "Please choose what you need help with." }, { status: 400 });
  if (message.length < 10) return Response.json({ error: "Please add a short message (at least 10 characters)." }, { status: 400 });
  if (body.consent !== true) return Response.json({ error: "Please agree to be contacted about your enquiry." }, { status: 400 });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Timeline", priority],
    ["Topic", topic],
  ];

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#050816;padding:32px;color:#e8ecff">
    <div style="max-width:560px;margin:0 auto;background:#0a1029;border:1px solid #1e2a5a;border-radius:16px;padding:28px">
      <p style="margin:0 0 4px;color:#22d3ee;font-size:12px;letter-spacing:3px;text-transform:uppercase">New portfolio enquiry</p>
      <h1 style="margin:0 0 20px;font-size:22px;color:#fff">${esc(topic)} — ${esc(name)}</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 0;color:#a5b0d6;width:110px;vertical-align:top">${k}</td><td style="padding:8px 0;color:#fff">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 8px;color:#a5b0d6;font-size:14px">Message</p>
      <div style="white-space:pre-wrap;line-height:1.6;font-size:15px;color:#fff;background:#050816;border-radius:12px;padding:16px">${esc(message)}</div>
      <p style="margin:20px 0 0;color:#a5b0d6;font-size:12px">Reply to this email to answer ${esc(name)} directly.</p>
    </div>
  </div>`;

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", message].join("\n");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `New enquiry: ${topic} — ${name}`,
    html,
    text,
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json({ error: "Sorry, your message couldn't be sent. Please email me directly." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
