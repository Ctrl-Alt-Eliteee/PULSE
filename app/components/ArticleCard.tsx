"use client";

import Link from "next/link";
import { useState } from "react";
import type { Article } from "../data/articles";
import ArticleDiagram from "./ArticleDiagram";

function BookmarkIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 4.8A1.8 1.8 0 0 1 8.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8V21l-5.5-3.6L6.5 21V4.8Z"/></svg>; }
function HeartIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 8.7c0 5.1-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.7a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"/></svg>; }

export type CardVariant = "visual" | "fact" | "quick" | "quiz" | "comparison" | "deep";

export default function ArticleCard({ article, saved, learned, liked, progress = 0, variant = "deep", onSave, onLearn, onLike }: { article: Article; saved: boolean; learned: boolean; liked: boolean; progress?: number; variant?: CardVariant; onSave: () => void; onLearn: () => void; onLike: () => void }) {
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const compact = variant === "visual" || variant === "fact" || variant === "quick";
  return <article className={`article-card card-${variant}`}>
    <div className="article-card-visual"><ArticleDiagram article={article}/><span className="visual-card-number">PULSE NOTE · {String(article.minutes).padStart(2, "0")} MIN</span>{variant === "fact" && <span className="format-stamp">DID YOU KNOW?</span>}</div>
    <div className="article-card-body">
      <div className="article-meta"><span className={`category-tag category-${article.category.toLowerCase().replaceAll(" ", "-")}`}>{article.category}</span><span className="reading-time">{variant === "quick" ? "30 sec idea" : `${article.minutes} min read`}</span>{progress > 0 && progress < 100 && <span className="card-progress">{progress}% read</span>}<button className={`article-bookmark ${saved ? "is-saved" : ""}`} onClick={onSave} aria-label={saved ? `Remove ${article.title} from saved` : `Save ${article.title}`} aria-pressed={saved}><BookmarkIcon/></button></div>
      <h2>{article.title}</h2><p className="article-intro">{article.intro}</p>
      {variant === "quiz" && article.quiz ? <section className="brain-test" aria-label="Multiple choice knowledge check"><div className="brain-test-kicker"><span>✦</span> BRAIN TEST</div><p className="brain-test-question">{article.quiz.question}</p><div className="quiz-options">{article.quiz.options.map((option, index) => <button key={option} className={`quiz-option ${quizChoice === index ? (index === article.quiz?.answerIndex ? "correct" : "incorrect") : ""}`} onClick={() => setQuizChoice(index)} aria-pressed={quizChoice === index}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>{quizChoice !== null && <div className={`quiz-feedback ${quizChoice === article.quiz.answerIndex ? "correct" : "incorrect"}`} role="status"><strong>{quizChoice === article.quiz.answerIndex ? "That’s it." : "Not quite—here’s the idea."}</strong><p>{article.quiz.explanation}</p></div>}</section> : null}
      {variant === "comparison" && article.comparison ? <div className="comparison-pair" aria-label={`${article.comparison.left.title} compared with ${article.comparison.right.title}`}>{[article.comparison.left, article.comparison.right].map((item, index) => <section className={index === 0 ? "comparison-side comparison-left" : "comparison-side comparison-right"} key={item.title}><span>{index === 0 ? "01" : "02"}</span><h3>{item.title}</h3><p>{item.text}</p></section>)}</div> : null}
      {compact ? <div className={`compact-explanation ${variant === "visual" ? "visual-takeaway" : ""}`}><span>{variant === "fact" ? "DID YOU KNOW?" : variant === "quick" ? "IN 30 SECONDS" : "THE KEY IDEA"}</span><p>{variant === "fact" ? `${article.takeaway} ${article.application}` : article.takeaway}</p></div> : null}
      {variant === "deep" && <><div className="article-card-section"><span className="micro-label">THE IDEA</span><p>{article.explanation}</p></div><div className="article-card-application"><span className="application-icon">↗</span><p><strong>In the real world</strong> {article.application}</p></div><div className="article-takeaway"><span>THE TAKEAWAY</span><strong>{article.takeaway}</strong></div></>}
      <div className="article-card-footer"><div className="card-actions"><button className={`like-button ${liked ? "is-liked" : ""}`} onClick={onLike} aria-label={liked ? `Unlike ${article.title}` : `Like ${article.title}`} aria-pressed={liked}><HeartIcon/><span>{liked ? "Liked" : "Like"}</span></button><button className={`learned-button ${learned ? "learned" : ""}`} onClick={onLearn} aria-pressed={learned}><span>{learned ? "✓" : "○"}</span>{learned ? "Learned" : "Mark learned"}</button></div><Link href={`/articles/${article.id}`} className="read-more-link">{compact || variant === "quiz" || variant === "comparison" ? "Explore idea" : "Read more"} <span aria-hidden="true">↗</span></Link><div className="article-author"><span>{article.initials}</span><strong>{article.author}</strong></div></div>
    </div>
  </article>;
}
