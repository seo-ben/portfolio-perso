import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronRight,
  Clock,
  Calendar,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  List,
  X,
  Share2,
  Link2,
  Check,
  ExternalLink
} from 'lucide-react';
import { JOURNAL_CATEGORIES, journalArticles } from './data/journalData';
import './JournalPage.css';

export default function JournalPage({
  articleSlug,
  onOpenArticle,
  onBackToJournal,
  getWhatsAppUrl
}) {
  const [activeCategory, setActiveCategory] = useState('tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState(null);

  const handleCopyLink = async (slug) => {
    const shareUrl = `https://bernardsewoda.online/journal/${slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    }
  };

  const currentArticle = useMemo(() => {
    if (!articleSlug) return null;
    return journalArticles.find((a) => a.slug === articleSlug) || null;
  }, [articleSlug]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return journalArticles.filter((article) => {
      const matchesCat =
        activeCategory === 'tous' || article.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const relatedArticles = useMemo(() => {
    if (!currentArticle) return [];
    return journalArticles
      .filter((a) => a.slug !== currentArticle.slug)
      .slice(0, 3);
  }, [currentArticle]);

  const renderCourseraCard = (article, isFirst) => (
    <article key={article.slug} className="cs-card">
      <a
        href={`/journal/${article.slug}`}
        className="cs-card-link"
        onClick={(e) => {
          e.preventDefault();
          onOpenArticle(article.slug);
        }}
      >
        <div className="cs-card-thumb">
          <img
            src={article.cover}
            alt={article.title}
            className="cs-card-img"
            style={{ objectPosition: article.coverPosition || 'center' }}
            loading={isFirst ? undefined : 'lazy'}
            fetchPriority={isFirst ? 'high' : undefined}
          />
        </div>

        <div className="cs-card-content">
          <div className="cs-card-provider">
            <img
              src="/images/skb-symbol.jpg"
              alt=""
              className="cs-provider-icon"
            />
            <span className="cs-provider-name">SKB · {article.categoryLabel}</span>
          </div>

          <h3 className="cs-card-title">{article.title}</h3>
          <p className="cs-card-excerpt">{article.excerpt}</p>

          <div className="cs-card-footer">
            <span>{article.date}</span>
            <span className="cs-dot" aria-hidden="true">•</span>
            <span>{article.readTime} de lecture</span>
          </div>
        </div>
      </a>
    </article>
  );

  // =========================================================================
  // VUE LECTURE STYLE COURSERA (/journal/:slug)
  // =========================================================================
  if (currentArticle) {
    return (
      <main className="cs-journal-page">
        {/* Bandeau d'en-tête clair façon Coursera */}
        <section className="cs-article-banner">
          <div className="container">
            <nav className="cs-breadcrumb" aria-label="Fil d'Ariane">
              <a
                href="/journal"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToJournal();
                }}
              >
                Journal
              </a>
              <ChevronRight size={14} />
              <span>{currentArticle.categoryLabel}</span>
            </nav>

            <h1 className="cs-article-title">{currentArticle.title}</h1>
            <p className="cs-article-lead">{currentArticle.lead}</p>

            <div className="cs-article-meta-bar">
              <div className="cs-author-chip">
                <img
                  src="/images/skb-symbol.jpg"
                  alt="Sewoda Komla Bernard"
                  className="cs-author-avatar"
                />
                <span>
                  Écrit par <strong>Sewoda Komla Bernard</strong>
                </span>
              </div>
              <span className="cs-meta-sep" aria-hidden="true">|</span>
              <span className="cs-meta-info">
                <Calendar size={14} />
                <span>{currentArticle.date}</span>
              </span>
              <span className="cs-meta-sep" aria-hidden="true">|</span>
              <span className="cs-meta-info">
                <Clock size={14} />
                <span>{currentArticle.readTime} de lecture</span>
              </span>
            </div>
          </div>
        </section>

        {/* Corps 2 colonnes : Contenu + Sommaire sticky à droite */}
        <section className="cs-article-main">
          <div className="container">
            <div className="cs-article-layout">
              <article className="cs-article-body">
                <div className="cs-article-cover-wrap">
                  <img
                    src={currentArticle.cover}
                    alt={currentArticle.title}
                    className="cs-article-cover"
                    style={{ objectPosition: currentArticle.coverPosition || 'center' }}
                    fetchPriority="high"
                  />
                </div>

                {currentArticle.sections.map((section, idx) => (
                  <section
                    key={idx}
                    id={`section-${idx}`}
                    className="cs-body-section"
                  >
                    <h2>{section.heading}</h2>
                    {section.paragraphs &&
                      section.paragraphs.map((p, pIdx) => <p key={pIdx}>{p}</p>)}
                    {section.bullets && (
                      <ul className="cs-checklist">
                        {section.bullets.map((b, bIdx) => (
                          <li key={bIdx}>
                            <CheckCircle2 size={18} className="cs-check-icon" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {currentArticle.inlinePhotos && currentArticle.inlinePhotos.length > 0 && (
                  <div className="cs-inline-gallery">
                    {currentArticle.inlinePhotos.map((photo, idx) => (
                      <figure key={idx} className="cs-inline-figure">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="cs-inline-img"
                          style={{ objectPosition: photo.position || 'center' }}
                          loading="lazy"
                        />
                      </figure>
                    ))}
                  </div>
                )}

                {currentArticle.callout && (
                  <div className="cs-takeaway-box">
                    <span className="cs-takeaway-label">À retenir</span>
                    <p>{currentArticle.callout}</p>
                    {currentArticle.appLink && (
                      <a
                        href={currentArticle.appLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cs-primary-btn"
                        style={{ width: 'fit-content', marginTop: '14px' }}
                      >
                        <span>{currentArticle.appLink.label}</span>
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                )}

                <div className="cs-back-row">
                  <a
                    href="/journal"
                    className="cs-outline-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      onBackToJournal();
                    }}
                  >
                    <ArrowLeft size={16} />
                    <span>Voir tous les articles du Journal</span>
                  </a>
                </div>
              </article>

              {/* Sidebar sticky façon Coursera : Sommaire + CTA */}
              <aside className="cs-article-sidebar">
                <div className="cs-toc-card">
                  <div className="cs-toc-header">
                    <List size={16} />
                    <span>Dans cet article</span>
                  </div>
                  <ul className="cs-toc-list">
                    {currentArticle.sections.map((section, idx) => (
                      <li key={idx}>
                        <a href={`#section-${idx}`}>{section.heading}</a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cs-share-card">
                  <div className="cs-toc-header">
                    <Share2 size={16} />
                    <span>Partager cet article</span>
                  </div>
                  <div className="cs-share-actions">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${currentArticle.title} — https://bernardsewoda.online/journal/${currentArticle.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-share-btn share-wa"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        `https://bernardsewoda.online/journal/${currentArticle.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-share-btn share-li"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        `https://bernardsewoda.online/journal/${currentArticle.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-share-btn share-fb"
                    >
                      Facebook
                    </a>
                    <button
                      type="button"
                      className={`cs-share-btn share-copy ${
                        copiedSlug === currentArticle.slug ? 'copied' : ''
                      }`}
                      onClick={() => handleCopyLink(currentArticle.slug)}
                    >
                      {copiedSlug === currentArticle.slug ? (
                        <>
                          <Check size={14} />
                          <span>Lien copié</span>
                        </>
                      ) : (
                        <>
                          <Link2 size={14} />
                          <span>Copier le lien</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="cs-sidebar-cta">
                  <span className="cs-sidebar-cta-eyebrow">Accompagnement</span>
                  <h3>Un projet similaire à lancer ?</h3>
                  <p>
                    Discutons directement sur WhatsApp pour cadrer votre solution web, mobile ou POS.
                  </p>
                  <a
                    href={getWhatsAppUrl(currentArticle.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-primary-btn"
                  >
                    <MessageCircle size={17} />
                    <span>Discuter sur WhatsApp</span>
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Continuer la lecture */}
        <section className="cs-related-section">
          <div className="container">
            <h2 className="cs-section-heading">Continuer la lecture</h2>
            <div className="cs-cards-grid">
              {relatedArticles.map((article) => renderCourseraCard(article, false))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  // =========================================================================
  // VUE CATALOGUE / INDEX STYLE COURSERA (/journal)
  // =========================================================================
  return (
    <main className="cs-journal-page">
      {/* En-tête Coursera : Fond doux + titre + recherche + onglets */}
      <section className="cs-hero">
        <div className="container">
          <div className="cs-hero-inner">
            <div className="cs-hero-copy">
              <div className="cs-hero-eyebrow">
                <BookOpen size={15} />
                <span>Journal &amp; Ressources</span>
              </div>
              <h1 className="cs-hero-title">
                Retours de terrain, guides &amp; solutions concrètes
              </h1>
              <p className="cs-hero-subtitle">
                Découvrez mes déploiements sur le terrain, mes architectures sans coupure et des guides pratiques autour de nos solutions (CIGUSTA, GLACE ROYALE, FlyPoints, ZOU, SAMRE).
              </p>
            </div>

            <div className="cs-search-box" role="search">
              <Search size={18} className="cs-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un sujet (FlyPoints, ZOU, POS, SAMRE...)"
                aria-label="Rechercher dans le journal"
                className="cs-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="cs-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Onglets horizontaux propres style Coursera */}
          <div className="cs-tabs-bar" role="tablist" aria-label="Catégories du journal">
            {JOURNAL_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cs-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grille de cartes propres style Coursera */}
      <section className="cs-catalog-section">
        <div className="container">
          <div className="cs-catalog-topbar">
            <h2 className="cs-section-heading">
              {activeCategory === 'tous'
                ? 'Tous les articles'
                : JOURNAL_CATEGORIES.find((c) => c.id === activeCategory)?.label}
            </h2>
            <span className="cs-result-count">
              {filteredArticles.length}{' '}
              {filteredArticles.length > 1 ? 'articles' : 'article'}
            </span>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="cs-cards-grid">
              {filteredArticles.map((article, idx) =>
                renderCourseraCard(article, idx === 0)
              )}
            </div>
          ) : (
            <div className="cs-empty-state">
              <p>Aucun article ne correspond à « {searchQuery} ».</p>
              <button
                type="button"
                className="cs-outline-btn"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('tous');
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
