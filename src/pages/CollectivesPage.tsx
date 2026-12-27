import { useEffect, useState } from "react";
import usePageMeta from "../hooks/usePageMeta";
import { Link } from "react-router";
import { BASE_URL } from "../config";
import TherapyFaq from "../sections/TherapyFaq";

interface Therapist {
  name: string;
  image: string;
  slug: string;
  description: string;
  years_of_experience: string;
}

export default function CollectivesPage() {
  usePageMeta({
    title: "Individual Therapy",
    description:
      "Meet the therapists at Saanjh and learn what individual therapy means to us: a collaborative space between you and your therapist.",
  });

  const [therapists, setTherapists] = useState<Therapist[]>([]);

  useEffect(() => {
    fetch(`${BASE_URL}/api/therapists/`)
      .then((res) => res.json())
      .then((data) => setTherapists(data))
      .catch((err) => console.error("Error fetching therapists:", err));
  }, []);

  return (
    <div className="text-gray-900">
      {/* Hero */}
      <div className="relative mt-16 flex h-[45vh] md:h-[100vh] w-full items-center justify-center bg-[url('/individual_therapy_header.png')] bg-cover bg-center md:mt-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_36%_24%_at_center,rgb(0_0_0/0.35),transparent)]" />
        <h1 className="relative font-sans-black px-4 md:px-0 text-5xl md:text-8xl text-white text-center [text-shadow:0_2px_6px_rgb(0_0_0/0.35),0_4px_32px_rgb(0_0_0/0.45)]">
          Individual Therapy
        </h1>
      </div>

      {/* What Therapy Means To Us */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-0 pb-8 pt-20 md:grid-cols-2 ">
        <div>
          <img
            src="/therapy_visual.png"
            alt="Therapy visual"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="mb-10 font-sans-black text-5xl">
            What Therapy Means To Us
          </h2>
          <p className="text-md leading-relaxed">
            Seeking therapy is usually a difficult space, and one full of questions and confusions. While it is a process of self-improvement, it is also a process of self-discovery and holistic development. 
            <br></br>
            At Saanjh, we believe therapy to be a collaborative space between the therapist and the client. We believe the clients to be the experts of their lives, and the therapists a witness to, and facilitator of change in, their journey. We take a social justice and anti-oppressive stance to therapy, and strongly believe in the power of community.
          </p>
        </div>
      </div>

      {/* Meet Our Therapists */}
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-12">
        <h2 className="mb-10 text-left font-sans-black text-5xl">
          Meet Our Therapists
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {therapists.map((therapist) => (
            <Link
              to={`/services/collectives/${therapist.slug}`}
              key={therapist.slug}
              className="group block overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={therapist.image}
                  alt={therapist.name}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2 p-5">
                <h3 className="font-sans-black text-2xl text-gray-900">
                  {therapist.name}
                </h3>
                <p className="text-md line-clamp-4 leading-relaxed text-gray-600">
                  {therapist.description.split(" ").slice(0, 90).join(" ")}...
                </p>
                <div className="mt-2 font-sans-black text-sm text-mango">
                  {therapist.years_of_experience
                    ? `${therapist.years_of_experience} Years of Experience`
                    : ""}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <TherapyFaq />
    </div>
  );
}
