import { aiFlows } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

function FlowCard({
  stage,
  htmlTitle,
  description,
  rows,
}: {
  stage: string;
  htmlTitle: string;
  description: string;
  rows: { kind: "human" | "ai"; step: string; label: string }[];
}) {
  return (
    <article className="ai-card">
      <div className="ai-card__stage">
        <span className="dot" aria-hidden="true" />
        {stage}
      </div>
      <h3 dangerouslySetInnerHTML={{ __html: htmlTitle }} />
      <p className="ai-card__desc">{description}</p>
      <div className="ai-card__flow">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`ai-flow-row ai-flow-row--${row.kind}`}
          >
            <div className="ai-flow-row__ico">{row.step}</div>
            <div className="ai-flow-row__label">{row.label}</div>
            <div className="ai-flow-row__tag">
              {row.kind === "human" ? "Human" : "AI"}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function AIApproach() {
  return (
    <section className="section ai-section" id="approach">
      <div className="wrap">
        <SectionHeader
          label="03 / AI-Augmented Workflow"
          title={
            <>
              Where AI <em>enters</em>, and where it doesn&apos;t.
            </>
          }
          note="A transparent map of how generative tools accelerate ideation and hi-fi generation, while research, synthesis, and contextual judgement stay firmly human."
        />

        <Reveal as="div" className="ai-grid">
          <FlowCard
            stage="Stage 04 / Low-Fidelity · Ideation"
            htmlTitle={aiFlows.ideation.title}
            description={aiFlows.ideation.description}
            rows={aiFlows.ideation.rows}
          />
          <FlowCard
            stage="Stage 05 / High-Fidelity · Generation"
            htmlTitle={aiFlows.generation.title}
            description={aiFlows.generation.description}
            rows={aiFlows.generation.rows}
          />
        </Reveal>
      </div>
    </section>
  );
}