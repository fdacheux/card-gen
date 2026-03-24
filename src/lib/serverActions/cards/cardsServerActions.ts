"use server";
import AppError from "@/src/lib/utils/errorHandling/customError";
import connectToDB from "../../utils/db/connectToDB";
import { Card } from "@/src/lib/models/card";
import CardInterface from "@/src/app/interfaces/CardInterface";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import crypto from "crypto";
import { generateUniqueSlug } from "../../utils/general/utils";

export async function addCard(formData: FormData): Promise<{
  success: boolean;
  card?: CardInterface;
  error?: string;
  slug?: string;
}> {
  const {
    title,
    description,
    icon,
    illustration,
    type,
    cost,
    ability,
    additionalInfo,
    decksIds,
  } = Object.fromEntries(formData.entries()) as {
    title: string;
    description: string;
    icon?: File;
    illustration?: File;
    type?: string;
    cost?: string;
    ability?: string;
    additionalInfo?: string; // JSON stringified array
    decksIds?: string; // JSON stringified array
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
      type &&
      (typeof type !== "string" ||
        type.trim().length < 3 ||
        type.trim().length > 30)
    ) {
      throw new AppError("Invalid data ...");
    }
    // Cost validation
    if (
      cost &&
      (typeof cost !== "string" ||
        cost.trim().length < 1 ||
        cost.trim().length > 10)
    ) {
      throw new AppError("Invalid data ...");
    }
    // Ability validation
    if (
      ability &&
      (typeof ability !== "string" ||
        ability.trim().length < 5 ||
        ability.trim().length > 100)
    ) {
      throw new AppError("Invalid data ...");
    }

    // DecksIds validation
    if (decksIds) {
      const parsedDecksIds: string[] = JSON.parse(decksIds);
      if (!Array.isArray(parsedDecksIds)) {
        throw new AppError("Invalid decks data format");
      }
      parsedDecksIds.forEach((id) => {
        if (typeof id !== "string" || id.trim().length === 0) {
          throw new AppError("Invalid deck ID in decks data");
        }
      });
    }

    // Additional Info validation
    const parsedAdditionalInfo: {
      category: string;
      value: number;
      id: string;
    }[] = additionalInfo ? JSON.parse(additionalInfo) : [];
    console.log(`parsed additional info ${parsedAdditionalInfo}`);
    try {
      if (!Array.isArray(parsedAdditionalInfo)) {
        throw new AppError("Invalid additional info format");
      }
      if (parsedAdditionalInfo.length > 1) {
        parsedAdditionalInfo.forEach((info) => {
          if (
            typeof info.category !== "string" ||
            info.category.trim().length < 3 ||
            info.category.trim().length > 30 ||
            typeof info.value !== "number" ||
            isNaN(info.value) ||
            info.value < 0 ||
            typeof info.id !== "string" ||
            info.id.trim().length === 0
          ) {
            throw new AppError("Invalid additional info data");
          }
        });
      }
    } catch (err) {
      throw new AppError("Invalid additional info format");
    }

    parsedAdditionalInfo.forEach((info) =>
      console.log(`${info.id} | ${info.category} : ${info.value}`),
    );
    // Connect to DB

    await connectToDB();
    console.log("Connected to DB");

    // Add authentification check here when user system is ready
    //     const session = await sessionInfo();
    // if (!session.success) {
    //   throw new AppError("Authentication required");
    // }

    // Illustration validation and upload management
    if (!illustration || !(illustration instanceof File)) {
      throw new AppError("Invalid data");
    }
    const validImageTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!validImageTypes.includes(illustration.type)) {
      throw new AppError("Invalid data");
    }
    const imageBuffer = Buffer.from(await illustration.arrayBuffer());

    const { width, height } = await sharp(imageBuffer).metadata();

    if (width > 1200 || height > 720) {
      throw new AppError("Invalid data");
    }

    const uniqueFileName = `${crypto.randomUUID()}_${illustration.name.trim()}`;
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
    if (icon && icon.size > 0) {
      if (!(icon instanceof File)) {
        throw new AppError("Invalid data");
      }
      if (!validIconTypes.includes(icon.type)) {
        throw new AppError("Invalid data");
      }
      const iconBuffer = Buffer.from(await icon.arrayBuffer());
      const { width: iconWidth, height: iconHeight } =
        await sharp(iconBuffer).metadata();

      if (iconWidth > 600 || iconHeight > 600) {
        throw new AppError("Invalid data");
      }

      const uniqueIconFileName = `${crypto.randomUUID()}_${icon.name.trim()}`;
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
    const newCard = new Card({
      title,
      description,
      illustrationSrc: publicImageUrl,
      iconSrc: icon ? publicIconUrl : undefined,
      type: type || undefined,
      cost: cost || undefined,
      ability: ability || undefined,
      additionalInfo: parsedAdditionalInfo,
      userId: "64a7f3f5f1c2b4e8d6a7c9b0", // Temporary userId, replace with session userId when auth is ready
      decksIds: decksIds ? JSON.parse(decksIds) : [],
    });

    const savedCard = await newCard.save();
    console.log("Card saved successfully");
    console.log(savedCard.slug);

    return { success: true, slug: savedCard.slug };
  } catch (err) {
    console.error("Error while creating the card :", err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }
    console.error(err);
    throw new Error("An error occured while creating the card");
  }
}

