class CustomHero extends HTMLElement {
  constructor() {
    super();
    // Create Shadow DOM for complete CSS isolation
    const shadow = this.attachShadow({ mode: 'open' });

    // Read custom attributes or set fallback values
    const title = this.getAttribute('title') || 'Build Faster Web Apps';
    const subtitle = this.getAttribute('subtitle') || 'Drop pre-styled, isolated UI sections into any HTML page with zero setup.';
    const ctaText = this.getAttribute('cta-text') || 'Get Started';

    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background-color: #0f172a;
          color: #f8fafc;
          padding: 4rem 2rem;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          margin: 1rem 0;
        }
        .hero-container {
          max-width: 700px;
          margin: 0 auto;
        }
        h1 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #38bdf8 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p {
          font-size: 1.125rem;
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 2rem;
        }
        .cta-btn {
          display: inline-block;
          background-color: #38bdf8;
          color: #0f172a;
          font-weight: 700;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          text-decoration: none;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .cta-btn:hover {
          background-color: #7dd3fc;
          transform: translateY(-2px);
        }
      </style>
      <div class="hero-container">
        <h1>${title}</h1>
        <p>${subtitle}</p>
        <a href="#" class="cta-btn">${ctaText}</a>
      </div>
    `;
  }
}

// Register the web component tag with the browser
customElements.define('custom-hero', CustomHero);