export interface MovieRow {
  id: number;
  title: string;
  year: number;
  watched: Date;
  rating: number;
}

export interface MovieReview {
  movieId: number;
  title: string | undefined;
  yearOfRelease: number | undefined;
  dateOfViewing: string | undefined;
  rating: number | undefined;
  companyList: string[] | undefined;
  location: string | undefined;
  review: string | undefined;
}
