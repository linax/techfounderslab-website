import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isYouTubeShortProbe } from "./youtube-short.ts";

describe("isYouTubeShortProbe", () => {
  it("trata un 200 en /shorts como Short", () => {
    assert.equal(isYouTubeShortProbe(200, null), true);
  });

  it("trata la redirección a /watch como video largo o en vivo", () => {
    assert.equal(isYouTubeShortProbe(303, "https://www.youtube.com/watch?v=_cdyPmqTrYg"), false);
    assert.equal(isYouTubeShortProbe(302, "https://www.youtube.com/watch?v=abc&pp=0gcJ"), false);
  });

  it("trata una redirección que sigue en /shorts como Short", () => {
    assert.equal(isYouTubeShortProbe(301, "https://www.youtube.com/shorts/147c-xG4ADY"), true);
  });

  it("no clasifica un error de red o un 404", () => {
    assert.equal(isYouTubeShortProbe(404, null), null);
    assert.equal(isYouTubeShortProbe(0, null), null);
  });
});
