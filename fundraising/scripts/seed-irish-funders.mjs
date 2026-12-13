import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seed = JSON.parse(fs.readFileSync(path.join(root, "seed_irish_funders.json"), "utf8"));

function quote(value) {
  if (value == null) return "null";
  return `$$${String(value).replace(/\$/g, "")}$$`;
}

function textArray(values) {
  if (!values?.length) return "'{}'";
  return `array[${values.map((value) => quote(value)).join(", ")}]`;
}

const funders = seed.funders
  .map(
    (funder) => `insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  ${quote(funder.id)}, ${quote(funder.name)}, ${quote(funder.kind)}, ${quote(funder.sector)},
  ${quote(funder.archetype)}, ${quote(funder.decision_route)}, ${quote(funder.priority)},
  ${quote(funder.ireland_confidence)}, ${quote(funder.website_url)}, ${funder.last_http_status ?? "null"},
  ${textArray(funder.themes)}, ${textArray(funder.counties)}, ${quote(funder.footprint)},
  ${quote(funder.footprint_url)}, ${quote(funder.recent_hook)}, ${quote(funder.recent_hook_url)},
  ${quote(funder.co_funding_plain)}, ${funder.deadline ? quote(funder.deadline) : "null"},
  ${quote(funder.deadline_note)}, ${quote(funder.budget_note)}, ${textArray(funder.occupied_by)},
  ${funder.default_include}, ${quote(funder.notes)}
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();`,
  )
  .join("\n\n");

const contacts = seed.contacts
  .map(
    (contact) => `insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  ${quote(contact.id)}, ${quote(contact.funder_id)}, ${quote(contact.name)}, ${quote(contact.title)},
  ${quote(contact.email)}, ${quote(contact.confidence)}, ${quote(contact.source_url)},
  ${quote(contact.linkedin_query)}, ${quote(contact.switchboard)}, ${quote(contact.note)}
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;`,
  )
  .join("\n\n");

const doors = seed.occupied_doors
  .map(
    (door) => `insert into public.occupied_doors (corporate_id, locked_with, detail, source_url, last_http_status)
select ${quote(door.corporate_id)}, ${quote(door.locked_with)}, ${quote(door.detail)}, ${quote(door.source_url)}, ${door.last_http_status}
where not exists (
  select 1 from public.occupied_doors
  where corporate_id = ${quote(door.corporate_id)} and locked_with = ${quote(door.locked_with)}
);`,
  )
  .join("\n\n");

const sql = `-- Generated from seed_irish_funders.json. Re-run: npm run seed
${funders}

${contacts}

${doors}
`;

const out = path.join(root, "supabase", "seed.sql");
fs.writeFileSync(out, sql);
console.log(`Wrote ${out} (${seed.funders.length} funders, ${seed.contacts.length} contacts).`);
