export interface ExhibitionDto {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  curator: string;
  galleryHall: string;
  dateRange: string;
  description: string;
  coverImagePath: string;
  totalSeats: number;
  reservedSeats: number;
  availableSeats: number;
  status: string;
}

export interface IssuedTicketDto {
  ticketCode: string;
  exhibitionTitle: string;
  galleryHall: string;
  visitorName: string;
  visitorEmail: string;
  visitDate: string;
  timeSlot: string;
  guests: number;
  issuedAt: string;
  storageSource: "postgresql" | "demonstrative-fallback";
}
