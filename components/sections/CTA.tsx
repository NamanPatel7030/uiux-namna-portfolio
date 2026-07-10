import { socialLinks } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section className="cta wrap" id="contact">
      <Reveal as="h2" className="cta__title">
        Have a product that
        <br />
        deserves <span className="underline">better design?</span>
      </Reveal>
      <Reveal as="div">
        <a href="mailto:naman@hellonaman.com" className="cta__email">
          naman@hellonaman.com
        </a>
      </Reveal>
      <Reveal as="div" className="cta__socials">
        {socialLinks.map((s, i) => (
          <span key={s.label} style={{ display: "contents" }}>
            <a href={s.href}>{s.label}</a>
            {i < socialLinks.length - 1 ? (
              <span aria-hidden="true">&nbsp;·&nbsp;</span>
            ) : null}
          </span>
        ))}
      </Reveal>
    </section>
  );
}