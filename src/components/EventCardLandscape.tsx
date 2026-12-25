import { useEffect, useState } from "react";
import { BASE_URL } from "../config";
import { formatEventDate } from "../utils/formatDate";

type EventType = {
  id: number;
  name: string;
  imgUrl: string;
  date: string;
  amount: string;
  numberOfSlots: string;
  timing: string;
  details: string;
  isRegisterOption: boolean;
  link:string;
};

function EventCardLandscape({
  name,
  imgUrl,
  date,
  amount,
  numberOfSlots,
  timing,
  details,
  isRegisterOption,
  link,
}: EventType) {
  return (
    <div className="flex flex-col gap-8 py-8 md:h-96 md:flex-row lg:gap-12 xl:gap-16">
      <div className={`w-full md:w-5/12 lg:w-4/12`}>
        <div className={`md:h-4/5 xl:h-full`}>
          <img className="h-full w-full object-fill" src={`${BASE_URL}${imgUrl}`} alt={name} />
        </div>
      </div>
      <div className="flex w-full flex-col space-y-8 md:col-span-8 md:w-7/12 lg:w-8/12">
        <div className="flex w-full flex-wrap items-center justify-between">
          <div className="font-sans-black tracking-tighter text-gray-900 opacity-90">
            <div className="text-3xl lg:text-4xl 2xl:text-5xl">{name}</div>
            {numberOfSlots && (
              <div className="text-lg 2xl:text-xl">{`Slots: ${numberOfSlots} Seats`}</div>
            )}
          </div>
          <div className="font-sans-black text-xl tracking-tighter text-gray-900 opacity-90 lg:text-2xl 2xl:text-3xl">
            {amount}
          </div>
        </div>
        <div className="flex break-words">{details}</div>
        <div className="flex flex-wrap items-center justify-between font-sans-black text-lg tracking-tighter text-gray-900 opacity-90 2xl:text-xl">
          <div>{timing && `Time: ${timing}`}</div>
          <div>{date}</div>
        </div>
        {isRegisterOption && (
          <div className="flex items-center justify-end">
            <a href={link} target="_blank" rel="noopener noreferrer">
              <button
                type="button"
                className="rounded-xl bg-mango px-8 py-2 lg:text-lg 2xl:text-xl"
              >
                Register
              </button>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EventsList() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${BASE_URL}/api/events/upcoming/`)
      .then((res) => res.json())
      .then((data) => {
        const formattedEvents = data.map((event: any) => ({
          id: event.id,
          name: event.title,
          imgUrl: event.image, // direct image URL
          date: formatEventDate(event.date),
          amount: event.amount || "",
          numberOfSlots: event.number_of_slots || "",
          timing: event.timing || "",
          details: event.description,
          isRegisterOption: event.is_register_option,
          link: event.link || "", 
        }));
        setEvents(formattedEvents);
        setLoaded(true);
      })
      .catch((err) => console.error("Failed to fetch upcoming events", err));
  }, []);

  return (
    <div className="flex flex-col">
      {loaded && events.length === 0 && (
        <p className="pt-8 text-lg">
          No event is planned right now. New events are announced here and on
          our Instagram.
        </p>
      )}
      {events.map((event) => (
        <EventCardLandscape key={event.id} {...event} />
      ))}
    </div>
  );
}
