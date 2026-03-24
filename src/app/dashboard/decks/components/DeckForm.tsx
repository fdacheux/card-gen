"use client";
import defaultDeck from "@/src/app/assests/mockDeckData";
import { FormEvent, useRef, useState } from "react";
import { addDeck } from "@/src/lib/serverActions/decks/decksServerActions";
import { useRouter } from "next/navigation";
import handleTextOverflow from "@/src/lib/utils/handleTextOverflow";
import { editDeck } from "@/src/lib/serverActions/decks/decksServerActions";

export default function DeckForm({
  stringifiedDeckData,
  isEdit,
}: {
  stringifiedDeckData?: string | null;
  isEdit?: boolean;
}) {
  const router = useRouter();
  const deckData = isEdit ? JSON.parse(stringifiedDeckData!) : defaultDeck;
  const { title, description, coverImg, mainTypes, typeIcon } = deckData;
  const coverImgRef = useRef<HTMLImageElement>(null);
  const coverImgSrcDisplayText = useRef<HTMLParagraphElement>(null);
  const coverImgUploadValidationText = useRef<HTMLElement>(null);
  const typeIconDisplay = useRef<HTMLImageElement>(null);
  const typeIconSrcDisplayText = useRef<HTMLParagraphElement>(null);
  const typeIconUploadValidationText = useRef<HTMLParagraphElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const serverValidationText = useRef<HTMLSpanElement>(null);
  const [formData, setFormData] = useState({
    title,
    description,
    coverImg,
    mainTypes,
    typeIcon,
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  function generateChosenCoverImgTxt(coverImg: string) {
    if (stringifiedDeckData && coverImg) {
      return `Chosen cover image : ${handleTextOverflow(70, coverImg)}`;
    } else if (!stringifiedDeckData) {
      return `Example of cover image : ${handleTextOverflow(70, coverImg)}`;
    } else {
      return "No chosen cover image";
    }
  }

  function generateChosenIconTxt(typeIcon: string) {
    if (stringifiedDeckData && typeIcon) {
      return `Chosen type icon : ${handleTextOverflow(180, typeIcon)}`;
    } else if (!stringifiedDeckData) {
      return `Example of type icon : ${handleTextOverflow(180, typeIcon)}`;
    } else {
      return "No chosen type icon";
    }
  }

  function handleTypeIconChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleChange(e);
    const file = e.target.files?.[0];
    if (!file) return;
    const validIconTypes = ["image/png"];

    if (!validIconTypes.includes(file.type)) {
      typeIconUploadValidationText!.current!.textContent =
        "Please upload a valid image (PNG only)";
      e.target.value = "";
      return;
    } else {
      typeIconUploadValidationText!.current!.textContent = "";
    }

    const img = new Image();
    img.addEventListener("load", checkImgSizeOnLoad);
    function checkImgSizeOnLoad() {
      if (img.width > 600 || img.height > 600) {
        typeIconUploadValidationText!.current!.textContent =
          "Image exceeds 600*600 dimensions";
        typeIconSrcDisplayText!.current!.textContent = `No chosen type icon.`;
        typeIconDisplay!.current!.src = "/nofile.png";

        e.target.value = "";
        URL.revokeObjectURL(img.src);
        return;
      } else {
        typeIconUploadValidationText!.current!.textContent = "";
        URL.revokeObjectURL(img.src);
      }
    }
    img.src = URL.createObjectURL(file);
    typeIconSrcDisplayText!.current!.textContent = `Chosen type icon : ${file.name}`;
    typeIconDisplay!.current!.src = img.src;
  }

  function handleCoverImgChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleChange(e);
    const file = e.target.files?.[0];
    if (!file) return;
    const validImageTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!validImageTypes.includes(file.type)) {
      coverImgUploadValidationText!.current!.textContent =
        "Please upload a valid image (JPEG, PNG or WEBP)";
      e.target.value = "";
      return;
    } else {
      coverImgUploadValidationText!.current!.textContent = "";
    }

    const img = new Image();
    img.addEventListener("load", checkImgSizeOnLoad);
    function checkImgSizeOnLoad() {
      if (img.width > 1200 || img.height > 720) {
        coverImgUploadValidationText!.current!.textContent =
          "Image exceeds 1200*720 dimensions";
        coverImgSrcDisplayText!.current!.textContent = `No chosen cover image.`;
        coverImgRef!.current!.src = "/noimg.png";

        e.target.value = "";
        URL.revokeObjectURL(img.src);
        return;
      } else {
        coverImgUploadValidationText!.current!.textContent = "";
        URL.revokeObjectURL(img.src);
      }
    }
    img.src = URL.createObjectURL(file);
    coverImgSrcDisplayText!.current!.textContent = `Chosen cover image : ${file.name}`;
    coverImgRef!.current!.src = img.src;
  }

  function prepareEdit(formData: FormData) {
    const readableFormData = Object.fromEntries(formData);
    const coverImgData = readableFormData.coverImg as File;
    const typeIconData = readableFormData.typeIcon as File;
    const titleData = readableFormData.title as string;
    const descriptionData = readableFormData.description as string;
    const mainTypesData = readableFormData.type as string;
    if (
      coverImgData.size === 0 &&
      titleData.trim() === deckData.title.trim() &&
      descriptionData.trim() === deckData.description.trim() &&
      mainTypesData.trim() === deckData.mainTypes.trim() &&
      typeIconData.size === 0
    ) {
      serverValidationText!.current!.textContent =
        "You must make a change before submitting";
      return;
    }

    formData.set("deckToEditStringified", JSON.stringify(deckData));
  }
  function prepareCreate(formData: FormData) {
    formData.append("createdAt", new Date().toISOString());
  }
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement> | FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();
    e.nativeEvent.stopImmediatePropagation();
    const formData = new FormData(e.currentTarget);

    if (isEdit) {
      prepareEdit(formData);
    } else {
      prepareCreate(formData);
    }

    serverValidationText!.current!.textContent = "";
    submitButtonRef!.current!.textContent = "Saving Deck ...";
    submitButtonRef!.current!.disabled = true;

    try {
      let result;
      if (isEdit) {
        result = await editDeck(formData);
      } else {
        result = await addDeck(formData);
      }

      if (!result?.error && result?.success) {
        submitButtonRef!.current!.textContent = "Deck saved ✅";
        let countdown = 3;
        serverValidationText!.current!.textContent = `Redirecting in ${countdown}...`;
        const interval = setInterval(() => {
          countdown -= 1;
          serverValidationText!.current!.textContent = `Redirecting in ${countdown}...`;

          if (countdown === 0) {
            clearInterval(interval);
            // router.push(`/cards/${result.id}`);
            router.push(`/dashboard/decks`);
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
    //submit form data to server
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(e);
      }}
      className="flex flex-col gap-y-2 w-90 md:w-110 lg:w-130 "
    >
      <div className="f-input-container">
        <label htmlFor="title" className="f-label">
          Deck name
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className="f-input"
          placeholder="Enter deck title"
          value={formData.title}
          maxLength={40}
          minLength={3}
          onChange={handleChange}
          required
        />
      </div>
      <div className="f-input-container">
        <label htmlFor="description" className="f-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="f-input"
          placeholder="Enter deck description"
          value={formData.description}
          maxLength={500}
          minLength={3}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-5">
        <label htmlFor="coverImg" className="f-file-input-label">
          <img src="/upload-mini.svg" alt="" className="h-6" /> Upload a cover
          image (required)
        </label>
        <div className="f-preview-img-container">
          <div className="border border-gray-400 shadow rounded-sm h-[80px] w-[108px] min-w-[108px] overflow-hidden">
            <img
              src={coverImg ? coverImg : ""}
              alt=""
              ref={coverImgRef}
              className="h-[80px] w-[106px] object-cover"
            />
          </div>
          <p
            className="text-sm italic text-slate-700"
            ref={coverImgSrcDisplayText}
          >
            {generateChosenCoverImgTxt(coverImg)}
          </p>
        </div>
        <input
          type="file"
          id="coverImg"
          name="coverImg"
          className="f-input hidden"
          onChange={handleCoverImgChange}
        ></input>
        <span
          className="f-img-validation-p"
          ref={coverImgUploadValidationText}
        ></span>
      </div>
      <div className="f-input-container">
        <label htmlFor="mainTypes" className="f-label">
          Main type(s) (optionnal)
        </label>
        <input
          id="mainTypes"
          name="mainTypes"
          type="text"
          className="f-input"
          placeholder="Enter deck main type(s)"
          minLength={2}
          maxLength={20}
          value={formData.mainTypes}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        {" "}
        <label className="f-file-input-label" htmlFor="typeIcon">
          <img src="/upload-mini.svg" alt="" className="h-6" />
          Upload an icon (optionnal)
        </label>
        <div className="f-preview-img-container">
          <div className="border border-gray-400 shadow rounded-sm h-10 w-10 p-1">
            <img
              src={typeIcon ? typeIcon : ""}
              alt=""
              ref={typeIconDisplay}
              className="cover"
            />
          </div>
          <p
            className="text-sm italic text-slate-700"
            ref={typeIconSrcDisplayText}
          >
            {generateChosenIconTxt(typeIcon)}
          </p>
        </div>
        <input
          type="file"
          name="typeIcon"
          id="typeIcon"
          className="w-full border border-gray-300 rounded px-3 py-2 hidden"
          onChange={handleTypeIconChange}
        ></input>
        <span
          className="f-img-validation-p"
          ref={typeIconUploadValidationText}
        ></span>
      </div>
      <span
        ref={serverValidationText}
        className="text-red-500 italic text-sm"
      ></span>
      <button
        type="submit"
        ref={submitButtonRef}
        className="bg-blue-500 text-white font-semibold px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
      >
        {isEdit ? "Save changes" : "Save new deck"}
      </button>
    </form>
  );
}
