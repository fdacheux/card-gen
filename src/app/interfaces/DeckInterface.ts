interface DeckInterface {
  _id?: string | null;
  slug: string;
  userId: string | null;
  title: string;
  description: string;
  coverImg: string;
  typeIcon?: string;
  mainTypes?: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export default DeckInterface;