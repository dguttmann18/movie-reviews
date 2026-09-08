export interface MovieRow {
  id: number;
  title: string;
  year: number;
  watched: Date;
  rating: number;
}

export interface MovieReview {
  movieId: number;
  title: string;
  yearOfRelease: number;
  dateOfViewing: Date;
  rating: number;
  companyList: string[];
  location: string;
  review: string;
}
