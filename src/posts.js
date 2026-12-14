import { parse as parseYaml } from "yaml";

// posts/*.md 파일을 전부 문자열로 불러온다. 파일 이름(확장자 제외)이 주소가 된다
const files = import.meta.glob("../posts/*.md", { query: "?raw", import: "default", eager: true });

const FILE_RE = /([^/]+)\.md$/;
const FRONT_MATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

function parseFrontMatter(raw) {
  const match = raw.match(FRONT_MATTER_RE);
  if (!match) return { data: {}, body: raw };
  return { data: parseYaml(match[1]) ?? {}, body: raw.slice(match[0].length) };
}

// front matter의 date는 정렬에만 쓰고 화면에는 보여주지 않는다
function toTime(value) {
  if (value == null) return null;
  if (value instanceof Date) return value.getTime();
  const time = Date.parse(String(value).trim().replace(" ", "T"));
  return Number.isNaN(time) ? null : time;
}

// 작성일 최신순, 작성일이 없는 글은 뒤로 보낸다
function compare(a, b) {
  if (a.time !== b.time) {
    if (a.time == null) return 1;
    if (b.time == null) return -1;
    return b.time - a.time;
  }
  return (Number(b.problem) || 0) - (Number(a.problem) || 0) || a.slug.localeCompare(b.slug);
}

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.match(FILE_RE)?.[1];
    if (!slug) return null;
    const { data, body } = parseFrontMatter(raw);
    // 문제 번호만 있으면 백준으로 본다. 다른 곳이면 platform/link를 적는다
    const platform = data.platform ?? (data.problem != null ? "BOJ" : null);
    const link =
      data.link ??
      (platform === "BOJ" && data.problem != null ? `https://www.acmicpc.net/problem/${data.problem}` : null);
    return {
      slug,
      time: toTime(data.date),
      title: data.title ?? slug,
      problem: data.problem,
      platform,
      link,
      source: [platform, data.problem].filter((v) => v != null && v !== "").join(" ") || null,
      tier: data.tier,
      tags: data.tags == null ? [] : [].concat(data.tags),
      summary: data.summary,
      body,
    };
  })
  .filter(Boolean)
  .sort(compare);

export function findPost(slug) {
  return posts.find((post) => post.slug === slug);
}
