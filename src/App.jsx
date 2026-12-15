import { useEffect, useMemo, useRef, useState } from "react";
import { posts, findPost } from "./posts.js";
import { renderMarkdown } from "./markdown.js";

const SITE_NAME = "jynoh00";
const SITE_SUFFIX = ".algorithm";
const SITE_TITLE = SITE_NAME + SITE_SUFFIX;
const SITE_MOTTO = "Per aspera ad astra";
const SITE_DESC = "코딩 테스트 문제 풀이 기록 블로그";
const PAGE_SIZE = 5;

// 글을 보고 목록으로 돌아왔을 때 불러온 개수를 유지한다
let rememberedCount = PAGE_SIZE;

// GitHub Pages에서 새로고침해도 404가 나지 않도록 해시 라우팅을 쓴다 (#/posts/slug)
function useHashPath() {
  const read = () => window.location.hash.replace(/^#/, "") || "/";
  const [path, setPath] = useState(read);

  useEffect(() => {
    const onChange = () => {
      setPath(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return path;
}

export default function App() {
  const path = useHashPath();
  const slug = path.match(/^\/posts\/([^/]+)\/?$/)?.[1];
  const post = slug ? findPost(decodeURIComponent(slug)) : null;

  useEffect(() => {
    document.title = post
      ? `${post.problem ? `${post.problem} ` : ""}${post.title} · ${SITE_TITLE}`
      : SITE_TITLE;
  }, [post]);

  return (
    <div className="wrap">
      <header className="site-header">
        <a className="brand" href="#/">
          <img className="brand-logo" src="./favicon.svg" alt="" />
          <span className="brand-text">
            <span className="brand-name">
              {SITE_NAME}
              <span className="brand-suffix">{SITE_SUFFIX}</span>
            </span>
            <span className="brand-motto">{SITE_MOTTO}</span>
            <span className="brand-desc">{SITE_DESC}</span>
          </span>
        </a>
      </header>

      <main>
        {!slug && <PostList />}
        {slug && post && <PostPage post={post} />}
        {slug && !post && <NotFound />}
      </main>
    </div>
  );
}

function PostList() {
  const [count, setCount] = useState(() => Math.min(rememberedCount, posts.length));
  const sentinel = useRef(null);
  const hasMore = count < posts.length;

  useEffect(() => {
    rememberedCount = count;
  }, [count]);

  // 바닥 근처(240px 이내)에 오면 5개씩 더 불러온다. 불러온 직후에도 한 번 더 확인해서
  // 화면이 아직 덜 찼으면 이어서 불러온다
  useEffect(() => {
    if (!hasMore) return;
    let requested = false; // 한 번 렌더링할 때 5개씩만 늘린다
    const check = () => {
      const el = sentinel.current;
      if (!requested && el && el.getBoundingClientRect().top < window.innerHeight + 240) {
        requested = true;
        setCount((c) => Math.min(c + PAGE_SIZE, posts.length));
      }
    };
    const frame = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [count, hasMore]);

  if (posts.length === 0) return <p className="empty">아직 적어둔 풀이가 없어요.</p>;

  return (
    <>
      <ul className="post-list">
        {posts.slice(0, count).map((post) => {
          // 첫 번째 태그가 대표 태그로 배지에 들어가고, 나머지는 아래 작은 글씨로 보인다
          const [mainTag, ...restTags] = post.tags;
          const meta = [post.source, post.tier, ...restTags].filter(Boolean).join(" · ");
          return (
            <li key={post.slug}>
              <a className="post-card" href={`#/posts/${post.slug}`}>
                {mainTag && (
                  <span className={`tag-badge ${badgeSize(String(mainTag))}`}>{mainTag}</span>
                )}
                <span className="card-body">
                  <span className="card-title">{post.title}</span>
                  {post.summary && <span className="card-summary">{post.summary}</span>}
                  {meta && <span className="card-meta">{meta}</span>}
                </span>
                <span className="arrow" aria-hidden="true">›</span>
              </a>
            </li>
          );
        })}
      </ul>

      {hasMore && (
        <div className="loader" ref={sentinel} aria-label="글을 더 불러오는 중">
          <span />
          <span />
          <span />
        </div>
      )}
    </>
  );
}

// 배지 폭은 고정이라 태그 길이에 따라 글자 크기를 줄인다 (한글은 영문 2자 폭으로 센다)
function badgeSize(tag) {
  const width = [...tag].reduce((sum, ch) => sum + (/[ㄱ-힣]/.test(ch) ? 2 : 1), 0);
  if (width <= 4) return "is-short";
  if (width <= 7) return "is-medium";
  return "is-long";
}

function PostPage({ post }) {
  const html = useMemo(() => renderMarkdown(post.body), [post]);

  return (
    <>
      <article className="paper">
        <div className="post-head">
          <div className="chips">
            {post.source &&
              (post.link ? (
                <a className="chip chip-blue" href={post.link} target="_blank" rel="noopener noreferrer">
                  {post.source}
                </a>
              ) : (
                <span className="chip chip-blue">{post.source}</span>
              ))}
            {post.tier && <span className="chip">{post.tier}</span>}
            {post.tags.map((tag) => (
              <span className="chip" key={tag}>{tag}</span>
            ))}
          </div>
          <h1 className="post-title">{post.title}</h1>
          {post.summary && <p className="post-summary">{post.summary}</p>}
        </div>

        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </article>

      <a className="back" href="#/">← 목록으로</a>
    </>
  );
}

function NotFound() {
  return (
    <>
      <p className="empty">글을 찾을 수 없어요.</p>
      <a className="back" href="#/">← 목록으로</a>
    </>
  );
}
