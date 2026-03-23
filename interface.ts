export interface VenueItem {
    _id: string,
    name: string,
    address: string,
    district: string,
    province: string,
    postalcode: string,
    tel: string,
    picture: string,
    dailyrate: number,
    __v: number,
    id: string,
    region: string
  }
  
  export interface VenueJson {
    success: boolean,
    count: number,
    pagination: Object,
    data: VenueItem[]
  }

  export interface BookingItem {
    nameLastname: string;
    tel: string;
    venue: string;
    bookDate: string;
  }

export interface BackendBookingItem {
  _id: string;
  bookDate: string;
  user: string;
  campground: {
    _id: string;
    name: string;
    address: string;
    tel: string;
  };
  createdAt: string;
}
