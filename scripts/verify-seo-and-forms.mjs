import assert from "node:assert/strict";

const BASE = "http://127.0.0.1:3000";

async function run() {
  // 1. Homepage HTML meta check (official www domain)
  const homeRes = await fetch(`${BASE}/`);
  assert.equal(homeRes.status, 200, "GET / should return 200");
  const homeHtml = await homeRes.text();
  assert.ok(
    homeHtml.includes('rel="canonical" href="https://www.ddisacademy.com"'),
    "Homepage canonical must use https://www.ddisacademy.com"
  );
  assert.ok(
    homeHtml.includes('property="og:url" content="https://www.ddisacademy.com"'),
    "Homepage og:url must use https://www.ddisacademy.com"
  );
  assert.ok(
    homeHtml.includes('property="og:image" content="https://www.ddisacademy.com/api/og"'),
    "Homepage og:image must use https://www.ddisacademy.com/api/og"
  );
  assert.ok(
    homeHtml.includes('name="twitter:image" content="https://www.ddisacademy.com/api/og"'),
    "Homepage twitter:image must use https://www.ddisacademy.com/api/og"
  );
  assert.ok(
    homeHtml.toLowerCase().includes('hreflang="en-in"'),
    "Homepage must emit hreflang=en-IN"
  );
  assert.ok(
    homeHtml.toLowerCase().includes('hreflang="x-default"'),
    "Homepage must emit hreflang=x-default"
  );
  assert.ok(
    homeHtml.includes("https://youtube.com/@ddisacademy?si=hSoegUHYQl00Lgm9") &&
      homeHtml.includes("https://www.instagram.com/ddisacademy?avpt=MWR6M3o3c2xpbXZ4Mw=="),
    "Footer/JSON-LD must include updated YouTube and Instagram URLs"
  );
  const headHtml = homeHtml.slice(
    homeHtml.indexOf("<head>"),
    homeHtml.indexOf("</head>") + 7
  );
  assert.ok(
    headHtml.includes("https://www.googletagmanager.com/gtm.js?id=GTM-TTHGZ9TQ") &&
      headHtml.includes("https://www.googletagmanager.com/gtag/js?id=G-D2GQ5X88PE") &&
      headHtml.includes("gtag('js', new Date())") &&
      headHtml.includes("gtag('config', 'G-D2GQ5X88PE')"),
    "<head> must include Google Tag Manager GTM-TTHGZ9TQ and GA4 G-D2GQ5X88PE snippets"
  );
  assert.ok(
    headHtml.includes('rel="icon"') && headHtml.includes("ddis-icon-32.png?v=2"),
    "<head> must prioritize cache-busted DDIS Academy icon links"
  );
  const favRes = await fetch(`${BASE}/favicon.ico`);
  assert.equal(favRes.status, 200, "GET /favicon.ico should return 200");
  const favBuf = await favRes.arrayBuffer();
  assert.notEqual(favBuf.byteLength, 25931, "favicon.ico must not be the default Next.js starter icon");
  const iconPngRes = await fetch(`${BASE}/ddis-icon-32.png?v=2`);
  assert.equal(iconPngRes.status, 200, "GET /ddis-icon-32.png?v=2 should return 200");
  const appleIconRes = await fetch(`${BASE}/ddis-apple-icon.png?v=2`);
  assert.equal(appleIconRes.status, 200, "GET /ddis-apple-icon.png?v=2 should return 200");
  assert.ok(!homeHtml.includes("vercel.app"), "Homepage HTML must not leak vercel.app");

  // 1a. /llms.txt check
  const llmsRes = await fetch(`${BASE}/llms.txt`);
  assert.equal(llmsRes.status, 200, "GET /llms.txt should return 200");
  assert.ok(
    (llmsRes.headers.get("content-type") || "").includes("text/plain"),
    "/llms.txt must return text/plain"
  );
  const llmsTxt = await llmsRes.text();
  assert.ok(
    llmsTxt.includes("# DDIS Academy") &&
      llmsTxt.includes("https://www.ddisacademy.com/courses"),
    "/llms.txt must contain DDIS Academy info and official URLs"
  );

  // 1b. Public /students route must return 200 OK (not blocked by /student middleware)
  for (const stuRoute of ["/students", "/students/aditya-kumar-patna"]) {
    const stuRes = await fetch(`${BASE}${stuRoute}`, { redirect: "manual" });
    assert.equal(stuRes.status, 200, `${stuRoute} must return 200 OK, not redirect`);
  }

  // 2. Sitemap XML check (only https://www.ddisacademy.com URLs, never non-www/vercel/localhost)
  const smRes = await fetch(`${BASE}/sitemap.xml`);
  assert.equal(smRes.status, 200, "GET /sitemap.xml should return 200");
  const smXml = await smRes.text();
  assert.ok(
    smXml.includes("<loc>https://www.ddisacademy.com</loc>"),
    "Sitemap must include official https://www.ddisacademy.com homepage"
  );
  assert.ok(
    !smXml.includes("https://ddisacademy.com"),
    "Sitemap must NOT contain non-www https://ddisacademy.com URLs"
  );
  assert.ok(!smXml.includes("vercel.app"), "Sitemap must NOT contain vercel.app URLs");
  assert.ok(!smXml.includes("localhost"), "Sitemap must NOT contain localhost URLs");

  // 3. Robots.txt check
  const robRes = await fetch(`${BASE}/robots.txt`);
  assert.equal(robRes.status, 200, "GET /robots.txt should return 200");
  const robTxt = await robRes.text();
  assert.ok(
    robTxt.includes("Sitemap: https://www.ddisacademy.com/sitemap.xml") &&
      robTxt.includes("Allow: /llms.txt") &&
      robTxt.includes("Allow: /api/og"),
    "robots.txt must point to official www sitemap and allow /llms.txt + /api/og"
  );

  // 4. Internal homepage links check across Header Nav, Footer, and Important Pages
  for (const route of [
    "/courses",
    "/about",
    "/placements",
    "/contact",
    "/digital-marketing-course-in-patna",
  ]) {
    const html = await (await fetch(`${BASE}${route}`)).text();
    const homeAnchors = html.match(/<a[^>]+href="\/"[^>]*>/g) || [];
    assert.ok(
      homeAnchors.length >= 4,
      `${route} should have >=4 clickable href="/" links (Header Logo + Nav Home + Breadcrumb Home + Footer + Page CTA), found ${homeAnchors.length}`
    );
    assert.ok(
      html.includes('rel="canonical" href="https://www.ddisacademy.com' + route + '"'),
      `${route} canonical must use https://www.ddisacademy.com${route}`
    );
  }

  // 5. Vercel subdomain & apex non-www redirect + preview noindex checks
  const vercelRes = await fetch(`${BASE}/`, {
    headers: { "x-forwarded-host": "ddisaccedemy.vercel.app" },
    redirect: "manual",
  });
  assert.equal(vercelRes.status, 308, "ddisaccedemy.vercel.app should 308 redirect");
  assert.equal(
    vercelRes.headers.get("location"),
    "https://www.ddisacademy.com/",
    "ddisaccedemy.vercel.app must redirect to https://www.ddisacademy.com/"
  );

  const previewRes = await fetch(`${BASE}/`, {
    headers: { "x-forwarded-host": "ddisaccedemy-git-main-test.vercel.app" },
    redirect: "manual",
  });
  assert.ok(
    (previewRes.headers.get("x-robots-tag") || "").includes("noindex"),
    "Preview *.vercel.app hosts must include X-Robots-Tag: noindex"
  );

  // 6. Malformed /& and /%26 redirect check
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

  // 7. Auth & utility noindex check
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

  // 8. OG image endpoint check
  const ogRes = await fetch(`${BASE}/api/og`);
  assert.equal(ogRes.status, 200, "GET /api/og should return 200");
  assert.ok(
    (ogRes.headers.get("content-type") || "").includes("image/png"),
    "/api/og should return image/png"
  );

  // 9. Lead form API check (formatted +91 phone & invalid phone)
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

  console.log("ALL 9 LIVE WWW CANONICAL, INLINK, SITEMAP, REDIRECT & FORM CHECKS PASSED!");
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
