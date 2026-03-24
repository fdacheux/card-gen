"use client";
import defaultCard from "@/src/app/assests/mockCardData";
import CardInterface from "@/src/app/interfaces/CardInterface";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { v4 } from "uuid";
import {
  addCard,
  editCard,
} from "@/src/lib/serverActions/cards/cardsServerActions";
import DeckInterface from "@/src/app/interfaces/DeckInterface";

export default function CardForm({
  stringifiedCardData,
  parsedDecks,
}: {
  stringifiedCardData?: string | null;
  parsedDecks?: string;
}) {
  const defaultCardData: CardInterface = defaultCard;
  const isEdit = stringifiedCardData ? true : false;
  const cardData = stringifiedCardData ? JSON.parse(stringifiedCardData) : null;
  const {
    title,
    type,
    cost,
    ability,
    description,
    illustrationSrc,
    iconSrc,
    additionalInfo,
    decksIds,
  } = cardData || defaultCardData;
  const router = useRouter();
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const serverValidationText = useRef<HTMLElement>(null);
  const iconUploadValidationText = useRef<HTMLElement>(null);
  const iconDisplay = useRef<HTMLImageElement>(null);
  const iconSrcDisplayText = useRef<HTMLParagraphElement>(null);
  const illustrationUploadValidationText = useRef<HTMLElement>(null);
  const illustrationDisplay = useRef<HTMLImageElement>(null);
  const illustrationSrcDisplayText = useRef<HTMLParagraphElement>(null);
  const additionalInfoRefs = useRef<HTMLSpanElement>(null);
  const [additionalInfos, setAdditionalInfo] = useState<
    { category: string; value: number; id: string }[]
  >(additionalInfo || []);
  const decks: DeckInterface[] = parsedDecks ? JSON.parse(parsedDecks) : [];

  function handleIconChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const validIconTypes = ["image/png"];

    if (!validIconTypes.includes(file.type)) {
      iconUploadValidationText!.current!.textContent =
        "Please upload a valid image (PNG only)";
      e.target.value = "";
      return;
    } else {
      iconUploadValidationText!.current!.textContent = "";
    }

    const img = new Image();
    img.addEventListener("load", checkImgSizeOnLoad);
    function checkImgSizeOnLoad() {
      if (img.width > 600 || img.height > 600) {
        iconUploadValidationText!.current!.textContent =
          "Image exceeds 600*600 dimensions";
        e.target.value = "";
        URL.revokeObjectURL(img.src);
        return;
      } else {
        iconUploadValidationText!.current!.textContent = "";
        URL.revokeObjectURL(img.src);
      }
    }
    img.src = URL.createObjectURL(file);
    iconSrcDisplayText!.current!.textContent = `Chosen file : ${file.name}`;
    iconDisplay!.current!.src = img.src;
  }

  function handleIllustrationChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const validIllustrationTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!validIllustrationTypes.includes(file.type)) {
      illustrationUploadValidationText!.current!.textContent =
        "Please upload a valid image (JPEG, PNG or WEBP)";
      e.target.value = "";
      return;
    } else {
      illustrationUploadValidationText!.current!.textContent = "";
    }

    const img = new Image();
    img.addEventListener("load", checkImgSizeOnLoad);
    function checkImgSizeOnLoad() {
      if (img.width > 1200 || img.height > 720) {
        illustrationUploadValidationText!.current!.textContent =
          "Image exceeds 1200*720 dimensions";
        e.target.value = "";
        URL.revokeObjectURL(img.src);
        return;
      } else {
        illustrationUploadValidationText!.current!.textContent = "";
        URL.revokeObjectURL(img.src);
      }
    }
    img.src = URL.createObjectURL(file);

    illustrationSrcDisplayText!.current!.textContent = `Chosen file : ${file.name}`;
    illustrationDisplay!.current!.src = img.src;
  }

  function handleAddAdditionalInfo(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (additionalInfos.length < 3)
      setAdditionalInfo((prev) => [
        ...prev,
        { category: "", value: 0, id: v4() },
      ]);
    else
      additionalInfoRefs.current!.textContent =
        "You can only add up to 3 additional info fields.";
  }

  function handleRemoveAdditionalInfo(id: string) {
    if (additionalInfos.length <= 3)
      additionalInfoRefs.current!.textContent = "";
    setAdditionalInfo((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

  

    const formData = new FormData(e.currentTarget);
    additionalInfos.forEach((info, index) => {
      const category = formData.get(`category${index}`) as string;
      const value = formData.get(`value${index}`) as string;
      info.category = category;
      info.value = Number(value);
    });

    formData.append("additionalInfo", JSON.stringify(additionalInfos));
    if (!isEdit) formData.append("createdAt", new Date().toISOString());
    const newDecksIds = [];

    newDecksIds.push(...(formData.getAll("decks") as string[]));
    if (newDecksIds && Array.isArray(newDecksIds)) {
      formData.append("decksIds", JSON.stringify(newDecksIds));
    }
    console.log("Form Data Submitted:");
    formData.forEach((value, key) => {
      console.log(`${key}: ${value}`);
    });

    if (isEdit) formData.set("cardToEditStringified", JSON.stringify(cardData));
    if (isEdit) console.log(cardData);

    serverValidationText!.current!.textContent = "";
    submitButtonRef!.current!.textContent = "Saving Post ...";
    submitButtonRef!.current!.disabled = true;

    try {
      let result;
      if (isEdit) {
        result = await editCard(formData);
      } else {
        result = await addCard(formData);
      }

      if (!result?.error && result?.success) {
        submitButtonRef!.current!.textContent = "Card saved ✅";
        let countdown = 3;
        serverValidationText!.current!.textContent = `Redirecting in ${countdown}...`;
        const interval = setInterval(() => {
          countdown -= 1;
          serverValidationText!.current!.textContent = `Redirecting in ${countdown}...`;

          if (countdown === 0) {
            clearInterval(interval);
            // router.push(`/cards/${result.id}`);
            router.push(`/dashboard/cards`);
          }
        }, 1000);
      } else {
        serverValidationText!.current!.textContent = `${result!.error}`;
        submitButtonRef!.current!.textContent = "Submit";
        submitButtonRef!.current!.disabled = false;
      }
    } catch (err) {
      serverValidationText!.current!.textContent = `${err?.toString()}`;
      submitButtonRef!.current!.textContent = "Submit";
      submitButtonRef!.current!.disabled = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-2 max-w-150">
      <div className="f-input-container">
        <label htmlFor="title" className="f-label">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className="f-input"
          placeholder="Enter card title"
          defaultValue={title}
          maxLength={40}
          minLength={3}
          required
        />
      </div>
      <div>
        <label htmlFor="illustration" className="f-file-input-label">
          <img src="/upload-mini.svg" alt="" className="h-6" /> Upload an
          illustration (required)
        </label>
        <div className="f-preview-img-container">
          <div className="border border-gray-400 shadow rounded-sm h-[80px] w-[108px] min-w-[108px] overflow-hidden">
            <img
              src={illustrationSrc ? illustrationSrc : null}
              alt=""
              ref={illustrationDisplay}
              className="h-[80px] w-[106px] object-cover"
            />
          </div>
          <p
            className="text-sm italic text-slate-700"
            ref={illustrationSrcDisplayText}
          >
            {illustrationSrc
              ? `Chosen file : ${illustrationSrc}`
              : "No file chosen"}
          </p>
        </div>
        <input
          type="file"
          id="illustration"
          name="illustration"
          className="f-input hidden"
          required={!isEdit}
          onChange={handleIllustrationChange}
        ></input>
        <span
          className="f-img-validation-p"
          ref={illustrationUploadValidationText}
        ></span>
      </div>

      <div className="mb-3">
        {" "}
        <label className="f-file-input-label" htmlFor="icon">
          <img src="/upload-mini.svg" alt="" className="h-6" />
          Upload an icon (optionnal)
        </label>
        <div className="f-preview-img-container">
          <div className="border border-gray-400 shadow rounded-sm h-10 w-10 p-1">
            <img
              src={iconSrc ? iconSrc : null}
              alt=""
              ref={iconDisplay}
              className="cover"
            />
          </div>
          <p className="text-sm italic text-slate-700" ref={iconSrcDisplayText}>
            {iconSrc ? `Chosen file : ${iconSrc}` : "No file chosen"}
          </p>
        </div>
        <input
          type="file"
          name="icon"
          id="icon"
          className="w-full border border-gray-300 rounded px-3 py-2 hidden"
          onChange={handleIconChange}
        ></input>
        <span
          className="f-img-validation-p"
          ref={iconUploadValidationText}
        ></span>
      </div>
      <div className="f-input-container">
        <label htmlFor="type" className="f-label">
          Type (optionnal)
        </label>
        <input
          id="type"
          name="type"
          type="text"
          className="f-input"
          placeholder="Enter card type"
          minLength={2}
          maxLength={20}
          defaultValue={type}
        />
      </div>
      <div className="f-input-container">
        <label htmlFor="cost" className="f-label">
          Cost
        </label>
        <input
          id="cost"
          name="cost"
          type="number"
          className="f-input"
          placeholder="Enter card cost"
          required
          min={0}
          max={999999}
          defaultValue={cost}
        />
      </div>
      <div className="f-input-container">
        <label htmlFor="ability" className="f-label">
          Special Ability (optionnal)
        </label>
        <textarea
          id="ability"
          name="ability"
          className="f-input"
          placeholder="Enter special ability"
          minLength={3}
          maxLength={40}
          defaultValue={ability}
        ></textarea>
      </div>
      <div className="f-input-container">
        <label htmlFor="description" className="f-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="f-input"
          placeholder="Enter card description"
          defaultValue={description}
          required
          minLength={5}
          maxLength={200}
        ></textarea>
      </div>
      <div>
        <div className="flex justify-between mb-1 flex-wrap">
          <h3 className="font-semibold text-gray-700">
            Additional Information (3 max, optionnal)
          </h3>

          <button
            onClick={handleAddAdditionalInfo}
            className="flex justify-center items-center w-6 h-6 border border-blue-500 rounded-full  bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
          >
            +
          </button>
          <small className="block mb-1 text-gray-500 w-full">
            {" "}
            E.g : Strength, Mana, Power...
          </small>
          <span
            ref={additionalInfoRefs}
            className="italic text-red-500 block h-5 text-sm"
          ></span>
        </div>
        {additionalInfos && additionalInfos.length > 0 ? (
          additionalInfos.map((info, index) => (
            <div key={info.id} className="flex gap-x-2 my-4 relative">
              <div className="w-1/2">
                <label className="f-label" htmlFor={`category${index}`}>
                  Category
                </label>

                <input
                  id={`category${index}`}
                  name={`category${index}`}
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2"
                  placeholder="Mana, Power..."
                  defaultValue={info.category}
                  minLength={3}
                  maxLength={20}
                />
              </div>
              <div className="w-1/2 relative">
                <label className="block mb-1 f-label" htmlFor={`value${index}`}>
                  Value
                </label>
                <input
                  id={`value${index}`}
                  name={`value${index}`}
                  type="number"
                  className="w-1/2 border border-gray-300 rounded px-3 py-2"
                  placeholder="Value"
                  defaultValue={info.value}
                  min={0}
                  max={99}
                />
              </div>
              <button
                type="button"
                onClick={() => handleRemoveAdditionalInfo(info.id)}
                className={`deleteBtn flex justify-center items-center self-end mb-2 w-7 h-7 rounded-full bg-red-500 text-white cursor-pointer hover:bg-red-600`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <span className="italic text-red-500 block h-5 text-sm">
            No additional information to display.
          </span>
        )}
      </div>
      <fieldset className="border border-gray-300 rounded p-3 flex flex-wrap gap-5">
        <legend className="block mb-1 font-semibold text-gray-700">
          Attach to existing deck(s) (optionnal)
        </legend>

        {decks && decks.length > 0 ? (
          decks.map((deck) => (
            <div key={deck._id} className="flex items-center gap-x-2">
              <label htmlFor={deck!._id!} className="cursor-pointer">
                {deck!.title!}
              </label>
              <input
                type="checkbox"
                name="decks"
                id={deck!._id!}
                value={deck!._id!}
                className="cursor-pointer"
                defaultChecked={decksIds.includes(deck._id)}
              />
            </div>
          ))
        ) : (
          <span className="italic text-gray-500 block h-5 text-sm">
            You don&apos;t have any deck yet.
          </span>
        )}
      </fieldset>
      <span
        ref={serverValidationText}
        className="text-red-500 italic text-sm"
      ></span>
      <button
        ref={submitButtonRef}
        type="submit"
        className="bg-blue-500 text-white font-semibold px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
      >
        Save Card
      </button>
    </form>
  );
}
