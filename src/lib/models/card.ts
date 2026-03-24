import mongoose from "mongoose";
import slugify from "slugify";

const cardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    iconSrc: { type: String, required: false },
    illustrationSrc: { type: String, required: false },
    type: { type: String, required: false },
    cost: { type: String, required: false },
    ability: { type: String, required: false },
    description: { type: String, required: true },
    additionalInfo: [
      {
        category: { type: String, required: true },
        value: { type: Number, required: true },
        id: { type: String, required: true },
      },
    ],
    decksIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Deck" }],
  },
  { timestamps: true },
);

cardSchema.pre("save", async function () {
  console.log("pre");
  if (!this.slug) {
    let slugCandidate = slugify(this.title, { lower: true, strict: true });

    let slugExists = await mongoose.models.Card.findOne({
      slug: slugCandidate,
    });
    let counter = 1;
    while (slugExists) {
      slugCandidate = `${slugCandidate}-${counter}`;
      slugExists = await mongoose.models.Card.findOne({
        slug: slugCandidate,
      });
      counter++;
    }

    this.slug = slugCandidate;
    console.log("Final slug", slugCandidate);
  }
});

export const Card = mongoose.models?.Card || mongoose.model("Card", cardSchema);
