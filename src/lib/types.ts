export type Review = {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
};

export type Tutor = {
  id: string;
  name: string;
  subject: string;
  qualifications: string[];
  experience: string;
  availability: string[];
  bio: string;
  reviews: Review[];
  imageId: string;
  hourlyRate: number;
};
