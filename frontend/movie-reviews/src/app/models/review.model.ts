export enum MovieReviewField {
  TITLE = 'title',
  YEAR_OF_RELEASE = 'yearOfRelease',
  DATE_OF_VIEWING = 'dateOfViewing',
  RATING = 'rating',
  LOCATION = 'location',
  COMPANY = 'company'
}


export interface MovieRow {
  id: number;
  title: string;
  year: number;
  watched: Date;
  rating: number;
}

export interface MovieReview {
  id: number;
  title: string | undefined;
  yearOfRelease: number | undefined;
  dateOfViewing: string | undefined;
  rating: number | undefined;
  companyList: string[] | undefined;
  location: string | undefined;
  review: string | undefined;
}
