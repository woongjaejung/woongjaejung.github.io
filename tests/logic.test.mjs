import { test } from "node:test";
import assert from "node:assert/strict";
import {
  resolveInitialLang,
  resolveInitialTheme,
  resolveInitialView,
  translate,
  repoDescription,
  pick,
  capGenes,
  GENES_PER_ROW,
} from "../assets/js/logic.mjs";

test("resolveInitialLang: 저장값 우선", () => {
  assert.equal(resolveInitialLang("ko"), "ko");
  assert.equal(resolveInitialLang("en"), "en");
});

test("resolveInitialLang: 저장값 없으면 영어가 기본", () => {
  assert.equal(resolveInitialLang(null), "en");
  assert.equal(resolveInitialLang(undefined), "en");
  assert.equal(resolveInitialLang("garbage"), "en");
});

test("translate: 키 존재 시 해당 언어", () => {
  const i18n = { hello: { en: "Hello", ko: "안녕하세요" } };
  assert.equal(translate(i18n, "hello", "ko"), "안녕하세요");
});

test("translate: 언어 누락 시 en fallback + 경고", () => {
  const warnings = [];
  const orig = console.warn;
  console.warn = (m) => warnings.push(m);
  try {
    const i18n = { hello: { en: "Hello" } };
    assert.equal(translate(i18n, "hello", "ko"), "Hello");
    assert.equal(translate(i18n, "missing_key", "en"), "missing_key");
    assert.equal(warnings.length, 2);
  } finally {
    console.warn = orig;
  }
});

test("repoDescription: ko 모드에서 override 우선", () => {
  const repo = { name: "fieldrag", description: "RAG assistant" };
  const overrides = { fieldrag: { description_ko: "RAG 어시스턴트" } };
  assert.equal(repoDescription(repo, overrides, "ko"), "RAG 어시스턴트");
  assert.equal(repoDescription(repo, overrides, "en"), "RAG assistant");
  assert.equal(repoDescription(repo, {}, "ko"), "RAG assistant");
  assert.equal(repoDescription({ name: "x", description: "" }, {}, "en"), "");
});

test("pick: 문자열/이중언어/null 처리", () => {
  assert.equal(pick("plain", "ko"), "plain");
  assert.equal(pick({ en: "Univ", ko: "대학교" }, "ko"), "대학교");
  assert.equal(pick({ en: "Univ" }, "ko"), "Univ");
  assert.equal(pick(null, "en"), "");
});

test("resolveInitialTheme: 저장값이 유효하면 그대로", () => {
  assert.equal(resolveInitialTheme("dark"), "dark");
  assert.equal(resolveInitialTheme("light"), "light");
});

test("resolveInitialTheme: 저장값이 없거나 이상하면 다크가 기본", () => {
  assert.equal(resolveInitialTheme(null), "dark");
  assert.equal(resolveInitialTheme(undefined), "dark");
  assert.equal(resolveInitialTheme("garbage"), "dark");
  assert.equal(resolveInitialTheme(""), "dark");
});

test("resolveInitialTheme: fallback argument is used when nothing is stored", () => {
  assert.equal(resolveInitialTheme(null, "light"), "light");
  assert.equal(resolveInitialTheme("dark", "light"), "dark");
  assert.equal(resolveInitialTheme(null), "dark");
});

test("resolveInitialView: query beats storage, storage beats default", () => {
  assert.equal(resolveInitialView(null, ""), "browser");
  assert.equal(resolveInitialView("run", ""), "run");
  assert.equal(resolveInitialView("classic", "?view=browser"), "browser");
  assert.equal(resolveInitialView("garbage", "?view=nope"), "browser");
});

const mk = (n) => Array.from({ length: n }, (_, i) => ({ name: `r${i + 1}` })); // r1이 가장 최근
const names = (a) => a.map((g) => g.name);

test("capGenes: GENES_PER_ROW는 6", () => {
  assert.equal(GENES_PER_ROW, 6);
});

test("capGenes: max 이하면 그대로, hidden 비어 있고 입력 불변", () => {
  const genes = mk(6);
  const snapshot = JSON.stringify(genes);
  const { shown, hidden } = capGenes(genes, ["r6"]);
  assert.deepEqual(names(shown), names(genes));
  assert.deepEqual(hidden, []);
  assert.notEqual(shown, genes);
  assert.equal(JSON.stringify(genes), snapshot);
});

test("capGenes: featured 없이 9개면 앞 6개 shown, 뒤 3개 hidden (순서 유지)", () => {
  const { shown, hidden } = capGenes(mk(9));
  assert.deepEqual(names(shown), ["r1", "r2", "r3", "r4", "r5", "r6"]);
  assert.deepEqual(names(hidden), ["r7", "r8", "r9"]);
});

test("capGenes: 오래된 featured도 shown에 포함되고 shown은 입력 순서, 밀려난 최신 순번이 hidden", () => {
  const genes = mk(9);
  const snapshot = JSON.stringify(genes);
  const { shown, hidden } = capGenes(genes, ["r9"]);
  assert.deepEqual(names(shown), ["r1", "r2", "r3", "r4", "r5", "r9"]);
  assert.deepEqual(names(hidden), ["r6", "r7", "r8"]);
  assert.equal(JSON.stringify(genes), snapshot);
});

test("capGenes: featured가 max보다 많으면 featured 배열 순서 앞 max개", () => {
  const featured = ["r9", "r8", "r7", "r6", "r5", "r4", "r3"];
  const { shown, hidden } = capGenes(mk(9), featured);
  assert.deepEqual(names(shown), ["r4", "r5", "r6", "r7", "r8", "r9"]);
  assert.deepEqual(names(hidden), ["r1", "r2", "r3"]);
});

test("capGenes: genes에 없는 featured 이름은 무시", () => {
  const { shown, hidden } = capGenes(mk(8), ["nope", "r8"]);
  assert.deepEqual(names(shown), ["r1", "r2", "r3", "r4", "r5", "r8"]);
  assert.deepEqual(names(hidden), ["r6", "r7"]);
});

test("capGenes: featured가 배열이 아니면(undefined/null/문자열) 빈 목록으로 취급", () => {
  for (const f of [undefined, null, "r9"]) {
    const { shown, hidden } = capGenes(mk(9), f);
    assert.deepEqual(names(shown), ["r1", "r2", "r3", "r4", "r5", "r6"]);
    assert.deepEqual(names(hidden), ["r7", "r8", "r9"]);
  }
});
