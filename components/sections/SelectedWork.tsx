import { works } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/primitives/ArrowIcon";

export function SelectedWork() {
  return (
    <section className="section wrap" id="work">
      <SectionHeader
        label="02 / Selected Work"
        title={
          <>
            Case studies in <em>research-led design</em>.
          </>
        }
        note="A snapshot of recent engagements. Each project below is grounded in user research, validated through testing, and shipped with a documented design system."
      />

      <Reveal as="div" className="works-grid" stagger>
        {works.map((work) => (
          <a
            key={work.slug}
            href={`#${work.slug}`}
            className={`work work--${work.size}`}
          >
            <div className="work__thumb">
              <span className="work__mock" aria-hidden="true">
                {work.mock}
              </span>
            </div>
            <div className="work__content">
              <div className="work__cat">{work.category}</div>
              <h3 className="work__title">{work.title}</h3>
              <p className="work__desc">{work.desc}</p>
              <div className="work__footer">
                <div className="work__tags">
                  {work.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="work__arrow" aria-hidden="true">
                  <ArrowIcon />
                </div>
              </div>
            </div>
          </a>
        ))}
      </Reveal>
    </section>
  );
}