import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Maximize2,
  Play,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  bentoLeftMedia,
  bentoRightMedia,
  bentoExtraMedia,
  bentoTrioMedia
} from './data/galleryData';
import './GalleryPage.css';

export default function GalleryPage() {
  const [selectedId, setSelectedId] = useState(null);
  const dialogRef = useRef(null);

  const allMedia = useMemo(
    () => [...bentoLeftMedia, ...bentoRightMedia, ...bentoExtraMedia, ...bentoTrioMedia],
    []
  );

  const selectedIndex = useMemo(
    () => allMedia.findIndex((item) => item.id === selectedId),
    [allMedia, selectedId]
  );

  const selectedItem = selectedIndex >= 0 ? allMedia[selectedIndex] : null;

  const openLightbox = (item) => {
    setSelectedId(item.id);
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) dialog.close();
    setSelectedId(null);
  };

  const showPrev = () => {
    if (allMedia.length < 2 || selectedIndex < 0) return;
    const prev = (selectedIndex - 1 + allMedia.length) % allMedia.length;
    setSelectedId(allMedia[prev].id);
  };

  const showNext = () => {
    if (allMedia.length < 2 || selectedIndex < 0) return;
    const next = (selectedIndex + 1) % allMedia.length;
    setSelectedId(allMedia[next].id);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedItem && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog.open) {
      dialog.close();
    }
  }, [selectedItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedId(null);
    };
    dialog.addEventListener('close', handleClose);

    // Safari fallback for <dialog closedby="any">
    let cleanupFallback = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const renderTile = (item, isLcp, extraClass = '') => (
    <button
      key={item.id}
      type="button"
      className={`bento-tile ${item.span || ''} ${extraClass} has-photo`}
      onClick={() => openLightbox(item)}
      aria-label={item.alt}
    >
      {item.type === 'video' ? (
        <>
          <video
            src={item.src}
            className="bento-tile-img"
            style={{ objectPosition: item.position || 'center' }}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
          />
          <span className="bento-video-badge" aria-hidden="true">
            <Play size={14} fill="currentColor" />
          </span>
        </>
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          className="bento-tile-img"
          style={{ objectPosition: item.position || 'center' }}
          loading={isLcp ? undefined : 'lazy'}
          fetchPriority={isLcp ? 'high' : undefined}
        />
      )}
      <span className="bento-zoom-icon" aria-hidden="true">
        <Maximize2 size={16} />
      </span>
    </button>
  );

  return (
    <main className="gallery-bento-page">
      <section className="gallery-bento-section">
        <div className="container">
          <div className="bento-duo-wrapper">
            <div className="bento-grid">
              {bentoLeftMedia.map((item, idx) => renderTile(item, idx === 0))}
            </div>

            <div className="bento-grid">
              {bentoRightMedia.map((item) => renderTile(item, false))}
            </div>
          </div>

          {bentoExtraMedia.length > 0 && (
            <div className="bento-extra-row">
              {bentoExtraMedia.map((item) => renderTile(item, false, 'bento-extra-tile'))}
            </div>
          )}

          {bentoTrioMedia.length > 0 && (
            <div className="bento-trio-row">
              {bentoTrioMedia.map((item) => renderTile(item, false, 'bento-trio-tile'))}
            </div>
          )}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox-dialog"
        closedby="any"
        aria-label={selectedItem ? selectedItem.alt : 'Aperçu'}
      >
        {selectedItem && (
          <div className="gallery-lightbox-stage">
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={closeLightbox}
              aria-label="Fermer"
              autoFocus
            >
              <X size={20} />
            </button>

            {allMedia.length > 1 && (
              <button
                type="button"
                className="gallery-lightbox-nav nav-prev"
                onClick={showPrev}
                aria-label="Précédent"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {selectedItem.type === 'video' ? (
              <video
                key={selectedItem.id}
                src={selectedItem.src}
                className="gallery-lightbox-img"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                src={selectedItem.src}
                alt={selectedItem.alt}
                className="gallery-lightbox-img"
              />
            )}

            {allMedia.length > 1 && (
              <button
                type="button"
                className="gallery-lightbox-nav nav-next"
                onClick={showNext}
                aria-label="Suivant"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>
        )}
      </dialog>
    </main>
  );
}
