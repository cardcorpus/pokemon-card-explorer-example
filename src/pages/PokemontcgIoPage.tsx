import { Navigate, useParams } from "react-router-dom";
import { useApi } from "../api";

// Our card for a pokemontcg.io card id, such as /pokemontcg-io/base1-4,
// from ids/pokemontcg-io.json: for moving a collection saved under those ids.
// Most ids point at a card. Where pokemontcg.io lists one version of a card as
// a card of its own, the id points at that variant, and `card` names its card.
export default function PokemontcgIoPage() {
  const { id = "" } = useParams();
  const ids = useApi("ids/pokemontcg-io.json");
  const pointer = ids.cards[id];
  if (!pointer) return <p>No card of ours has the pokemontcg.io id {id}.</p>;

  const card = pointer.$kind === "variant" ? pointer.card : pointer.id;
  return <Navigate to={`/sets/${pointer.set}/${card}`} replace />;
}
