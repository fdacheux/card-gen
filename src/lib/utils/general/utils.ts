import slugify from "slugify";
import { Deck } from "@/src/lib/models/deck";
import { Card } from "@/src/lib/models/card";

export async function generateUniqueSlug(
  title: string,
  isDeck?: boolean | null,
) {
  let slugCandidate = slugify(title, { lower: true, strict: true });

  let slugExists = isDeck
    ? await Deck.findOne({ slug: slugCandidate })
    : await Card.findOne({ slug: slugCandidate });
  let counter = 1;

  while (slugExists) {
    slugCandidate = `${slugCandidate}-${counter}`;
    slugExists = isDeck
      ? await Deck.findOne({ slug: slugCandidate })
      : await Card.findOne({ slug: slugCandidate });
    counter++;
  }

  return slugCandidate;
}
