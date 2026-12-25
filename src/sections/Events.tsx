import { useEffect, useState } from "react";
import pearlBackgroundImgSrc from "../assets/images/pearl_background.webp";
import EventCard from "../components/EventCard";
import { BASE_URL } from "../config";
import { formatEventDate } from "../utils/formatDate";

type EventData = {
  imgUrl: string;
  name: string;
  date: string;
  amount: string;
  numberOfSlots: string;
  timing: string;
  details?: string;
  isRegisterOption?: boolean;
};


function Events({ heading = "Events" }) {
  const [events, setEvents] = useState<EventData[]>([]);

  useEffect(() => {
    fetch(`${BASE_URL}/api/events/completed/`)
      .then((res) => res.json())
      .then((data) => {
        const processed = data.slice(0, 6).map((item: any) => ({
          imgUrl: item.image,  // fallback if imgName missing
          name: item.title,
          date: formatEventDate(item.date),
          amount: item.amount || "",
          numberOfSlots: item.number_of_slots || "",
          timing: item.timing || "",
        }));
        setEvents(processed);
      })
      .catch((err) => console.error("Failed to fetch past events", err));
  }, []);

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${pearlBackgroundImgSrc})`,
      }}
    >
      <div className="px-[10dvw] py-16">
        <div className="font-sans-black text-5xl tracking-tighter text-gray-900 opacity-90 2xl:text-6xl">
          {heading}
        </div>
        <div className="grid grid-cols-3 gap-8 pt-10">
          {events.map((event, index) => (
            <EventCard
              key={index}
              imgUrl={event.imgUrl}
              name={event.name}
              date={event.date}
              amount={event.amount}
              numberOfSlots={event.numberOfSlots}
              timing={event.timing}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Events;
