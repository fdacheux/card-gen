interface CardInterface {
  _id?: string | null;
  userId?: string | null;
  deckId?: string | null;
  title: string;
  slug?: string;
  index?: number;
  icon?: File;
  iconSrc?: string;
  illustration?: File;
  illustrationSrc?: string;
  type?: string;
  cost?: string;
  ability?: string;
  description: string;
  additionalInfo?: { category: string; value: number; id: string }[];
  decksIds?: string[];
  decksNames?: string[];
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export default CardInterface;
