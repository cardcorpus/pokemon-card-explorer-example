import { useApi, type CardCorpusSet } from "../api";
import CardGrid from "../components/CardGrid";
import Section from "../components/Section";

// Cards of other sets that came in the same product, such as a Trainer Kit's promo.
// `set.alsoIncludes` points at each one's variant, and the card itself is in its own set's file.
export default function AlsoIncludes({ set }: { set: CardCorpusSet }) {
  const bySet = Map.groupBy(set.alsoIncludes ?? [], (variant) => variant.set);
  return [...bySet].map(([id, variants]) => (
    <CardsFrom key={id} setId={id} cardIds={variants.map((variant) => variant.card)} />
  ));
}

// One request for each set they are from: sets/{catalog}/{slug}.json
function CardsFrom({ setId, cardIds }: { setId: string; cardIds: string[] }) {
  const { name, cards = [] } = useApi(`sets/${setId}.json`);
  return (
    <Section title={`Also includes, from ${name}`} hint="set.alsoIncludes">
      <CardGrid cards={cards.filter((card) => cardIds.includes(card.id))} />
    </Section>
  );
}
