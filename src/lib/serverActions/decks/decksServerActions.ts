"use server";
import AppError from "@/src/lib/utils/errorHandling/customError";
import connectToDB from "../../utils/db/connectToDB";
import { Deck } from "@/src/lib/models/deck";
import DeckInterface from "@/src/app/interfaces/DeckInterface";
import sharp from "sharp";
import crypto from "crypto";
import { generateUniqueSlug } from "@/src/lib/utils/general/utils";
import { revalidatePath } from "next/cache";

export async function addDeck(formData: FormData): Promise<{
  success: boolean;
  deck?: DeckInterface;
  error?: string;
  slug?: string;
}> {
  const { title, description, coverImg, typeIcon, mainTypes } =
    Object.fromEntries(formData.entries()) as {
      title: string;
      description: string;
      coverImg: File;
      typeIcon?: File;
      mainTypes?: string;
    };

  // Validate text fields
  try {
    // Title validation
    if (
      typeof title !== "string" ||
      title.trim().length < 3 ||
      title.trim().length > 40
    ) {
      throw new AppError("Invalid data ...");
    }
    // Description validation
    if (
      typeof description !== "string" ||
      description.trim().length < 5 ||
      description.trim().length > 500
    ) {
      throw new AppError("Invalid data ...");
    }

    //Type validation
    if (
      mainTypes &&
      (typeof mainTypes !== "string" ||
        mainTypes.trim().length < 3 ||
        mainTypes.trim().length > 30)
    ) {
      throw new AppError("Invalid data ...");
    }

    // Connect to DB

    await connectToDB();
    console.log("Connected to DB");

    // Add authentification check here when user system is ready
    //     const session = await sessionInfo();
    // if (!session.success) {
    //   throw new AppError("Authentication required");
    // }

    // Illustration validation and upload management
    console.log(coverImg.type);
    if (!coverImg || !(coverImg instanceof File)) {
      throw new AppError("Invalid data");
    }
    const validImageTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!validImageTypes.includes(coverImg.type)) {
      throw new AppError("Invalid data");
    }
    const imageBuffer = Buffer.from(await coverImg.arrayBuffer());

    const { width, height } = await sharp(imageBuffer).metadata();

    if (width > 1200 || height > 720) {
      throw new AppError("Invalid data");
    }

    const uniqueFileName = `${crypto.randomUUID()}_${coverImg.name.trim()}`;
    const uploadUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${uniqueFileName}`;

    const publicImageUrl = `https://cards-forge.b-cdn.net/${uniqueFileName}`;

    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: <Record<string, string>>{
        AccessKey: process.env.BUNNY_STORAGE_API_KEY,
        "Content-type": "application/octet-stream",
      },
      body: imageBuffer,
    });

    if (!response.ok) {
      throw new AppError(
        `Error while uploading the image : ${response.statusText}`,
      );
    }

    // Icon validation and upload management (if provided)
    const validIconTypes = ["image/png"];
    let publicIconUrl;
    if (typeIcon && typeIcon.size > 0) {
      if (!(typeIcon instanceof File)) {
        throw new AppError("Invalid data");
      }
      if (!validIconTypes.includes(typeIcon.type)) {
        throw new AppError("Invalid data");
      }
      const iconBuffer = Buffer.from(await typeIcon.arrayBuffer());
      const { width: iconWidth, height: iconHeight } =
        await sharp(iconBuffer).metadata();

      if (iconWidth > 600 || iconHeight > 600) {
        throw new AppError("Invalid data");
      }

      const uniqueIconFileName = `${crypto.randomUUID()}_${typeIcon.name.trim()}`;
      const iconUploadUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${uniqueIconFileName}`;

      publicIconUrl = `https://cards-forge.b-cdn.net/${uniqueIconFileName}`;

      const iconResponse = await fetch(iconUploadUrl, {
        method: "PUT",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
          "Content-type": "application/octet-stream",
        },
        body: iconBuffer,
      });

      if (!iconResponse.ok) {
        throw new AppError(
          `Error while uploading the icon : ${iconResponse.statusText}`,
        );
      }
    }

    // Create the new card in DB
    const newDeck = new Deck({
      title,
      description,
      coverImg: publicImageUrl,
      typeIcon: typeIcon ? publicIconUrl : undefined,
      mainTypes: mainTypes || undefined,
      userId: "64a7f3f5f1c2b4e8d6a7c9b0", // Temporary userId, replace with session userId when auth is ready
    });

    const savedDeck = await newDeck.save();
    console.log("Card saved successfully");

    return { success: true, slug: savedDeck.slug };
  } catch (err) {
    console.error("Error while creating the card :", err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }
    console.error(err);
    throw new Error("An error occured while creating the card");
  }
}

