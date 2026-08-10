import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("publishes production metadata and social sharing details", async () => {
  const layout = await read("../app/layout.tsx");

  assert.match(layout, /metadataBase:\s*new URL\("https:\/\/wedah-co-advocates\.annakwaach\.chatgpt\.site"\)/);
  assert.match(layout, /Anne A\. Wedah & Co Advocates/);
  assert.match(layout, /openGraph:/);
  assert.match(layout, /twitter:/);
  assert.doesNotMatch(layout, /localhost/);
});

test("keeps every public practice route statically discoverable", async () => {
  const [data, practicePage] = await Promise.all([
    read("../app/expertise-data.ts"),
    read("../app/expertise/[slug]/page.tsx"),
  ]);

  for (const slug of [
    "succession-family-law",
    "property-conveyancing",
    "litigation-dispute-resolution",
    "commercial-business-law",
  ]) {
    assert.match(data, new RegExp(`slug:\\s*"${slug}"`));
  }
  assert.match(practicePage, /generateStaticParams/);
});

test("keeps usable demo social links without page-jump placeholders", async () => {
  const footer = await read("../app/components/SiteFooter.tsx");
  assert.doesNotMatch(footer, /href=["']#["']/);
  assert.match(footer, /https:\/\/www\.facebook\.com\//);
  assert.match(footer, /https:\/\/www\.instagram\.com\//);
  assert.match(footer, /https:\/\/www\.linkedin\.com\//);
  assert.match(footer, /https:\/\/x\.com\//);
  assert.match(footer, /DesignPhox/);
  assert.match(footer, /This website is a DesignPhox demonstration created to showcase modern website design for Kenyan law firms\./);
});
