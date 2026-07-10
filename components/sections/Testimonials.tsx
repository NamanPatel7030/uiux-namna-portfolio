import { testimonials } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="section wrap" id="testimonials">
      <SectionHeader
        label="04 / Client Voices"
        title={
          <>
            What teams say about <em>working with me</em>.
          </>
        }
        note="Five engagements, five products shipped. Below are excerpts from clients who hired me specifically for UI/UX leadership."
      />

      <Reveal as="div" className="testi-grid" stagger>
        {testimonials.map((t) => (
          <article key={t.name} className="testi">
            <p className="testi__quote">{t.quote}</p>
            <div className="testi__person">
              <div className={`testi__avatar testi__avatar--${t.variant}`}>
                {t.initials}
              </div>
              <div className="testi__info">
                <div className="name">{t.name}</div>
                <div className="role">{t.role}</div>
              </div>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}