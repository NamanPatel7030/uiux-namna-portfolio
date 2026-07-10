import { Reveal } from "@/components/ui/Reveal";

type Props = {
  label: string;
  /**
   * Title with optional italic accents. Wrap italicised words in
   * <em>...</em>; everything else becomes the regular weight.
   */
  title: React.ReactNode;
  note?: string;
};

/**
 * Shared editorial section header: a small uppercase eyebrow label
 * + a large serif headline + an optional right-aligned note.
 */
export function SectionHeader({ label, title, note }: Props) {
  return (
    <Reveal as="div" className="sec-head">
      <div>
        <div className="sec-head__label">{label}</div>
        <h2 className="sec-head__title">{title}</h2>
      </div>
      {note ? <p className="sec-head__note">{note}</p> : null}
    </Reveal>
  );
}