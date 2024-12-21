export class Reservation {
  name: string;
  numberOfPeople: number;
  email: string;
  phone: string;
  reservationDate: string; // or Date if you prefer
  reservationTime: string;
  tableType: string;
  requests?: string; // Optional field

  constructor(
    name = '',
    numberOfPeople = 0,
    email = '',
    phone = '',
    reservationDate = '',
    reservationTime = '',
    tableType = '',
    requests = ''
  ) {
    this.name = name;
    this.numberOfPeople = numberOfPeople;
    this.email = email;
    this.phone = phone;
    this.reservationDate = reservationDate;
    this.reservationTime = reservationTime;
    this.tableType = tableType;
    this.requests = requests;
  }
}