export async function editCard(formData: FormData): Promise<{
  success: boolean;
  card?: CardInterface;
  error?: string;
  slug?: string;
}> {
  const {
    cardToEditStringified,
    title,
    type,
    cost,
    ability,
    description,
    illustration,
    icon,
    additionalInfo,
    decksIds,
  } = Object.fromEntries(formData) as {
    cardToEditStringified: string;
    title: string;
    description: string;
    illustration?: File;
    icon: File;
    type?: string;
    cost?: string;
    ability?: string;
    additionalInfo?: string; // JSON stringified array
    decksIds?: string; // JSON stringified array
  };

  const cardToEdit = JSON.parse(cardToEditStringified as string);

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
    if (title.trim() !== cardToEdit.title.trim()) {
      updatedData.title = title;
      updatedData.slug = await generateUniqueSlug(title);
    }

    if (
      typeof description !== "string" ||
      description.length < 3 ||
      description.length > 500
    )
      throw new AppError("Invalid data");
    if (description.trim() !== cardToEdit.description.trim()) {
      updatedData.description = description;
    }

    console.error(illustration);
    if (typeof illustration !== "object") throw new AppError("Invalid data");
    if (illustration.size > 0) {
      const validImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (!validImageTypes.includes(illustration.type)) {
        throw new AppError("Invalid data");
      }

      const imageBuffer = Buffer.from(await illustration.arrayBuffer());
      const { width, height } = await sharp(imageBuffer).metadata();

      if (width > 1200 || height > 720) {
        throw new AppError("Invalid data");
      }

      //DELETE previous image
      const imageToDeletefileName = cardToEdit.illustrationSrc.split("/").pop();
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
      const imageToUploadFileName = `${crypto.randomUUID()}_${illustration.name}`;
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
      updatedData.illustration = imageToUploadPublicUrl;
    }

    //upload new type icon
    console.error("icon info " + icon);
    if (icon && typeof icon !== "object") throw new AppError("Invalid data");
    if (icon && icon.size > 0) {
      const validImageTypes = ["image/png"];

      if (!validImageTypes.includes(icon.type)) {
        throw new AppError("Invalid data");
      }

      const imageBuffer = Buffer.from(await icon.arrayBuffer());
      const { width, height } = await sharp(imageBuffer).metadata();

      if (width > 600 || height > 600) {
        throw new AppError("Invalid data");
      }

      //DELETE previous image
      if (cardToEdit.iconSrc) {
        const iconToDeletefileName = cardToEdit.iconSrc.split("/").pop();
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
      }

      //UPLOAD new type icon
      const iconToUploadFileName = `${crypto.randomUUID()}_${icon.name}`;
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
      updatedData.icon = iconToUploadPublicUrl;
    }

    //card types management
    if (typeof type !== "string" || type.length > 30)
      throw new AppError("Invalid data");

    if (type !== cardToEdit.type) {
      updatedData.type = type;
    }

    // cost management

    if (typeof cost !== "string" || Number(cost) < 0 || Number(cost) > 999999)
      throw new AppError("Invalid data");
    if (Number(cost) !== Number(cardToEdit.cost)) {
      updatedData.cost = Number(cost);
    }

    //ability, additionnal info, decksids
    // Ability validation
    if (
      ability &&
      (typeof ability !== "string" ||
        ability.trim().length < 5 ||
        ability.trim().length > 100)
    ) {
      throw new AppError("Invalid data ...");
    }
    if (ability !== cardToEdit.ability) {
      updatedData.ability = ability;
    }

    // DecksIds validation

    // three cases : the number is in the new array and the old one (in this case do nothing)
    // the number is in the new arr and not the old one, then add it
    // a number is in the old array but not in the new one then remove it
    if (decksIds) {
      const parsedDecksIds: string[] = JSON.parse(decksIds);
      if (!Array.isArray(parsedDecksIds)) {
        throw new AppError("Invalid decks data format");
      }

      parsedDecksIds.forEach((id) => {
        if (typeof id !== "string" || id.trim().length === 0) {
          throw new AppError("Invalid deck ID in decks data");
        }
      });
      if (parsedDecksIds.sort() !== cardToEdit.decksIds.sort())
        updatedData.decksIds = parsedDecksIds;
      else updatedData.decksIds = cardToEdit.decksIds;
    }

    // Additional Info validation
    const parsedAdditionalInfo: {
      category: string;
      value: number;
      id: string;
    }[] = additionalInfo ? JSON.parse(additionalInfo) : [];
    console.log(`parsed additional info ${parsedAdditionalInfo}`);
    try {
      if (!Array.isArray(parsedAdditionalInfo)) {
        throw new AppError("Invalid additional info format");
      }
      if (parsedAdditionalInfo.length >= 1) {
        parsedAdditionalInfo.forEach((info) => {
          if (
            typeof info.category !== "string" ||
            info.category.trim().length < 3 ||
            info.category.trim().length > 30 ||
            typeof info.value !== "number" ||
            isNaN(info.value) ||
            info.value < 0 ||
            typeof info.id !== "string" ||
            info.id.trim().length === 0
          ) {
            throw new AppError("Invalid additional info data");
          }
        });
        if (parsedAdditionalInfo !== cardToEdit.additionalInfo) {
          updatedData.additionalInfo = parsedAdditionalInfo;
        }
      }
      if (parsedAdditionalInfo.length === 0) {
        updatedData.additionalInfo = [];
      }

      if (Object.keys(updatedData).length === 0)
        throw new AppError("Something went wrong : please retry later");
      const updatedCard = await Card.findByIdAndUpdate(
        cardToEdit._id,
        updatedData,
        { new: true },
      ).set("iconSrc", updatedData.icon);
      // console.error(updatedDeck.slug)
      // revalidatePath(`/dashobard/decks/edit/${updatedDeck.slug}`);

      return { success: true, slug: updatedCard.slug };
    } catch (err) {
      console.error("Error while creating the post :", err);
      if (err instanceof AppError) {
        return { success: false, error: err.message };
      }
      throw new Error("An error occurred while editing the card.");
    }
  } catch (err) {
    console.error(err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }
    throw new Error("An error occurred while editing the card.");
  }
}

