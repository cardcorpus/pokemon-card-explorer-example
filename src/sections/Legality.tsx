import { Badge } from "@/components/ui/badge";
import type { Card } from "../api";
import Section from "../components/Section";

// Whether the card may be played in tournaments today, in the Standard and
// Expanded formats: card.legality. A banned card passes every other rule but is
// on the ban list. Standard goes by the letter printed in the card's bottom
// corner, its regulation mark, which the card page shows beside its number.
const WORDS = { legal: "Legal", banned: "Banned", notLegal: "Not legal" };
const COLORS = { legal: "default", banned: "destructive", notLegal: "outline" } as const;

export default function Legality({ card }: { card: Card }) {
  if (!card.legality) return null;
  const { standard, expanded } = card.legality;

  return (
    <Section title="Legality" hint="card.legality">
      <div className="flex flex-wrap gap-2">
        <Badge variant={COLORS[standard]}>Standard: {WORDS[standard]}</Badge>
        <Badge variant={COLORS[expanded]}>Expanded: {WORDS[expanded]}</Badge>
      </div>
    </Section>
  );
}
