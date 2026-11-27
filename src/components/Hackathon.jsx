import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiChevronLeft, FiChevronRight, FiAward, FiUsers, FiMapPin, FiExternalLink, FiFlag } from 'react-icons/fi';
import { usePortfolio } from '../PortfolioContext';

const SLIDE_MS = 4000;

const CSS = `
.hk-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 32px; align-items: stretch; }
.hk-stage { position: relative; width: 100%; height: 460px; border-radius: 18px; overflow: hidden;
  background: #0b0820; border: 1px solid rgba(139,92,246,0.25); box-shadow: 0 20px 60px rgba(0,0,0,0.45); }
.hk-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.hk-caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 64px; text-align: center;
  font-family: 'Space Grotesk', sans-serif; font-size: 0.85rem; color: #e2e8f0;
  background: linear-gradient(0deg, rgba(3,0,20,0.9), rgba(3,0,20,0)); }
.hk-nav { position: absolute; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 2;
  background: rgba(3,0,20,0.7); border: 1px solid rgba(139,92,246,0.4); color: #f8fafc; }
.hk-nav:hover { background: rgba(139,92,246,0.35); }
.hk-nav.prev { left: 12px; } .hk-nav.next { right: 12px; }
.hk-dots { display: flex; justify-content: center; gap: 8px; margin-top: 14px; }
.hk-dot { width: 9px; height: 9px; border-radius: 50%; border: none; cursor: pointer; background: rgba(148,163,184,0.35); padding: 0; }
.hk-dot.on { background: #8b5cf6; transform: scale(1.25); }
.hk-chip { font-family: 'Fira Code', monospace; font-size: 0.72rem; padding: 5px 11px; border-radius: 100px;
  background: rgba(139,92,246,0.12); border: 1px solid rgba(139,92,246,0.3); color: #c4b5fd; }
.hk-row { display: flex; gap: 12px; align-items: flex-start; margin-bottom: 14px; }
.hk-icon { width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;
  background: rgba(34,211,238,0.1); border: 1px solid rgba(34,211,238,0.25); color: #22d3ee; }
@media (max-width: 900px) { .hk-grid { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .hk-stage { height: 340px; border-radius: 14px; }
  .hk-caption { padding: 12px 48px; font-size: 0.78rem; }
  .hk-nav { width: 34px; height: 34px; }
  .hk-nav.prev { left: 6px; } .hk-nav.next { right: 6px; }
}
@media (prefers-reduced-motion: reduce) { .hk-stage img { transition: none !important; } }
`;

export default function Hackathon() {
  const { data } = usePortfolio();
  const h = data.hackathon;
  const photos = h.photos || [];
  const count = photos.length;
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex(i => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex(i => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(next, SLIDE_MS);
    return () => clearInterval(t);
  }, [paused, next, count]);

  const current = photos[index];

  const rows = [
    { icon: <FiAward />, label: 'Event', value: h.event },
    { icon: <FiFlag />, label: 'Result', value: h.result },
    { icon: <FiMapPin />, label: 'College', value: h.college },
    { icon: <FiAward />, label: 'Team & Project', value: `${h.teamName} | ${h.project}` },
    { icon: <FiAward />, label: 'Domain', value: h.domain },
  ];

  return (
    <section id="hackathon" style={{ padding: '96px 0', position: 'relative' }} ref={ref}>
      <style>{CSS}</style>
      <div style={{
        position: 'absolute', right: -80, top: '10%', width: 380, height: 380,
        background: 'radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 56 }}>
          <span className="q-label">// ls -la /hackathon/ibm-2026</span>
          <h2 className="q-heading" style={{ marginTop: 8 }}>IBM Regional <span className="grad-text">Hackathon 2026</span></h2>
          <div className="q-section-line" />
        </motion.div>

        <div className="hk-grid">
          {/* Details */}
          <motion.div className="glass" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            style={{ padding: 28, display: 'flex', flexDirection: 'column' }}>
            <p style={{ fontFamily: 'Space Grotesk', color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: 22 }}>
              {h.description}
            </p>

            {rows.map(r => (
              <div className="hk-row" key={r.label}>
                <div className="hk-icon">{r.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Fira Code', fontSize: '0.66rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 }}>{r.label}</div>
                  <div style={{ fontFamily: 'Space Grotesk', color: '#f8fafc', fontSize: '0.9rem', lineHeight: 1.45 }}>{r.value}</div>
                </div>
              </div>
            ))}

            <div className="hk-row" style={{ marginBottom: 20 }}>
              <div className="hk-icon"><FiUsers /></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {h.members.map(m => <span className="hk-chip" key={m}>{m}</span>)}
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <a className="q-btn q-btn-primary" href="/secure_docs/SkillUp_Certificate_of_Merit.pdf" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.78rem' }}>
                <FiExternalLink /> Certificate of Merit
              </a>
              <a className="q-btn q-btn-outline" href="/secure_docs/SkillUp_Certificate_of_Excellence.pdf" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.78rem' }}>
                <FiExternalLink /> Certificate of Excellence
              </a>
            </div>
          </motion.div>

          {/* Auto-changing photo slideshow */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
            {count > 0 && (
              <>
                <div className="hk-stage" role="region" aria-roledescription="carousel" aria-label="Hackathon photos">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.src}
                      src={current.src}
                      alt={current.caption}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      loading="lazy"
                    />
                  </AnimatePresence>
                  <div className="hk-caption">{current.caption}</div>
                  {count > 1 && (
                    <>
                      <button type="button" className="hk-nav prev" aria-label="Previous photo" onClick={prev}><FiChevronLeft /></button>
                      <button type="button" className="hk-nav next" aria-label="Next photo" onClick={next}><FiChevronRight /></button>
                    </>
                  )}
                </div>
                <div className="hk-dots">
                  {photos.map((p, i) => (
                    <button key={p.src} type="button" aria-label={`Show photo ${i + 1}`}
                      className={`hk-dot${i === index ? ' on' : ''}`} onClick={() => setIndex(i)} />
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
