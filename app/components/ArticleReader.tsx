"use client";

import { useEffect } from "react";
import Link from "next/link";
import ArticleDiagram from "./ArticleDiagram";
import BottomNav from "./BottomNav";
import { ARTICLE_ACTIVITY_DAYS_KEY, ARTICLE_LEARNED_KEY, ARTICLE_LIKED_KEY, ARTICLE_PROGRESS_KEY, ARTICLE_SAVED_KEY, getRelatedArticles, type Article } from "../data/articles";
import useStoredState from "../hooks/useStoredState";

const EMPTY_IDS: string[] = [];
const EMPTY_PROGRESS: Record<string, number> = {};

export default function ArticleReader({ article }: { article: Article }) {
  const [savedIds, setSavedIds] = useStoredState(ARTICLE_SAVED_KEY, EMPTY_IDS);
  const [learnedIds, setLearnedIds] = useStoredState(ARTICLE_LEARNED_KEY, EMPTY_IDS);
  const [, setActivityDays] = useStoredState(ARTICLE_ACTIVITY_DAYS_KEY, EMPTY_IDS);
  const [likedIds, setLikedIds] = useStoredState(ARTICLE_LIKED_KEY, EMPTY_IDS);
  const [progressById, setProgressById] = useStoredState(ARTICLE_PROGRESS_KEY, EMPTY_PROGRESS);
  const progress = progressById[article.id] ?? 0;
  const related = getRelatedArticles(article, 3);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const next = scrollable <= 0 ? 100 : Math.min(100, Math.round((window.scrollY / scrollable) * 100));
        setProgressById((current) => ({ ...current, [article.id]: next }));
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", updateProgress); };
  }, [article.id, setProgressById]);

  const toggleSaved = () => {
    setSavedIds((current) => current.includes(article.id) ? current.filter((id) => id !== article.id) : [...current, article.id]);
  };
  const toggleLearned = () => {
    if (!learnedIds.includes(article.id)) {
      const today = new Date().toISOString().slice(0, 10);
      setActivityDays((current) => current.includes(today) ? current : [...current, today]);
    }
    setLearnedIds((current) => current.includes(article.id) ? current.filter((id) => id !== article.id) : [...current, article.id]);
  };
  const toggleLiked = () => {
    setLikedIds((current) => current.includes(article.id) ? current.filter((id) => id !== article.id) : [...current, article.id]);
  };
  const saved = savedIds.includes(article.id);
  const learned = learnedIds.includes(article.id);
  const liked = likedIds.includes(article.id);

  return <div className="reader-page">
    <div className="reading-progress-track"><span style={{ width: `${progress}%` }}/></div>
    <header className="reader-topbar"><Link className="brand" href="/"><span className="brand-mark"><span/></span><span className="brand-word">PULSE<span className="brand-period">.</span></span></Link><span className="topline">Curiosity, in good company.</span><Link className="reader-back" href="/">← <span>Back to your feed</span></Link></header>
    <main className="reader-layout">
      <article className="reader-article">
        <div className="reader-kicker"><Link href="/">HOME</Link><span>/</span><span>{article.category.toUpperCase()}</span><span>/</span><span>FIELD NOTE</span></div>
        <div className="reader-title-row"><div><span className={`category-tag category-${article.category.toLowerCase().replaceAll(" ", "-")}`}>{article.category}</span><span className="reader-time">{article.minutes} min read</span></div><div className="reader-social-actions"><button className={`like-button ${liked ? "is-liked" : ""}`} onClick={toggleLiked} aria-label={liked ? "Unlike article" : "Like article"} aria-pressed={liked}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 8.7c0 5.1-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.7a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg><span>{liked ? "Liked" : "Like"}</span></button><button className={`article-bookmark reader-bookmark ${saved ? "is-saved" : ""}`} onClick={toggleSaved} aria-label={saved ? "Remove from saved" : "Save article"} aria-pressed={saved}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 4.8A1.8 1.8 0 0 1 8.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8V21l-5.5-3.6L6.5 21V4.8Z"/></svg><span>{saved ? "Saved" : "Save"}</span></button></div></div>
        <h1>{article.title}</h1><p className="reader-deck">{article.intro}</p><div className="reader-byline"><span className="reader-avatar">{article.initials}</span><span>Written by <strong>{article.author}</strong></span><i/> <span>For curious minds</span></div>
        <div className="reader-diagram"><ArticleDiagram article={article} size="reader"/></div>
        <div className="reader-copy"><h2>The idea</h2><p>{article.explanation}</p><aside className="reader-application"><span className="micro-label">OUT IN THE WORLD</span><p>{article.application}</p></aside><div className="reader-takeaway"><span>KEEP THIS IN MIND</span><p>{article.takeaway}</p></div></div>
        <div className="learned-panel"><div><span className="learned-check">{learned ? "✓" : "✦"}</span><div><strong>{learned ? "That idea is in your toolkit." : "Keep this idea close."}</strong><p>{learned ? "You marked this article as learned." : "Mark it learned when you feel ready to carry it with you."}</p></div></div><button className={`learned-button ${learned ? "learned" : ""}`} onClick={toggleLearned} aria-pressed={learned}>{learned ? "✓ Learned" : "Mark learned"}</button></div>
        <div className="reader-sources"><span className="micro-label">FURTHER READING</span>{article.references.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer">{reference.label}<span aria-hidden="true">↗</span></a>)}</div>
        {related.length > 0 && <section className="related-section"><div className="related-head"><div><span className="feed-kicker">KEEP FOLLOWING THE THREAD</span><h2>Related ideas</h2></div><Link href="/">Explore all <span>↗</span></Link></div><div className="related-list">{related.map((item) => <Link className="related-card" key={item.id} href={`/articles/${item.id}`}><span className={`category-tag category-${item.category.toLowerCase().replaceAll(" ", "-")}`}>{item.category}</span><strong>{item.title}</strong><small>{item.minutes} min read <span>↗</span></small></Link>)}</div></section>}
      </article>
      <aside className="reader-side"><div className="reader-progress-card"><span className="streak-label">YOUR READING PROGRESS</span><div className="progress-ring" style={{ "--reading-progress": `${progress}%` } as React.CSSProperties}><strong>{progress}<small>%</small></strong></div><span className="streak-note">A little more each scroll.</span></div><div className="reader-side-note"><span>✳</span><strong>Learn at your own pace.</strong><p>Save an article or mark it learned to build your personal library.</p></div></aside>
    </main>
    <BottomNav active="Home" savedCount={savedIds.length}/>
  </div>;
}
