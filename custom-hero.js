class CustomHero extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const badge = this.getAttribute('badge') || '✨ Next-Gen Web Components';
    const title = this.getAttribute('title') || 'Build stunning sites in seconds';
    const subtitle = this.getAttribute('subtitle') || 'Drop pre-styled, style-isolated components directly into your HTML. Zero dependencies, instant setup, zero style conflicts.';
    const ctaText = this.getAttribute('cta-text') || 'Get Started Free';
    const secondaryText = this.getAttribute('secondary-text') || 'View Components →';

    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 1rem 0;
          color-scheme: light;
        }

        .hero-card {
          position: relative;
          overflow: hidden;
          background-color: #ffffff;
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: 28px;
          padding: 5rem 2rem;
          text-align: center;
          box-shadow: 
            0 20px 40px -15px rgba(15, 23, 42, 0.05),
            0 0 0 1px rgba(15, 23, 42, 0.03);
        }

        /* Light Grid Pattern Overlay */
        .hero-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(99, 102, 241, 0.15) 1.5px, transparent 1.5px);
          background-size: 28px 28px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%);
          pointer-events: none;
        }

        /* Vibrant Top Glow Aura */
        .hero-card::after {
          content: "";
          position: absolute;
          top: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 500px;
          height: 300px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(236, 72, 153, 0.12) 40%, transparent 70%);
          filter: blur(50px);
          pointer-events: none;
          z-index: 0;
        }

        .content-layer {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }

        /* Badge Styling */
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.4rem 1rem;
          border-radius: 9999px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          color: #4f46e5;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 2rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.02);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
          70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        /* Title with Gradient Text */
        h1 {
          font-size: clamp(2.5rem, 5vw, 3.75rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin: 0 auto 1.5rem;
          color: #0f172a;
        }

        .gradient-text {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        p {
          font-size: 1.2rem;
          color: #475569;
          line-height: 1.6;
          max-width: 620px;
          margin: 0 auto 2.5rem;
        }

        /* Action Buttons */
        .cta-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: #4f46e5;
          color: #ffffff;
          font-weight: 700;
          font-size: 1rem;
          padding: 0.9rem 1.8rem;
          border-radius: 12px;
          text-decoration: none;
          box-shadow: 0 10px 20px -5px rgba(79, 70, 229, 0.35);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-primary:hover {
          background: #4338ca;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -5px rgba(79, 70, 229, 0.45);
        }

        .btn-secondary {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #1e293b;
          font-weight: 600;
          font-size: 1rem;
          padding: 0.9rem 1.8rem;
          border-radius: 12px;
          text-decoration: none;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-secondary:hover {
          background: #f8fafc;
          border-color: #94a3b8;
          transform: translateY(-2px);
        }

        /* Floating Feature Highlights */
        .features-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          margin-top: 3.5rem;
          padding-top: 2rem;
          border-top: 1px solid #f1f5f9;
          color: #64748b;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
      </style>

      <div class="hero-card">
        <div class="content-layer">
          <div class="badge">
            <span class="status-dot"></span>
            ${badge}
          </div>
          
          <h1>Build frontend UI <br/><span class="gradient-text">${title}</span></h1>
          
          <p>${subtitle}</p>

          <div class="cta-group">
            <a href="#" class="btn-primary">${ctaText}</a>
            <a href="#" class="btn-secondary">${secondaryText}</a>
          </div>

          <div class="features-bar">
            <span class="feature-item">✓ Zero Setup</span>
            <span class="feature-item">✓ Style Isolated</span>
            <span class="feature-item">✓ 100% Framework Agnostic</span>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('custom-hero', CustomHero);