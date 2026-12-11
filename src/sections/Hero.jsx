import { Orbit } from '../components/Orbit.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { Icon } from '../components/Icons.jsx';
import { useModal } from '../components/Modal.jsx';
import { PhoneNumber, phoneHref } from '../components/Phone.jsx';
import { company, hero } from '../data/content.js';

const transportChips = [
  { icon: 'truck', label: 'Kara' },
  { icon: 'plane', label: 'Hava' },
  { icon: 'ship', label: 'Deniz' },
  { icon: 'stamp', label: 'Gümrük' },
];

export function Hero() {
  const { open } = useModal();
  return (
    <section className="hero on-dark" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <Reveal as="p" className="eyebrow eyebrow--light hero__eyebrow">
            {hero.eyebrow}
          </Reveal>
          <Reveal as="h1" i={1} id="hero-title" className="hero__title">
            {hero.title}
          </Reveal>
          <Reveal as="p" i={2} className="hero__sub">
            {hero.text}
          </Reveal>
          <Reveal as="p" i={2} className="hero__hint">
            {hero.hint}
            <svg className="hero__hint-arrow" viewBox="0 0 28 28" aria-hidden="true">
              <path d="M3 6c10 0 16 5 16 15M13.5 16.5l5.5 5.5 5.5-5.5" />
            </svg>
          </Reveal>
          <Reveal i={3} className="hero__actions">
            <button className="btn btn--primary" onClick={() => open('teklif')}>
              Teklif formu
              <Icon name="arrowRight" size={18} />
            </button>
            <a className="btn btn--ghost hero__phone" href={phoneHref}>
              <Icon name="phone" size={18} />
              <PhoneNumber float />
            </a>
          </Reveal>
        </div>
        <Reveal i={2} className="hero__visual">
          <Orbit chips={transportChips} />
        </Reveal>
      </div>

      <div className="wrap">
        <ul className="quick" aria-label="Hızlı erişim">
          <li>
            <button className="quick__item" onClick={() => open('teklif')}>
              <Icon name="arrowRight" size={20} />
              <span className="quick__k">Teklif</span>
              <strong>Teklif formunu doldurun</strong>
            </button>
          </li>
          <li>
            <a className="quick__item" href={phoneHref}>
              <Icon name="phone" size={20} />
              <span className="quick__k">Telefon</span>
              <strong>
                <PhoneNumber />
              </strong>
            </a>
          </li>
          <li>
            <a className="quick__item" href={`mailto:${company.email}`}>
              <Icon name="mail" size={20} />
              <span className="quick__k">E-posta</span>
              <strong>{company.email}</strong>
            </a>
          </li>
          <li>
            <button className="quick__item" onClick={() => open('iletisim')}>
              <Icon name="pin" size={20} />
              <span className="quick__k">Adres</span>
              <strong>Bakırköy, İstanbul: haritada aç</strong>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
