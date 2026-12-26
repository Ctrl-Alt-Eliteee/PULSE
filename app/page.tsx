"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import ArticleCard, { type CardVariant } from "./components/ArticleCard";
import ArticleDiagram from "./components/ArticleDiagram";
import BottomNav from "./components/BottomNav";
import { ARTICLE_ACTIVITY_DAYS_KEY, ARTICLE_LEARNED_KEY, ARTICLE_LIKED_KEY, ARTICLE_PROGRESS_KEY, ARTICLE_SAVED_KEY, articles, categories, type Category } from "./data/articles";
import useStoredState from "./hooks/useStoredState";

type View = "Home" | "Explore" | "Profile";
type FeedMode = "For You" | "Trending" | "Surprise Me";
const EMPTY_IDS: string[] = [];
const EMPTY_PROGRESS: Record<string, number> = {};
const PROFILE_NAME_KEY = "pulse-profile-name";
const subscribeToLocation = (callback: () => void) => { window.addEventListener("popstate", callback); return () => window.removeEventListener("popstate", callback); };
const getLocationSearch = () => window.location.search;
const getServerSearch = () => "";
const subscribeToDay = (callback: () => void) => { const timer = window.setInterval(callback, 60000); return () => window.clearInterval(timer); };
const getTodayKey = () => new Date().toISOString().slice(0, 10);
const getServerTodayKey = () => "1970-01-01";
const trendingIds = ["neural-networks-learn", "satellite-orbits", "blue-sky", "antennas-signals", "time-zones"];
const variants: CardVariant[] = ["visual", "fact", "quick", "deep"];
function chooseRandom<T>(items: T[]) { return items[Math.floor(Math.random() * items.length)]; }
function getCurrentLearningStreak(days: string[], todayKey: string) {
  const activeDays = new Set(days);
  const yesterdayKey = new Date(`${todayKey}T00:00:00.000Z`).getTime() - 86400000;
  const yesterday = new Date(yesterdayKey).toISOString().slice(0, 10);
  const lastActive = activeDays.has(todayKey) ? todayKey : activeDays.has(yesterday) ? yesterday : null;
  if (!lastActive) return 0;
  let streak = 0;
  let cursor = new Date(`${lastActive}T00:00:00.000Z`);
  while (activeDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = new Date(cursor.getTime() - 86400000);
  }
  return streak;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<FeedMode>("For You");
  const [surpriseId, setSurpriseId] = useState<string | null>(null);
  const todayKey = useSyncExternalStore(subscribeToDay, getTodayKey, getServerTodayKey);
  const [savedIds, setSavedIds] = useStoredState(ARTICLE_SAVED_KEY, EMPTY_IDS);
  const [learnedIds, setLearnedIds] = useStoredState(ARTICLE_LEARNED_KEY, EMPTY_IDS);
  const [likedIds, setLikedIds] = useStoredState(ARTICLE_LIKED_KEY, EMPTY_IDS);
  const [activityDays, setActivityDays] = useStoredState(ARTICLE_ACTIVITY_DAYS_KEY, EMPTY_IDS);
  const [progress] = useStoredState(ARTICLE_PROGRESS_KEY, EMPTY_PROGRESS);
  const [profileName, setProfileName] = useStoredState(PROFILE_NAME_KEY, "Maya");
  const search = useSyncExternalStore(subscribeToLocation, getLocationSearch, getServerSearch);
  const view = new URLSearchParams(search).get("view");
  const activeNav: View = view === "explore" ? "Explore" : view === "profile" ? "Profile" : "Home";
  const displayName = profileName.trim() || "friend";
  const learningStreak = getCurrentLearningStreak(activityDays, todayKey);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        searchWrapRef.current?.querySelector<HTMLInputElement>("input")?.focus();
      } else if (event.key === "Escape") {
        setSearchOpen(false);
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  const toggleId = (setter: typeof setSavedIds, key: string, id: string) => setter((current) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Keep this visit's state in memory. */ }
    return next;
  });
  const toggleLearned = (id: string) => {
    if (!learnedIds.includes(id)) {
      const today = new Date().toISOString().slice(0, 10);
      setActivityDays((current) => current.includes(today) ? current : [...current, today]);
    }
    toggleId(setLearnedIds, ARTICLE_LEARNED_KEY, id);
  };
  const visibleArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let result = articles.filter((article) => (activeCategory === "All" || article.category === activeCategory)
      && (!normalizedQuery || `${article.title} ${article.intro} ${article.explanation} ${article.application} ${article.takeaway} ${article.category}`.toLowerCase().includes(normalizedQuery)));
    if (mode === "Trending") result = [...result].sort((a, b) => (trendingIds.indexOf(a.id) < 0 ? 99 : trendingIds.indexOf(a.id)) - (trendingIds.indexOf(b.id) < 0 ? 99 : trendingIds.indexOf(b.id)));
    if (mode === "Surprise Me" && surpriseId) result = result.filter((article) => article.id === surpriseId);
    return result;
  }, [activeCategory, mode, query, surpriseId]);
  const dailyArticle = articles[0];
  const searchSuggestions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return trendingIds.map((id) => articles.find((article) => article.id === id)).filter((article) => article !== undefined).slice(0, 3);
    return articles.filter((article) => `${article.title} ${article.intro} ${article.category} ${article.takeaway}`.toLowerCase().includes(needle)).slice(0, 5);
  }, [query]);
  const completedCount = Object.values(progress).filter((value) => value >= 100).length;
  const heading = activeNav === "Explore" ? "Follow a question wherever it leads." : activeNav === "Profile" ? "Your learning corner." : "Good things to know.";
  const pickSurprise = (category: Category | "All") => {
    const pool = articles.filter((article) => category === "All" || article.category === category);
    const choices = pool.filter((article) => article.id !== surpriseId);
    const choice = chooseRandom(choices.length ? choices : pool);
    if (choice) setSurpriseId(choice.id);
  };
  const chooseCategory = (category: Category | "All") => {
    setActiveCategory(category);
    if (mode === "Surprise Me") pickSurprise(category);
  };
  const chooseMode = (next: FeedMode) => {
    setMode(next);
    if (next === "Surprise Me") pickSurprise(activeCategory);
  };

  return <div className="site-shell">
    <header className="topbar"><Link className="brand" href="/" aria-label="PULSE home"><span className="brand-mark"><span/></span><span className="brand-word">PULSE<span className="brand-period">.</span></span></Link><span className="topline">Curiosity, in good company.</span><Link className="top-profile" href="/?view=profile" aria-label={`Open ${displayName}'s profile`}><span className="profile-sun">✳</span><span className="profile-name">Good to see you, {displayName}</span><span className="profile-avatar">{displayName[0].toUpperCase()}</span></Link></header>
    <main id="home" className="page-layout discovery-layout">
      <section className="feed-column">
        <div className="welcome compact-welcome"><div className="welcome-copy-line"><div><div className="eyebrow"><span className="eyebrow-dot"/> A LITTLE CURIOSITY, EVERY DAY</div><h1>{heading}</h1></div><span className="welcome-spark" aria-hidden="true">✳</span></div><p className="welcome-copy">Unexpected ideas, useful explanations, and things worth sharing.</p></div>
        <div className="search-row"><div className="search-control" ref={searchWrapRef} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setSearchOpen(false); }}><div className="article-search"><span aria-hidden="true">⌕</span><input role="combobox" aria-autocomplete="list" value={query} onFocus={() => setSearchOpen(true)} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas, topics, and questions" aria-label="Search articles" aria-expanded={searchOpen} aria-controls="search-suggestions"/><kbd>Ctrl / ⌘ K</kbd>{query && <button className="search-clear" type="button" aria-label="Clear search" onClick={() => setQuery("")}>×</button>}</div>{searchOpen && <div className="search-suggestions" id="search-suggestions" role="listbox" aria-label="Article suggestions"><span className="suggestion-label">{query ? "MATCHING IDEAS" : "POPULAR RIGHT NOW"}</span>{searchSuggestions.length ? searchSuggestions.map((article) => <button key={article.id} type="button" role="option" aria-selected="false" onClick={() => { setQuery(article.title); setSearchOpen(false); }}><span className={`category-tag category-${article.category.toLowerCase().replaceAll(" ", "-")}`}>{article.category}</span><span>{article.title}</span><small>{article.minutes} min</small></button>) : <p className="suggestions-empty">No close matches yet. Try another topic or category.</p>}{!query && <div className="suggestion-categories">{categories.filter((category) => category.toLowerCase().includes(query.toLowerCase())).slice(0, 3).map((category) => <button key={category} type="button" onClick={() => { chooseCategory(category); setSearchOpen(false); }} aria-label={`Filter by ${category}`}>{category}</button>)}</div>}</div>}</div><span className="feed-total">{visibleArticles.length} {visibleArticles.length === 1 ? "IDEA" : "IDEAS"}</span></div>
        <nav className="discovery-tabs" aria-label="Choose a discovery feed"><button className={mode === "For You" ? "active" : ""} aria-pressed={mode === "For You"} onClick={() => chooseMode("For You")}>For You</button><button className={mode === "Trending" ? "active" : ""} aria-label="Trending, editorially featured" aria-pressed={mode === "Trending"} onClick={() => chooseMode("Trending")}>Trending <span className="trend-mark">✦ EDITOR&apos;S PICKS</span></button><button className={`surprise-tab ${mode === "Surprise Me" ? "active" : ""}`} aria-pressed={mode === "Surprise Me"} onClick={() => chooseMode("Surprise Me")}><span>✦</span> Surprise Me</button></nav>
        <section className="category-section" aria-label="Filter articles by category"><div className="category-list"><button className={`category-chip all-chip ${activeCategory === "All" ? "active" : ""}`} aria-pressed={activeCategory === "All"} onClick={() => chooseCategory("All")}><span className="chip-spark">✳</span>For you</button>{categories.map((category, index) => <button key={category} className={`category-chip ${activeCategory === category ? "active" : ""}`} aria-pressed={activeCategory === category} onClick={() => chooseCategory(category)}><span className={`chip-icon chip-${index}`}>{["⌁", "✳", "◈", "✦", "◌"][index]}</span>{category}</button>)}</div></section>
        <section className="daily-discovery" aria-label="Daily Discovery"><div className="daily-copy"><div className="daily-kicker"><span>✦</span> DAILY DISCOVERY <i>·</i> {dailyArticle.category}</div><Link href={`/articles/${dailyArticle.id}`} className="daily-title">{dailyArticle.title}</Link><p>{dailyArticle.intro}</p><div className="daily-bottom"><span>{dailyArticle.minutes} min read</span><Link href={`/articles/${dailyArticle.id}`}>Take a closer look <span>↗</span></Link></div></div><Link href={`/articles/${dailyArticle.id}`} className="daily-illustration" aria-label={`Explore ${dailyArticle.title}`}><ArticleDiagram article={dailyArticle}/><span className="daily-orbit">✳</span></Link></section>
        {activeNav === "Profile" && <section className="profile-panel"><div className="profile-panel-heading"><span className="summary-icon">✦</span><div><span className="feed-kicker">YOUR PULSE PROFILE</span><h2>Your curiosity, collected.</h2></div></div><label className="profile-name-field">What should we call you?<input value={profileName} maxLength={24} onChange={(event) => setProfileName(event.target.value)} placeholder="Your name"/></label><div className="profile-stat-grid"><div><strong>{savedIds.length}</strong><span>Saved ideas</span></div><div><strong>{learnedIds.length}</strong><span>Marked learned</span></div><div><strong>{likedIds.length}</strong><span>Liked</span></div><div><strong>{completedCount}</strong><span>Read through</span></div></div><Link href="/saved" className="profile-library-link">Open your saved library <span>↗</span></Link></section>}
        <section className="article-feed" aria-label="Educational discoveries">{visibleArticles.length > 0 ? <div className="article-list">{visibleArticles.map((article, index) => { const variant: CardVariant = mode === "Surprise Me" ? "deep" : article.quiz ? "quiz" : article.comparison ? "comparison" : variants[index % variants.length]; return <ArticleCard key={article.id} article={article} variant={variant} saved={savedIds.includes(article.id)} learned={learnedIds.includes(article.id)} liked={likedIds.includes(article.id)} progress={progress[article.id] ?? 0} onSave={() => toggleId(setSavedIds, ARTICLE_SAVED_KEY, article.id)} onLearn={() => toggleLearned(article.id)} onLike={() => toggleId(setLikedIds, ARTICLE_LIKED_KEY, article.id)}/>; })}</div> : <div className="empty-state"><span className="empty-icon">⌕</span><h3>No ideas found</h3><p>Try another phrase or choose a category below.</p><button onClick={() => { setQuery(""); setActiveCategory("All"); setMode("For You"); }}>Clear search <span>↗</span></button></div>}</section>
      </section>
      <aside className="side-column"><section className="side-discovery"><div className="side-discovery-head"><span>✦</span><div><strong>Today’s little wonder</strong><small>ONE THOUGHT TO TAKE WITH YOU</small></div></div><Link className="side-fact-title" href={`/articles/${dailyArticle.id}`}>{dailyArticle.takeaway}</Link><div className="side-fact-meta"><span className={`category-tag category-${dailyArticle.category.toLowerCase().replaceAll(" ", "-")}`}>{dailyArticle.category}</span><span>{dailyArticle.minutes} min</span></div><Link className="side-fact-link" href={`/articles/${dailyArticle.id}`}>Explore this idea <span>↗</span></Link></section><div className="streak-card"><div><span className="streak-label">LEARNING STREAK</span><strong>{learningStreak} <small>{learningStreak === 1 ? "day" : "days"}</small></strong><span className="streak-note">{learnedIds.length} ideas marked learned.</span></div><div className="streak-art"><span>✳</span><i/><i/><i/></div></div><div className="continue-card"><span className="continue-icon">◷</span><div><strong>Your library</strong><p>{savedIds.length} saved · {completedCount} read through.</p></div><span className="continue-decoration">↗</span></div><div className="side-footer">Made for minds that wonder <span>♡</span></div></aside>
    </main>
    <BottomNav active={activeNav} savedCount={savedIds.length}/>
  </div>;
}
