const defaultCard = {
    _id: null,
    title: "Sample Card",
    slug: "sample-card-001",
    userId: null,
    deckId: null,
    iconSrc: "/leaves-icon.svg",
    illustrationSrc: "/images/sample-card-image.png",
    altForIllustration: "Sample card illustration",
    type: "Elf/Druid",
    cost: "2",
    ability: "Add a token 2/2 when played",
    description:            
        "This is a sample description for the card. It provides brief details about the content of the card. lorem ipsum dolor sit amet, consectetur lore",
    additionalInfo: [
        { category: "Power", value: 3, id: "category-1" },
        { category: "Toughness", value: 2, id: "category-2" },
    ],
    decksIds: ["abcddnav3ts"],
    decksNames: ["Sample Deck"],
};

export default defaultCard;