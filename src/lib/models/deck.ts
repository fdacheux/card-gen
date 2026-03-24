import mongoose from "mongoose";
import slugify from "slugify";

const deckSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coverImg: { type: String, required: true },
    typeIcon: { type: String, required: false },
    mainTypes: { type: String, required: false },
    description: { type: String, required: true },
  },
  { timestamps: true },
);

deckSchema.pre("save", async function () {
  if (!this.slug) {
    let slugCandidate = slugify(this.title, { lower: true, strict: true });

    let slugExists = await mongoose.models.Deck.findOne({
      slug: slugCandidate,
    });
    let counter = 1;
    while (slugExists) {
      slugCandidate = `${slugCandidate}-${counter}`;
      slugExists = await mongoose.models.Deck.findOne({
        slug: slugCandidate,
      });
      counter++;
    }

    this.slug = slugCandidate;
    console.log("Final slug", slugCandidate);
  }
});

export const Deck = mongoose.models?.Deck || mongoose.model("Deck", deckSchema);
