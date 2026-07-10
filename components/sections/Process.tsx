"use client";

import { processSteps } from "@/lib/data";
import { useProcessSteps } from "@/hooks/useProcessSteps";
import { Tag } from "@/components/primitives/Tag";

export function Process() {
  const ref = useProcessSteps();

  return (
    <section className="section process" id="process">
      <div className="wrap">
        <div className="process__grid">
          <div className="process__left">
            <div className="process__left-label">01 / The Process</div>
            <h2>
              From <em>first interview</em> to final pixel.
            </h2>
            <p>
              A six-stage workflow where AI accelerates divergence, and the
              designer owns convergence. Research is never skipped; it&apos;s
              the spine of every decision.
            </p>
            <div className="process__ai-badge">
              <span aria-hidden="true">✦</span> AI-augmented, human-validated
            </div>
          </div>

          <div className="process__steps" ref={ref}>
            {processSteps.map((step) => (
              <article
                key={step.num}
                className={
                  "process__step" + (step.ai ? " process__step--ai" : "")
                }
              >
                <div className="process__step-num">{step.num}</div>
                {step.annotation ? (
                  <div className="process__step-annotation">
                    {step.annotation}
                  </div>
                ) : null}
                <div className="process__step-body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className="process__step-tags">
                    {step.tags.map((t) => (
                      <Tag key={t} variant={step.ai && t.startsWith("AI") ? "ai" : "default"}>
                        {t}
                      </Tag>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}