export async function editDeck(formData: FormData): Promise<{
  success: boolean;
  deck?: DeckInterface;
  error?: string;
  slug?: string;
}> {
  const {
    deckToEditStringified,
    title,
    description,
    coverImg,
    typeIcon,
    mainTypes,
  } = Object.fromEntries(formData);
  const deckToEdit = JSON.parse(deckToEditStringified as string);
  const isDeck = true;

  try {
    await connectToDB();

    // To uncomment when user path has been created
    // const session = await sessionInfo();
    // if (!session.success) {
    //   throw new AppError("Authentication required");
    // }
    const updatedData: Record<string, unknown> = {};

    if (typeof title !== "string" || title.length < 3 || title.length > 40)
      throw new AppError("Invalid data");
    if (title.trim() !== deckToEdit.title.trim()) {
      updatedData.title = title;
      updatedData.slug = await generateUniqueSlug(title, isDeck);
    }

    if (
      typeof description !== "string" ||
      description.length < 3 ||
      description.length > 500
    )
      throw new AppError("Invalid data");
    if (description.trim() !== deckToEdit.description.trim()) {
      updatedData.description = description;
    }

    if (typeof coverImg !== "object") throw new AppError("Invalid data");
    if (coverImg.size > 0) {
      const validImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (!validImageTypes.includes(coverImg.type)) {
        throw new AppError("Invalid data");
      }

      const imageBuffer = Buffer.from(await coverImg.arrayBuffer());
      const { width, height } = await sharp(imageBuffer).metadata();

      if (width > 1200 || height > 720) {
        throw new AppError("Invalid data");
      }

      //DELETE previous image
      const imageToDeletefileName = deckToEdit.coverImg.split("/").pop();
      const deleteUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${imageToDeletefileName}`;

      const imageDeletionResponse = await fetch(deleteUrl, {
        method: "DELETE",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
        },
      });

      if (!imageDeletionResponse.ok) {
        throw new AppError(
          `Failed to delete image : ${imageDeletionResponse.statusText}`,
        );
      }

      //UPLOAD new cover image
      const imageToUploadFileName = `${crypto.randomUUID()}_${coverImg.name}`;
      const imageToUploadUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${imageToUploadFileName}`;
      const imageToUploadPublicUrl = `https://cards-forge.b-cdn.net/${imageToUploadFileName}`;

      const imageToUploadResponse = await fetch(imageToUploadUrl, {
        method: "PUT",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
          "Content-Type": "application/octet-stream",
        },
        body: imageBuffer,
      });

      if (!imageToUploadResponse.ok) {
        return {
          success: false,
          error: `Error while uploading the new image :  ${imageToUploadResponse!.statusText}`,
        };
      }
      updatedData.coverImg = imageToUploadPublicUrl;
    }

    //upload new type icon
    if (typeof typeIcon !== "object") throw new AppError("Invalid data");
    if (typeIcon.size > 0) {
      const validImageTypes = ["image/png"];

      if (!validImageTypes.includes(typeIcon.type)) {
        throw new AppError("Invalid data");
      }

      const imageBuffer = Buffer.from(await typeIcon.arrayBuffer());
      const { width, height } = await sharp(imageBuffer).metadata();

      if (width > 600 || height > 600) {
        throw new AppError("Invalid data");
      }

      //DELETE previous image
      const iconToDeletefileName = deckToEdit.typeIcon.split("/").pop();
      const deleteUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${iconToDeletefileName}`;

      const iconDeletionResponse = await fetch(deleteUrl, {
        method: "DELETE",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
        },
      });

      if (!iconDeletionResponse.ok) {
        throw new AppError(
          `Failed to delete image : ${iconDeletionResponse.statusText}`,
        );
      }

      //UPLOAD new type icon
      const iconToUploadFileName = `${crypto.randomUUID()}_${typeIcon.name}`;
      const iconToUploadUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${iconToUploadFileName}`;
      const iconToUploadPublicUrl = `https://cards-forge.b-cdn.net/${iconToUploadFileName}`;

      const iconToUploadResponse = await fetch(iconToUploadUrl, {
        method: "PUT",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
          "Content-Type": "application/octet-stream",
        },
        body: imageBuffer,
      });

      if (!iconToUploadResponse.ok) {
        return {
          success: false,
          error: `Error while uploading the new image :  ${iconToUploadResponse!.statusText}`,
        };
      }
      updatedData.typeIcon = iconToUploadPublicUrl;
    }

    //main types management
    if (typeof mainTypes !== "string" || mainTypes.length > 20)
      throw new AppError("Invalid data");

    if (mainTypes !== deckToEdit.mainTypes) {
      updatedData.mainTypes = mainTypes;
    }

    if (Object.keys(updatedData).length === 0)
      throw new AppError("Something went wrong : please retry later");
    const updatedDeck = await Deck.findByIdAndUpdate(
      deckToEdit._id,
      updatedData,
      { new: true },
    );
    // console.error(updatedDeck.slug)
    // revalidatePath(`/dashobard/decks/edit/${updatedDeck.slug}`);

    return { success: true, slug: updatedDeck.slug };
  } catch (err) {
    console.error("Error while creating the post :", err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }

    console.error(err);
    throw new Error("An error occured while creating the post");
  }
}

