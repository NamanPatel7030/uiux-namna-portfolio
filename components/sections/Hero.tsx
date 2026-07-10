import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <header className="hero wrap" id="top">
      <Reveal as="div" className="hero__left">
        <div className="hero__eyebrow">
          <span aria-hidden="true">✱</span> UI/UX Designer &amp; Design Systems
          Specialist
        </div>
        <h1 className="hero__title">
          Designing
          <br />
          interfaces that
          <br />
          feel{" "}
          <em>
            <span className="hero__highlight">inevitable.</span>
          </em>
        </h1>
        <p className="hero__lede">
          I&apos;m Naman Gundaniya. I turn ambiguous user problems into
          interfaces people actually want to use, blending human research with
          an AI-augmented workflow that ships faster without sacrificing craft.
        </p>
        <div className="hero__meta">
          <div className="hero__meta-item">
            <strong>Discipline</strong>
            UI / UX · Design Systems · Prototyping
          </div>
          <div className="hero__meta-item">
            <strong>Based</strong>
            Mumbai, India / Remote worldwide
          </div>
        </div>
      </Reveal>

      <Reveal as="div" className="hero__right">
        <div className="hero__frame hero__frame--main">
          <div className="hero__mock" aria-hidden="true">
            {/* Window chrome + version */}
            <div className="hero__mock-chrome">
              <span className="hero__mock-dot hero__mock-dot--r" />
              <span className="hero__mock-dot hero__mock-dot--y" />
              <span className="hero__mock-dot hero__mock-dot--g" />
              <span className="hero__mock-version">v2.4</span>
            </div>

            {/* Document title */}
            <div className="hero__mock-title">
              <span className="hero__mock-title-mark">✦</span> Design System
            </div>

            {/* Color tokens */}
            <div className="hero__mock-section">
              <div className="hero__mock-label">Color · 05</div>
              <div className="hero__mock-swatches">
                <span className="hero__mock-swatch hero__mock-swatch--ink" />
                <span className="hero__mock-swatch hero__mock-swatch--terra" />
                <span className="hero__mock-swatch hero__mock-swatch--sage" />
                <span className="hero__mock-swatch hero__mock-swatch--paper" />
                <span className="hero__mock-swatch hero__mock-swatch--line" />
              </div>
            </div>

            {/* Typography */}
            <div className="hero__mock-section">
              <div className="hero__mock-label">Typography · Fraunces / Inter</div>
              <div className="hero__mock-type">
                <span className="hero__mock-type-aa">Aa</span>
                <div className="hero__mock-type-meta">
                  Display&nbsp;24
                  <br />
                  Body&nbsp;14
                  <br />
                  Caption&nbsp;11
                </div>
              </div>
              <div className="hero__mock-bars">
                <div className="hero__mock-bar hero__mock-bar--100" />
                <div className="hero__mock-bar hero__mock-bar--70" />
                <div className="hero__mock-bar hero__mock-bar--45" />
              </div>
            </div>

            {/* Component states */}
            <div className="hero__mock-buttons">
              <span className="hero__mock-btn hero__mock-btn--primary">
                Primary
              </span>
              <span className="hero__mock-btn hero__mock-btn--ghost">
                Outline
              </span>
              <span className="hero__mock-btn hero__mock-btn--soft">Ghost</span>
            </div>

            {/* Footer status */}
            <div className="hero__mock-foot">
              <span className="hero__mock-status-dot" />
              <span>Live · 142 tokens · 24 components</span>
            </div>
          </div>
        </div>
        <div className="hero__note">
          <p>
            &ldquo;Good UX is invisible.
            <br />
            Great UX feels like it was always there.&rdquo;
          </p>
          <span>Design Manifesto</span>
        </div>
      </Reveal>
    </header>
  );
}