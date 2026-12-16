import { test } from "node:test";
import assert from "node:assert/strict";
import { upcomingConcerts, channelUrl } from "../src/programme.js";

test("Concerts are ordered by instant and exclude past, incomplete and unconfirmed listings", () => {
  const event = {
    city: "Test city",
    venue: "Test hall",
    confirmed: true,
    startsAt: "2026-12-20T20:00:00+05:30",
  };
  const earlier = { ...event, startsAt: "2026-12-20T12:00:00Z" };
  const entries = [
    event,
    { ...event, confirmed: false },
    { ...event, venue: "" },
    { ...event, city: "" },
    { ...event, startsAt: "invalid" },
    { ...event, startsAt: "2026-12-19T10:00:00Z" },
    earlier,
  ];
  assert.deepEqual(
    upcomingConcerts(entries, Date.parse("2026-12-20T00:00:00Z")),
    [earlier, event],
  );
  assert.deepEqual(
    upcomingConcerts(entries, Date.parse("2026-12-20T15:00:00Z")),
    [],
  );
});

test("Unconfigured channels stay local and malformed phone numbers are rejected", () => {
  const empty = {
    whatsAppDigits: "invalid",
    email: "",
    instagramUrl: "",
    youtubeUrl: "",
  };
  for (const name of ["WhatsApp", "Email", "Instagram", "YouTube"])
    assert.ok(!channelUrl(name, "Example", empty));
});

test("Approved business and email links encode the exact enquiry as one message", () => {
  const example = { whatsAppDigits: "12025550123", email: "demo@example.org" };
  const text = "Enquiry for a baithak & discussion\nDate? 12/12\nसंगीत";
  const link = new URL(channelUrl("WhatsApp", text, example));
  assert.equal(link.origin + link.pathname, "https://wa.me/12025550123");
  assert.equal(link.searchParams.get("text"), text);
  const email = new URL(channelUrl("Email", text, example));
  assert.equal(email.searchParams.get("body"), text);
});
