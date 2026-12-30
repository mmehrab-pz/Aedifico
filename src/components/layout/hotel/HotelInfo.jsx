import React from "react";
import {
  Users,
  LogOut,
  DollarSign,
} from "lucide-react";
import CheckIn from "./hotel-info-card/CheckIn";
import CheckOut from "./hotel-info-card/CheckOut";
import TotalGuests from "./hotel-info-card/TotalGuests";
import TotalAmount from "./hotel-info-card/TotalAmount";

export default function HotelInfo() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <CheckIn />
      <CheckOut />
      <TotalGuests />
      <TotalAmount />
    </section>
  );
}

