import connectToDB from "@/src/lib/utils/db/connectToDB";
import { Card } from "@/src/lib/models/card";
import { notFound } from "next/navigation";

export async function getCard(slug: string) {
  await connectToDB();

  const card = await Card.findOne({ slug });
  // .populate({ path: "user", select: "userName normalizedUserName"}) to add when user will be added
  // .populate({ path: "deck", select: "name slug"}) to add when deck will be added

  if (!card) return notFound();
  return card;
}

export async function getUserCardsFromUserId(userId: string) {
  await connectToDB();
  const cards = await Card.find({ userId: userId });
  return cards;
}

export async function getUserCardsFromUserIdAndDeckId(
  userId: string,
  deckId: string,
) {
  await connectToDB();
  const cards = await Card.find({
    userId: userId,
    'decksIds': deckId,
  });

  return cards;
}

export async function getCardsByCardsIds(cardsIdsArray: string[]){
  await connectToDB();
 const cards = await Card.find({'_id': { $in : cardsIdsArray}});
 return cards;
}
