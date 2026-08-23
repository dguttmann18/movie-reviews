export interface MovieRow {
  id: number;
  title: string;
  year: number;
  watched: Date;
  rating: number;
}

export interface Review {
  title: string;
  yearOfRelease: number;
  dateOfViewing: Date;
  rating: number;
  companyList: string[];
  company: string;
  location: string;
  review: string;
}
