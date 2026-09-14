import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type Lead = {
  id: string;
  name: string;
  email: string;
  company?: string;
  country?: string;
  phone?: string;
  service: string;
  message: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const file = path.join(dataDir, "leads.json");

function ensure() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify({ leads: [] }, null, 2));
}

function load(): Lead[] {
  ensure();
  try {
    const j = JSON.parse(fs.readFileSync(file, "utf-8"));
    return Array.isArray(j.leads) ? j.leads : [];
  } catch {
    return [];
  }
}

function save(leads: Lead[]) {
  ensure();
  fs.writeFileSync(file, JSON.stringify({ leads }, null, 2));
}

export async function GET() {
  const leads = load().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 100);
  return NextResponse.json(leads);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, company, country, phone, service, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, message required" }, { status: 400 });
  }
  const lead: Lead = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: String(name).trim(),
    email: String(email).trim(),
    company: company ? String(company).trim() : undefined,
    country: country ? String(country).trim() : undefined,
    phone: phone ? String(phone).trim() : undefined,
    service: String(service || "Bookkeeping").trim(),
    message: String(message).trim(),
    createdAt: new Date().toISOString(),
  };
  const leads = load();
  leads.unshift(lead);
  save(leads.slice(0, 500));

  // Alert recipient - updated as per owner request
  const ALERT_EMAIL = "amanjain09032002@gmail.com";
  // In production, send email via Resend/SendGrid/Nodemailer to ALERT_EMAIL
  // For now, log to console (visible in `next dev` logs) for email notification simulation
  console.log(`✉️ New Client Base lead for ${ALERT_EMAIL}:`, lead);

  return NextResponse.json({ ok: true, lead }, { status: 201 });
}
