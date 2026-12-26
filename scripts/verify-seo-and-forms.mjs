import assert from "node:assert/strict";

const BASE = "http://127.0.0.1:3000";

async function run() {
  // 1. Homepage HTML meta check
  const homeRes = await fetch(`${BASE}/`);
  assert.equal(homeRes.status, 200, "GET / should return 200");
  const homeHtml = await homeRes.text();
  assert.ok(
    homeHtml.includes('rel="canonical" href="https://ddisacademy.com"'),
    "Homepage canonical must be https://ddisacademy.com"
  );
  assert.ok(
    homeHtml.includes('property="og:url" content="https://ddisacademy.com"'),
    "Homepage og:url must be https://ddisacademy.com"
  );
  assert.ok(
    homeHtml.includes('property="og:image" content="https://ddisacademy.com/api/og"'),
    "Homepage og:image must be https://ddisacademy.com/api/og"
  );
  assert.ok(
    homeHtml.includes('name="twitter:image" content="https://ddisacademy.com/api/og"'),
    "Homepage twitter:image must be https://ddisacademy.com/api/og"
  );
  assert.ok(!homeHtml.includes("vercel.app"), "Homepage HTML must not leak vercel.app");

  // 2. Sitemap XML check
  const smRes = await fetch(`${BASE}/sitemap.xml`);
  assert.equal(smRes.status, 200, "GET /sitemap.xml should return 200");
  const smXml = await smRes.text();
  assert.ok(smXml.includes("<loc>https://ddisacademy.com</loc>"), "Sitemap must include official homepage");
  assert.ok(!smXml.includes("vercel.app"), "Sitemap must NOT contain vercel.app URLs");
  assert.ok(!smXml.includes("localhost"), "Sitemap must NOT contain localhost URLs");

  // 3. Robots.txt check
  const robRes = await fetch(`${BASE}/robots.txt`);
  assert.equal(robRes.status, 200, "GET /robots.txt should return 200");
  const robTxt = await robRes.text();
  assert.ok(
    robTxt.includes("Sitemap: https://ddisacademy.com/sitemap.xml"),
    "robots.txt must point to official sitemap"
  );

  // 4. Malformed /& and /%26 redirect check
  const ampRes = await fetch(`${BASE}/&`, { redirect: "manual" });
  assert.ok(
    [301, 308].includes(ampRes.status),
    `GET /& should permanently redirect (got ${ampRes.status})`
  );
  const encAmpRes = await fetch(`${BASE}/%26`, { redirect: "manual" });
  assert.ok(
    [301, 308].includes(encAmpRes.status),
    `GET /%26 should permanently redirect (got ${encAmpRes.status})`
  );

  // 5. Auth & utility noindex check
  const loginHtml = await (await fetch(`${BASE}/login`)).text();
  assert.ok(
    loginHtml.toLowerCase().includes("noindex"),
    "/login must emit noindex robots meta"
  );
  const thankHtml = await (await fetch(`${BASE}/thank-you`)).text();
  assert.ok(
    thankHtml.toLowerCase().includes("noindex"),
    "/thank-you must emit noindex robots meta"
  );

  // 6. OG image endpoint check
  const ogRes = await fetch(`${BASE}/api/og`);
  assert.equal(ogRes.status, 200, "GET /api/og should return 200");
  assert.ok(
    (ogRes.headers.get("content-type") || "").includes("image/png"),
    "/api/og should return image/png"
  );

  // 7. Lead form API check (formatted +91 phone & invalid phone)
  const goodLead = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "SEO Verification Test",
      phone: "+91 75440 65425",
      email: "test@ddisacademy.com",
      course: "AI-Powered Digital Marketing Master",
      source: "VERIFICATION_TEST",
    }),
  });
  assert.equal(goodLead.status, 200, "Valid formatted +91 phone lead should return 200");

  const badLead = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A", phone: "123" }),
  });
  assert.equal(badLead.status, 400, "Invalid lead payload should return 400");

  console.log("ALL 7 LIVE SEO, REDIRECT, ROBOTS, OG & FORM CHECKS PASSED!");
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
