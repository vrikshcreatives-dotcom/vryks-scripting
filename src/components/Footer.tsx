import { useEffect, useState } from 'react';
import { globalFooter } from '../content';
import { Link } from '../lib/router';
import { Rich } from './Rich';
import { Seal } from './Seal';

function formatKolkataTime(date: Date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export function Footer() {
  const [time, setTime] = useState(() => formatKolkataTime(new Date()));
  const year = new Date().getFullYear();

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatKolkataTime(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="foot-wrap" data-theme="paper">
      <div className="foot-top">
        <div className="foot-statement">
          <p className="foot-line f-display">
            <Rich text={globalFooter.line} />
          </p>
          <p className="foot-body f-serif">{globalFooter.body}</p>
        </div>

        <div className="foot-clock-box">
          <span className="lbl foot-clock-label">{globalFooter.clockSuffix}</span>
          <div className="foot-clock f-display">
            {globalFooter.clockCity} · <span className="foot-time">{time}</span> IST
          </div>
          <Seal glyph="書" size="sm" />
        </div>
      </div>

      <div className="foot-mid">
        <nav className="foot-links" aria-label="Footer navigation">
          {globalFooter.links.map((item) => (
            <Link key={item.to} to={item.to} className="foot-link f-display" data-cursor="Open">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="foot-meta-cols">
          <div className="foot-meta-block">
            <span className="lbl foot-meta-kicker">Sister sites</span>
            <p className="f-serif foot-meta-copy">
              {globalFooter.sisterLead}{' '}
              <a href={`https://${globalFooter.marketingDomain}`} target="_blank" rel="noreferrer" className="foot-ext">
                {globalFooter.marketingDomain}
              </a>
              {' · '}
              {globalFooter.studioLead}{' '}
              <a href={`https://${globalFooter.vryksDomain}`} target="_blank" rel="noreferrer" className="foot-ext">
                {globalFooter.vryksDomain}
              </a>
            </p>
            <p className="f-serif foot-meta-copy">
              {globalFooter.westernLead}{' '}
              <a href={`https://${globalFooter.westernDomain}`} target="_blank" rel="noreferrer" className="foot-ext">
                {globalFooter.westernDomain}
              </a>
            </p>
          </div>
          <div className="foot-meta-block">
            <span className="lbl foot-meta-kicker">Contact</span>
            <p className="f-serif foot-meta-copy">
              <a href={`mailto:${globalFooter.contactEmail}`} className="foot-ext">
                {globalFooter.contactEmail}
              </a>
              {' · '}
              {globalFooter.origin}
            </p>
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <span className="f-copper foot-mark">Vryks</span>
        <span className="lbl">
          {globalFooter.legalPrefix} {year}
        </span>
      </div>
    </footer>
  );
}
