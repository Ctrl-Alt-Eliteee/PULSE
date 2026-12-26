"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ArticleCard from "../components/ArticleCard";
import BottomNav from "../components/BottomNav";
import { ARTICLE_ACTIVITY_DAYS_KEY, ARTICLE_LEARNED_KEY, ARTICLE_LIKED_KEY, ARTICLE_PROGRESS_KEY, ARTICLE_SAVED_KEY, articles } from "../data/articles";
import useStoredState from "../hooks/useStoredState";

const EMPTY_IDS: string[] = [];
const EMPTY_PROGRESS: Record<string, number> = {};

export default function SavedPage() {
  const [savedIds, setSavedIds] = useStoredState(ARTICLE_SAVED_KEY, EMPTY_IDS);
  const [learnedIds, setLearnedIds] = useStoredState(ARTICLE_LEARNED_KEY, EMPTY_IDS);
  const [, setActivityDays] = useStoredState(ARTICLE_ACTIVITY_DAYS_KEY, EMPTY_IDS);
  const [likedIds, setLikedIds] = useStoredState(ARTICLE_LIKED_KEY, EMPTY_IDS);
  const [progress] = useStoredState(ARTICLE_PROGRESS_KEY, EMPTY_PROGRESS);
  const [query, setQuery] = useState("");
  const savedArticles = useMemo(() => articles.filter((article) => savedIds.includes(article.id) && `${article.title} ${article.category} ${article.intro}`.toLowerCase().includes(query.trim().toLowerCase())), [savedIds, query]);
  const removeSaved = (id: string) => setSavedIds((current) => {
    return current.filter((savedId) => savedId !== id);
  });
  const toggleLearned = (id: string) => {
    if (!learnedIds.includes(id)) {
      const today = new Date().toISOString().slice(0, 10);
      setActivityDays((current) => current.includes(today) ? current : [...current, today]);
    }
    setLearnedIds((current) => current.includes(id) ? current.filter((learnedId) => learnedId !== id) : [...current, id]);
  };
  return <div className="site-shell">
    <header className="topbar"><Link className="brand" href="/" aria-label="PULSE home"><span className="brand-mark"><span/></span><span className="brand-word">PULSE<span className="brand-period">.</span></span></Link><span className="topline">Curiosity, in good company.</span><div className="top-profile"><span className="profile-sun">✳</span><span className="profile-name">Your reading library</span><span className="profile-avatar">M</span></div></header>
    <main className="page-layout library-layout"><section className="feed-column"><div className="welcome compact-welcome"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR PERSONAL COLLECTION</div><h1>Kept close for later.</h1><p className="welcome-copy">Ideas you’ve saved, ready whenever you are.</p></div><div className="search-row"><label className="article-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your saved ideas" aria-label="Search saved articles"/></label><span className="feed-total">{savedArticles.length} SAVED</span></div>{savedArticles.length ? <div className="article-list">{savedArticles.map((article, index) => { const variant = article.quiz ? "quiz" : article.comparison ? "comparison" : (["visual", "fact", "quick", "deep"] as const)[index % 4]; return <ArticleCard key={article.id} article={article} variant={variant} saved={savedIds.includes(article.id)} learned={learnedIds.includes(article.id)} liked={likedIds.includes(article.id)} progress={progress[article.id] ?? 0} onSave={() => removeSaved(article.id)} onLearn={() => toggleLearned(article.id)} onLike={() => setLikedIds((current) => current.includes(article.id) ? current.filter((id) => id !== article.id) : [...current, article.id])}/>; })}</div> : <div className="empty-state library-empty"><span className="empty-icon">♡</span><h3>{savedIds.length ? "No matching saved ideas" : "A fresh page"}</h3><p>{savedIds.length ? "Try a different search, or clear it to see your whole library." : "When an article catches your attention, bookmark it and it will be waiting here."}</p><Link href="/" className="empty-link">Explore the feed <span>↗</span></Link></div>}</section><aside className="side-column"><div className="daily-card"><div className="daily-top"><span className="sun-icon">✳</span><span>A NOTE TO YOUR FUTURE SELF</span></div><p className="daily-quote">Curiosity is a collection you build one idea at a time.</p><span className="daily-by">Your saved library</span><div className="quote-orbit orbit-one"/><div className="quote-orbit orbit-two"/></div><div className="streak-card"><div><span className="streak-label">IN YOUR LIBRARY</span><strong>{savedIds.length} <small>{savedIds.length === 1 ? "idea" : "ideas"}</small></strong><span className="streak-note">Picked by you.</span></div><div className="streak-art"><span>✳</span><i/><i/><i/></div></div><div className="side-note"><span className="note-icon">✎</span><div><strong>Keep a little wonder.</strong><p>Your reading library stays on this device.</p></div></div><div className="side-footer">Made for minds that wonder <span>♡</span></div></aside></main>
    <BottomNav active="Saved" savedCount={savedIds.length}/>
  </div>;
}
