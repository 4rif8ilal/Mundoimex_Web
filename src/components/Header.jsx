import { useEffect, useRef, useState } from 'react';
import { Wordmark } from './Logo.jsx';
import { Icon } from './Icons.jsx';
import { useModal } from './Modal.jsx';
import { nav } from '../data/content.js';

// Masaüstünde açılır menü fareyle üzerine gelince açılır; mobil çekmecede dokunarak açılır.
const desktopHover = () => window.matchMedia('(min-width: 1061px) and (hover: hover)').matches;

function Dropdown({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const closeTimer = useRef(0);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const enter = () => {
    if (!desktopHover()) return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = () => {
    if (!desktopHover()) return;
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };
  // Fareyle üzerine gelince zaten açık; tıklama yalnızca dokunma ve klavyede aç/kapa yapar.
  const toggle = () => {
    if (desktopHover() && open) return;
    setOpen((v) => !v);
  };

  const id = 'menu-hizmetler';
  return (
    <div
      ref={ref}
      className={`header__dd ${open ? 'is-open' : ''}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button className="header__link header__dd-btn" aria-expanded={open} aria-controls={id} onClick={toggle}>
        {item.label}
        <Icon name="chevron" size={16} className="header__dd-chev" />
      </button>
      <div className="header__dd-menu" id={id}>
        {item.children.map((c) => (
          <a
            key={c.label}
            className="header__sublink"
            href={c.href}
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              onNavigate();
            }}
          >
            {c.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { open: openModal } = useModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const act = (modal) => (e) => {
    e.preventDefault();
    setOpen(false);
    openModal(modal);
  };

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__row">
        <a
          href="#top"
          className="header__brand"
          aria-label="Mundoimex ana sayfa"
          onClick={(e) => {
            setOpen(false);
            if (window.location.hash !== '#/hakkimizda') {
              e.preventDefault();
              if (window.location.hash) {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <Wordmark size={26} />
        </a>

        <nav id="ana-menu" className="header__nav" aria-label="Ana menü">
          {nav.map((item) =>
            item.children ? (
              <Dropdown key={item.label} item={item} onNavigate={() => setOpen(false)} />
            ) : item.modal ? (
              <button key={item.label} className="header__link" onClick={act(item.modal)}>
                {item.label}
              </button>
            ) : (
              <a key={item.label} className="header__link" href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ),
          )}
          <button className="header__link" onClick={act('iletisim')}>
            İletişim
          </button>
          <button className="btn btn--primary btn--sm header__cta" onClick={act('teklif')}>
            Teklif formu
          </button>
        </nav>

        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="ana-menu"
          aria-label="Menüyü aç veya kapat"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