export async function deleteDeck(
  id: string,
  cardsIds?: string[],
): Promise<{ success: boolean; error?: string }> {
  try {
    await connectToDB();

    //Add when user has been added
    //   const user = await sessionInfo();

    // if (!user) {
    //   throw new AppError("Authentication required.");
    // }

    const deck = await Deck.findById(id);
    if (!deck) {
      throw new AppError("Post not found");
    }

    await Deck.findByIdAndDelete(id);

    //Delete cover img
    if (!deck.coverImg) {
      throw new AppError(`Something went wrong...`);
    }
    const fileName = deck.coverImg.split("/").pop();
    const deleteUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${fileName}`;

    const response = await fetch(deleteUrl, {
      method: "DELETE",
      headers: <Record<string, string>>{
        AccessKey: process.env.BUNNY_STORAGE_API_KEY,
      },
    });

    if (!response.ok) {
      throw new AppError(`Failed to delete image : ${response.statusText}`);
    }

    //Delete icon
    if (deck.typeIcon) {
      const fileNameIcon = deck.typeIcon.split("/").pop();
      const deleteIconUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${fileNameIcon}`;

      const iconResponse = await fetch(deleteIconUrl, {
        method: "DELETE",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
        },
      });
      if (!iconResponse.ok) {
        throw new AppError(`Failed to delete image : ${response.statusText}`);
      }
    }

    //Delete all attached cards to this deck and remove them from all other decks they are attached to
    const cardsIds = deck.cards.map((card: string) => card);
   


    revalidatePath(`/dashboard/decks`);
    
    return { success: true };
  } catch (err) {
    console.error("Error while deleting the post :", err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }

    console.error(err);
    throw new Error("An error occured while deleting the post");
  }
}
