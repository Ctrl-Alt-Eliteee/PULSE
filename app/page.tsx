"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import ArticleCard, { type CardVariant } from "./components/ArticleCard";
import ArticleDiagram from "./components/ArticleDiagram";
import BottomNav from "./components/BottomNav";
import { ARTICLE_LEARNED_KEY, ARTICLE_LIKED_KEY, ARTICLE_PROGRESS_KEY, ARTICLE_SAVED_KEY, articles, categories, type Category } from "./data/articles";
import useStoredState from "./hooks/useStoredState";

type View = "Home" | "Explore" | "Profile";
type FeedMode = "For You" | "Trending" | "Surprise Me";
const EMPTY_IDS: string[] = [];
const EMPTY_PROGRESS: Record<string, number> = {};
const subscribeToLocation = (callback: () => void) => { window.addEventListener("popstate", callback); return () => window.removeEventListener("popstate", callback); };
const getLocationSearch = () => window.location.search;
const getServerSearch = () => "";
const subscribeToDay = (callback: () => void) => { const timer = window.setInterval(callback, 60000); return () => window.clearInterval(timer); };
const getDailyIndex = () => Math.floor(Date.now() / 86400000) % articles.length;
const getServerDailyIndex = () => 0;
const trendingIds = ["neural-networks", "satellite-orbits", "blue-sky", "antennas-signals", "time-zones"];
const variants: CardVariant[] = ["visual", "fact", "quick", "question", "deep", "visual", "quick", "deep", "fact", "question"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<FeedMode>("For You");
  const [surpriseId, setSurpriseId] = useState<string | null>(null);
  const dailyIndex = useSyncExternalStore(subscribeToDay, getDailyIndex, getServerDailyIndex);
  const [savedIds, setSavedIds] = useStoredState(ARTICLE_SAVED_KEY, EMPTY_IDS);
  const [learnedIds, setLearnedIds] = useStoredState(ARTICLE_LEARNED_KEY, EMPTY_IDS);
  const [likedIds, setLikedIds] = useStoredState(ARTICLE_LIKED_KEY, EMPTY_IDS);
  const [progress] = useStoredState(ARTICLE_PROGRESS_KEY, EMPTY_PROGRESS);
  const search = useSyncExternalStore(subscribeToLocation, getLocationSearch, getServerSearch);
  const view = new URLSearchParams(search).get("view");
  const activeNav: View = view === "explore" ? "Explore" : view === "profile" ? "Profile" : "Home";

  const toggleId = (setter: typeof setSavedIds, key: string, id: string) => setter((current) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Keep this visit's state in memory. */ }
    return next;
  });
  const visibleArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let result = articles.filter((article) => (activeCategory === "All" || article.category === activeCategory)
      && (!normalizedQuery || `${article.title} ${article.intro} ${article.explanation} ${article.application} ${article.category}`.toLowerCase().includes(normalizedQuery)));
    if (mode === "Trending") result = [...result].sort((a, b) => (trendingIds.indexOf(a.id) < 0 ? 99 : trendingIds.indexOf(a.id)) - (trendingIds.indexOf(b.id) < 0 ? 99 : trendingIds.indexOf(b.id)));
    if (mode === "Surprise Me" && surpriseId) result = result.filter((article) => article.id === surpriseId);
    return result;
  }, [activeCategory, mode, query, surpriseId]);
  const dailyArticle = articles[dailyIndex];
  const heading = activeNav === "Explore" ? "Follow a question wherever it leads." : activeNav === "Profile" ? "Your learning corner." : "Good things to know.";
  const chooseMode = (next: FeedMode) => {
    setMode(next);
    if (next === "Surprise Me") {
      const pool = articles.filter((article) => activeCategory === "All" || article.category === activeCategory);
      const choices = pool.filter((article) => article.id !== surpriseId);
      const choice = choices.length ? choices[Math.floor(Math.random() * choices.length)] : pool[0];
      setSurpriseId(choice?.id ?? articles[Math.floor(Math.random() * articles.length)].id);
    }
  };

  return <div className="site-shell">
    <header className="topbar"><Link className="brand" href="/" aria-label="PULSE home"><span className="brand-mark"><span/></span><span className="brand-word">PULSE<span className="brand-period">.</span></span></Link><span className="topline">Curiosity, in good company.</span><div className="top-profile"><span className="profile-sun">✳</span><span className="profile-name">Good afternoon, Maya</span><span className="profile-avatar">M</span></div></header>
    <main id="home" className="page-layout discovery-layout">
      <section className="feed-column">
        <div className="welcome compact-welcome"><div className="welcome-copy-line"><div><div className="eyebrow"><span className="eyebrow-dot"/> A LITTLE CURIOSITY, EVERY DAY</div><h1>{heading}</h1></div><span className="welcome-spark" aria-hidden="true">✳</span></div><p className="welcome-copy">Unexpected ideas, useful explanations, and things worth sharing.</p></div>
        <nav className="discovery-tabs" aria-label="Choose a discovery feed"><button className={mode === "For You" ? "active" : ""} onClick={() => chooseMode("For You")}>For You</button><button className={mode === "Trending" ? "active" : ""} onClick={() => chooseMode("Trending")}>Trending <span className="trend-mark">↗</span></button><button className={`surprise-tab ${mode === "Surprise Me" ? "active" : ""}`} onClick={() => chooseMode("Surprise Me")}><span>✦</span> Surprise Me</button></nav>
        <section className="category-section" aria-label="Filter articles by category"><div className="category-list"><button className={`category-chip all-chip ${activeCategory === "All" ? "active" : ""}`} onClick={() => { setActiveCategory("All"); if (mode === "Surprise Me") setSurpriseId(null); }}><span className="chip-spark">✳</span>For you</button>{categories.map((category, index) => <button key={category} className={`category-chip ${activeCategory === category ? "active" : ""}`} onClick={() => { setActiveCategory(category); if (mode === "Surprise Me") setSurpriseId(null); }}><span className={`chip-icon chip-${index}`}>{["⌁", "✳", "◈", "✦", "◌"][index]}</span>{category}</button>)}</div></section>
        <section className="daily-discovery" aria-label="Daily Discovery"><div className="daily-copy"><div className="daily-kicker"><span>✦</span> DAILY DISCOVERY <i>·</i> {dailyArticle.category}</div><Link href={`/articles/${dailyArticle.id}`} className="daily-title">{dailyArticle.title}</Link><p>{dailyArticle.intro}</p><div className="daily-bottom"><span>{dailyArticle.minutes} min read</span><Link href={`/articles/${dailyArticle.id}`}>Take a closer look <span>↗</span></Link></div></div><Link href={`/articles/${dailyArticle.id}`} className="daily-illustration" aria-label={`Explore ${dailyArticle.title}`}><ArticleDiagram article={dailyArticle}/><span className="daily-orbit">✳</span></Link></section>
        <div className="search-row"><label className="article-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas, topics, and questions" aria-label="Search articles"/><kbd>⌘ K</kbd></label><span className="feed-total">{visibleArticles.length} {visibleArticles.length === 1 ? "IDEA" : "IDEAS"}</span></div>
        {activeNav === "Profile" && <section className="learning-summary"><div><span className="summary-icon">✦</span><div><strong>Your curiosity, collected.</strong><p>{learnedIds.length} learned · {savedIds.length} saved · {articles.length} ideas to explore</p></div></div><Link href="/saved">Open your library <span>↗</span></Link></section>}
        <section className="article-feed" aria-label="Educational articles">{visibleArticles.length > 0 ? <div className="article-list">{visibleArticles.map((article, index) => <ArticleCard key={article.id} article={article} variant={mode === "Surprise Me" ? "deep" : variants[index % variants.length]} saved={savedIds.includes(article.id)} learned={learnedIds.includes(article.id)} liked={likedIds.includes(article.id)} progress={progress[article.id] ?? 0} onSave={() => toggleId(setSavedIds, ARTICLE_SAVED_KEY, article.id)} onLearn={() => toggleId(setLearnedIds, ARTICLE_LEARNED_KEY, article.id)} onLike={() => toggleId(setLikedIds, ARTICLE_LIKED_KEY, article.id)}/>)}</div> : <div className="empty-state"><span className="empty-icon">⌕</span><h3>No ideas found</h3><p>Try a different search or switch to another category.</p><button onClick={() => { setQuery(""); setActiveCategory("All"); setMode("For You"); }}>Clear filters <span>↗</span></button></div>}</section>
      </section>
      <aside className="side-column"><section className="side-discovery"><div className="side-discovery-head"><span>✦</span><div><strong>Today’s little wonder</strong><small>ONE THOUGHT TO TAKE WITH YOU</small></div></div><Link className="side-fact-title" href={`/articles/${dailyArticle.id}`}>{dailyArticle.takeaway}</Link><div className="side-fact-meta"><span className={`category-tag category-${dailyArticle.category.toLowerCase().replaceAll(" ", "-")}`}>{dailyArticle.category}</span><span>{dailyArticle.minutes} min</span></div><Link className="side-fact-link" href={`/articles/${dailyArticle.id}`}>Explore this idea <span>↗</span></Link></section><div className="streak-card"><div><span className="streak-label">YOUR CURIOSITY STREAK</span><strong>{Math.min(learnedIds.length, 7)} <small>ideas saved</small></strong><span className="streak-note">{learnedIds.length} ideas marked learned.</span></div><div className="streak-art"><span>✳</span><i/><i/><i/></div></div><div className="continue-card"><span className="continue-icon">◷</span><div><strong>Little bites add up.</strong><p>Pick an idea. Leave with something new.</p></div><span className="continue-decoration">↗</span></div><div className="side-footer">Made for minds that wonder <span>♡</span></div></aside>
    </main>
    <BottomNav active={activeNav} savedCount={savedIds.length}/>
  </div>;
}