export async function deleteCard(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    await connectToDB();

    //Add when user has been added
    //   const user = await sessionInfo();

    // if (!user) {
    //   throw new AppError("Authentication required.");
    // }

    const card = await Card.findById(id);
    if (!card) {
      throw new AppError("Card not found");
    }

    await Card.findByIdAndDelete(id);

    //Delete cover img
    if (!card.illustrationSrc) {
      throw new AppError(`Something went wrong...`);
    }
    const fileName = card.illustrationSrc.split("/").pop();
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
    if (card.iconSrc) {
      const fileNameIcon = card.iconSrc.split("/").pop();
      const deleteIconUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${fileNameIcon}`;

      const iconResponse = await fetch(deleteIconUrl, {
        method: "DELETE",
        headers: <Record<string, string>>{
          AccessKey: process.env.BUNNY_STORAGE_API_KEY,
        },
      });
      if (!iconResponse.ok) {
        throw new AppError(
          `Failed to delete icon : ${iconResponse.statusText}`,
        );
      }
    }

    revalidatePath(`/dashboard/cards`);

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

export async function deleteCards(
  cardsIds: string[],
): Promise<{ success: boolean; error?: string }> {
  try {
    await connectToDB();

    for (const id of cardsIds) {
      const card = await Card.findById(id);
      if (!card) {
        throw new AppError("Card not found");
      }
      if (!card.illustrationSrc) {
        throw new AppError(`Something went wrong...`);
      }
      const fileName = card.illustrationSrc.split("/").pop();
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
      if (card.iconSrc) {
        const fileNameIcon = card.iconSrc.split("/").pop();
        const deleteIconUrl = `${process.env.BUNNY_STORAGE_HOST}/${process.env.BUNNY_STORAGE_ZONE}/${fileNameIcon}`;

        const iconResponse = await fetch(deleteIconUrl, {
          method: "DELETE",
          headers: <Record<string, string>>{
            AccessKey: process.env.BUNNY_STORAGE_API_KEY,
          },
        });
        if (!iconResponse.ok) {
          throw new AppError(
            `Failed to delete icon : ${iconResponse.statusText}`,
          );
        }
      }
    }

    await Card.deleteMany({ _id: { $in: cardsIds } });

    revalidatePath(`/dashboard/cards`);

    return { success: true };
  } catch (err) {
    console.error("Error while deleting the cards :", err);
    if (err instanceof AppError) {
      return { success: false, error: err.message };
    }

    console.error(err);
    throw new Error("An error occured while deleting the cards");
  }
}
