import { marqueeTech } from '../../data/portfolioData';
import './Ticker.css';

export default function Ticker() {
  const items = [...marqueeTech, ...marqueeTech];
  return (
    <div className="ticker" aria-label={`Tooling: ${marqueeTech.join(', ')}`}>
      <div className="ticker-track">
        {items.map((item, i) => (
          <span className="ticker-item" key={`${item}-${i}`}>
            <span className="ticker-diamond" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
