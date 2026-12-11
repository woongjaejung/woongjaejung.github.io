import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
const copy = read("../assets/story/copy.json");
const content = read("../data/content.json");
const reposRaw = read("../data/repos.json");
const repos = Array.isArray(reposRaw) ? reposRaw : reposRaw.repos;

// One copy key per scene, in story order (S1..S6), and the text fields each scene shows.
const SCENE_KEYS = {
  cover: ["title", "line"],
  research: ["headline", "body", "body2", "cta"],
  field: ["headline", "body", "body2"],
  rag: ["headline", "body", "body2", "cta"],
  ai: ["headline", "body", "cta"],
  finale: ["headline", "body", "email"],
};

const strings = (node) => {
  if (typeof node === "string") return [node];
  if (Array.isArray(node)) return node.flatMap(strings);
  if (node && typeof node === "object") return Object.values(node).flatMap(strings);
  return [];
};

test("copy.json has all six scene keys with non-empty en and ko", () => {
  assert.equal(Object.keys(SCENE_KEYS).length, 6);
  for (const [scene, fields] of Object.entries(SCENE_KEYS)) {
    assert.ok(copy[scene], `missing scene key ${scene}`);
    for (const f of fields) {
      const v = copy[scene][f];
      assert.ok(v, `${scene}.${f} missing`);
      for (const l of ["en", "ko"]) assert.ok(typeof v[l] === "string" && v[l].trim(), `${scene}.${f}.${l} empty`);
    }
  }
});

test("story copy keeps the rules: no em or en dashes, no numbering", () => {
  for (const s of strings(copy)) {
    assert.doesNotMatch(s, /[\u2013\u2014]/, `dash in: ${s}`);
    assert.doesNotMatch(s, /^\s*(\d+[.)]|[①-⑳])\s/, `numbering in: ${s}`);
  }
});

test("rag copy is the approved wording", () => {
  assert.equal(copy.rag.headline.en, "AI that answers with its sources");
  assert.equal(copy.rag.headline.ko, "근거를 붙여 답하는 AI");
  assert.equal(copy.rag.body.en, "FieldRAG v3 is a RAG prototype that answers with its sources and declines to answer when the documents do not support one.");
  assert.equal(copy.rag.body.ko, "FieldRAG v3는 출처와 함께 답하고, 근거가 없으면 답하지 않는 RAG 시제품입니다.");
  assert.equal(copy.rag.body2.en, "It is built on synthetic documents and measured on a 100-question evaluation set.");
  assert.equal(copy.rag.body2.ko, "합성 데이터로 만들었고, 100문항 평가 세트로 측정합니다.");
  assert.equal(copy.rag.cta.en, "See the repository");
  assert.equal(copy.rag.cta.ko, "저장소 보기");
});

test("rag claims are backed by the fieldrag-v3 evidence facts in content.json", () => {
  const ev = content.repo_overrides?.["fieldrag-v3"]?.evidence;
  assert.ok(ev, "repo_overrides.fieldrag-v3.evidence missing");
  assert.match(ev.source, /^https:\/\/github\.com\/woongjaejung\/fieldrag-v3/);
  assert.match(ev.checked, /^\d{4}-\d{2}-\d{2}$/);
  const evEn = ev.facts.map((f) => f.en).join(" ").toLowerCase();
  const evKo = ev.facts.map((f) => f.ko).join(" ");
  const ragEn = `${copy.rag.body.en} ${copy.rag.body2.en}`.toLowerCase();
  const ragKo = `${copy.rag.body.ko} ${copy.rag.body2.ko}`;
  // [term in the rag copy, term that must appear in the evidence facts]
  const en = [["100", "100"], ["synthetic", "synthetic"], ["sources", "citations"], ["decline", "refusal"]];
  const ko = [["100", "100"], ["합성", "합성"], ["출처", "인용"], ["답하지 않", "답하지 않"]];
  for (const [inCopy, inEv] of en) {
    assert.ok(ragEn.includes(inCopy), `rag en lacks "${inCopy}"`);
    assert.ok(evEn.includes(inEv), `evidence en lacks "${inEv}" (backs "${inCopy}")`);
  }
  for (const [inCopy, inEv] of ko) {
    assert.ok(ragKo.includes(inCopy), `rag ko lacks "${inCopy}"`);
    assert.ok(evKo.includes(inEv), `evidence ko lacks "${inEv}" (backs "${inCopy}")`);
  }
  // literal checks the brief names: these exact words sit in the evidence sentences too
  for (const w of ["100", "synthetic"]) assert.ok(evEn.includes(w), w);
  for (const w of ["100", "합성", "답하지 않"]) assert.ok(evKo.includes(w), w);
});

test("fieldrag-v3 is in repos.json and the rag button points at it", () => {
  assert.equal(copy.rag.repo, "fieldrag-v3");
  const r = repos.find((x) => x.name === "fieldrag-v3");
  assert.ok(r, "fieldrag-v3 missing from data/repos.json");
  assert.match(r.html_url, /^https:\/\/github\.com\/.+\/fieldrag-v3$/);
  // the link is read at runtime, never hardcoded in the page or the copy
  const html = readFileSync(new URL("../story.html", import.meta.url), "utf8");
  assert.ok(!html.includes(r.html_url), "story.html hardcodes the repo URL");
  assert.ok(!strings(copy).includes(r.html_url), "copy.json hardcodes the repo URL");
});
