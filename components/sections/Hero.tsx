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
            Rajkot, India / Remote worldwide
          </div>
          <div className="hero__meta-item">
            <strong>Availability</strong>
            Q3 2026 / Accepting projects
          </div>
        </div>
      </Reveal>

      <Reveal as="div" className="hero__right">
        <div className="hero__frame hero__frame--main">
          <div className="hero__mock" aria-hidden="true">
            <div className="hero__mock-bar" />
            <div className="hero__mock-bar hero__mock-bar--short" />
            <div className="hero__mock-block" />
            <div className="hero__mock-btn" />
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