import connectToDB from "@/src/lib/utils/db/connectToDB";
import { Deck } from "@/src/lib/models/deck";
import { notFound } from "next/navigation";
import mongoose from "mongoose";

export async function getDeck(slug: string) {
  await connectToDB();

  const deck = await Deck.findOne({ slug });
  // .populate({ path: "user", select: "userName normalizedUserName"}) to add when user will be added
  // .populate({ path: "deck", select: "name slug"}) to add when deck will be added

  if (!deck) return notFound();
  return deck;
}

export async function getDecksByUserId(userId: string) {
  await connectToDB();

  // const decks = await Deck.find({ userId: userId });
  const decks = await Deck.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(userId) } },
    {
      $lookup: {
        from: "cards",
        localField: "_id",
        foreignField: "decksIds",
        pipeline: [
          { $project: { _id: 1 } }, // Only retrieve the _id field of the cards
        ],
        as: "cards",
      },
    },
  ]);
  return decks;
}
