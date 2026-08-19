class CustomHero extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    // Read custom attributes or fallback to polished defaults
    const badge = this.getAttribute('badge') || '⚡ Zero-Config Component';
    const title = this.getAttribute('title') || 'Custom UI in 10 Seconds';
    const subtitle = this.getAttribute('subtitle') || 'No Tailwind required. No broken styles. Drop clean UI straight into your code.';
    const ctaText = this.getAttribute('cta-text') || 'Test Early Access';
    const secondaryText = this.getAttribute('secondary-text') || 'View Live Demo';

    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          margin: 1.5rem 0;
          color-scheme: dark;
        }

        .hero-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #0b0f17;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 4.5rem 2rem;
          text-align: center;
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
        }

        /* Soft Ambient Light Glow */
        .hero-card::before {
          content: "";
          position: absolute;
          top: -40%;
          left: 50%;
          transform: translateX(-50%);
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(99, 102, 241, 0.12) 50%, transparent 70%);
          filter: blur(60px);
          z-index: -1;
          pointer-events: none;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.9rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #38bdf8;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.75rem;
          backdrop-filter: blur(8px);
        }

        h1 {
          font-size: clamp(2.25rem, 5vw, 3.25rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin: 0 auto 1.25rem;
          max-width: 750px;
          background: linear-gradient(180deg, #ffffff 30%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        p {
          font-size: 1.125rem;
          color: #94a3b8;
          line-height: 1.6;
          max-width: 580px;
          margin: 0 auto 2.5rem;
        }

        .cta-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: #38bdf8;
          color: #0b0f17;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 0.8rem 1.6rem;
          border-radius: 10px;
          text-decoration: none;
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, background 0.2s ease;
        }

        .btn-primary:hover {
          background: #7dd3fc;
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(56, 189, 248, 0.5);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #f1f5f9;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.8rem 1.6rem;
          border-radius: 10px;
          text-decoration: none;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease, border-color 0.2s ease;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }
      </style>

      <div class="hero-card">
        <div class="badge">${badge}</div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
        <div class="cta-group">
          <a href="#" class="btn-primary">${ctaText}</a>
          <a href="#" class="btn-secondary">${secondaryText}</a>
        </div>
      </div>
    `;
  }
}

customElements.define('custom-hero', CustomHero);