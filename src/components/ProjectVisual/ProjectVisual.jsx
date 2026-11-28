import './ProjectVisual.css';

const CAPTION = {
  repo: 'Interface sketch — repository map',
  marketplace: 'Interface sketch — listing and chat',
  media: 'Interface sketch — delivery dashboard',
  csv: 'Interface sketch — mapping preview',
  relay: 'Architecture sketch — delivery pipeline',
};

function Frame({ variant, children }) {
  return (
    <div className="pv" data-variant={variant}>
      <div className="pv-bar">
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-bar-label">{CAPTION[variant]}</span>
      </div>
      <div className="pv-body">{children}</div>
    </div>
  );
}

export default function ProjectVisual({ variant = 'repo' }) {
  if (variant === 'relay') {
    return (
      <Frame variant="relay">
        <div className="pv-relay">
          <ol className="pv-pipe">
            {[
              { k: '01', t: 'Event', w: 'w70' },
              { k: '02', t: 'Outbox', w: 'w55' },
              { k: '03', t: 'Worker', w: 'w65' },
              { k: '04', t: 'Endpoint', w: 'w45' },
            ].map((step) => (
              <li key={step.k}>
                <span className="mono pv-pipe-k">{step.k}</span>
                <span className="mono pv-pipe-t">{step.t}</span>
                <span className={`pv-line ${step.w}`} />
              </li>
            ))}
          </ol>

          <div className="pv-relay-mid">
            <div className="pv-attempts">
              <span className="pv-chip">500 → retry</span>
              <span className="pv-chip">backoff 5s</span>
              <span className="pv-chip pv-chip-accent">200 signed</span>
            </div>
            <div className="pv-meter">
              <span style={{ width: '68%' }} />
            </div>
          </div>

          <div className="pv-log">
            <span className="mono">attempt 1 · 500 · retrying</span>
            <span className="mono pv-log-ok">attempt 2 · 200 · succeeded</span>
          </div>
        </div>
      </Frame>
    );
  }

  if (variant === 'marketplace') {
    return (
      <Frame variant="marketplace">
        <div className="pv-market">
          <div className="pv-tile">
            <span className="pv-photo" />
            <span className="pv-line w70" />
            <span className="pv-line w40" />
          </div>
          <div className="pv-tile">
            <span className="pv-photo pv-photo-alt" />
            <span className="pv-line w60" />
            <span className="pv-line w35" />
          </div>
          <div className="pv-chatcard">
            <span className="pv-bubble" />
            <span className="pv-bubble pv-bubble-right" />
            <span className="pv-bubble" />
          </div>
        </div>
      </Frame>
    );
  }

  if (variant === 'media') {
    return (
      <Frame variant="media">
        <div className="pv-media">
          <div className="pv-grid-thumbs">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className={i === 2 ? 'is-accent' : ''} />
            ))}
          </div>
          <div className="pv-transforms">
            <span className="pv-chip">webp</span>
            <span className="pv-chip">2400w</span>
            <span className="pv-chip pv-chip-accent">cached</span>
            <span className="pv-chip">srcset</span>
          </div>
          <div className="pv-meter">
            <span style={{ width: '72%' }} />
          </div>
        </div>
      </Frame>
    );
  }

  if (variant === 'csv') {
    return (
      <Frame variant="csv">
        <div className="pv-csv">
          <div className="pv-table">
            <span className="pv-th" />
            <span className="pv-th pv-th-accent" />
            <span className="pv-th" />
            {Array.from({ length: 6 }).map((_, i) => (
              <span className={`pv-td ${i === 3 ? 'is-skip' : ''}`} key={i} />
            ))}
          </div>
          <div className="pv-batch">
            <span className="pv-batch-row" />
            <span className="pv-batch-row is-run" />
            <span className="pv-batch-row" />
          </div>
        </div>
      </Frame>
    );
  }

  return (
    <Frame variant="repo">
      <div className="pv-repo">
        <div className="pv-tree">
          <span className="pv-line w60" />
          <span className="pv-line w45 pv-indent" />
          <span className="pv-line w55 pv-indent pv-line-accent" />
          <span className="pv-line w40 pv-indent" />
          <span className="pv-line w50" />
          <span className="pv-line w35 pv-indent" />
        </div>
        <div className="pv-ctx">
          <span className="pv-ctx-label">context</span>
          <span className="pv-line w80" />
          <span className="pv-line w70" />
          <span className="pv-line w75 pv-line-accent" />
          <span className="pv-line w55" />
        </div>
      </div>
    </Frame>
  );
}
