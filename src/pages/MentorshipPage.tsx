import { Link } from "react-router";
import {
  ChatBubbleLeftRightIcon,
  LifebuoyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import heroImgSrc from "../assets/images/ourcollectives_hero.webp";
import sharingGroupImgSrc from "../assets/images/sharing_group.png";
import saanjhLogo from "../assets/images/saanjh_logo.png";
import HalfSun from "../components/HalfSun";
import usePageMeta from "../hooks/usePageMeta";

const EMAIL = "saanjhwellness@gmail.com";
const EMAIL_SUBJECT = "Joining Saanjh Mentorship";
const EMAIL_BODY = `Hi Saanjh team,

I would like to join Saanjh Mentorship.

Name:
City:
College and year of study, or experience as a therapist:

(Please attach your updated CV before sending.)
`;
const JOIN_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

const VALUES = [
  { name: "Social justice", color: "bg-mango/20" },
  { name: "Inclusivity", color: "bg-sunset/20" },
  { name: "Anti-oppressive", color: "bg-iris/20" },
  { name: "Intersectionality", color: "bg-sapphire/10" },
  { name: "Collaboration", color: "bg-mango/20" },
  { name: "Reflexivity", color: "bg-sunset/20" },
  { name: "Accountability", color: "bg-iris/20" },
];

const INCLUDED = [
  {
    title: "Support before and after sessions",
    description:
      "One month of pre and post session support. Master’s students can offer pro bono therapy if it is part of their college work, and they get this support for as long as they offer the sessions.",
    Icon: LifebuoyIcon,
    color: "bg-mango/20",
  },
  {
    title: "Mock sessions",
    description:
      "Practise being in the room before you are in it with a client.",
    Icon: UserGroupIcon,
    color: "bg-sunset/20",
  },
  {
    title: "Regular conversations with an experienced therapist",
    description:
      "Bring any questions or doubts you may have. This time is separate from supervision.",
    Icon: ChatBubbleLeftRightIcon,
    color: "bg-iris/20",
  },
];

const COLLECTIVE_BENEFITS = [
  "No revenue-share",
  "Collaborative events",
  "Referral network",
  "Supervision and trainings",
  "Continually evolving resources",
];

const STEPS = [
  "Send your updated CV",
  "Attend a quick interview call",
  "Begin onboarding together",
];

const headingClass =
  "font-sans-black text-4xl tracking-tighter text-gray-900 md:text-5xl";
const cardTitleClass =
  "font-sans-black text-2xl tracking-tighter text-gray-900";
const joinButtonClass =
  "inline-block rounded-full bg-gray-900 px-8 py-3 text-lg font-bold text-white shadow-md transition-colors hover:bg-gray-700 active:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sapphire focus-visible:ring-offset-2";

export default function MentorshipPage() {
  usePageMeta({
    title: "Saanjh Mentorship",
    description:
      "Saanjh Mentorship helps final year Master’s students and new therapists in India find their footing, with session support, mock sessions and experienced therapists to talk to.",
  });

  return (
    <div className="overflow-x-clip bg-white text-gray-900">
      {/* Hero */}
      <section
        className="relative flex min-h-svh items-center justify-center bg-cover bg-center px-4 py-24 text-center text-white"
        style={{ backgroundImage: `url(${heroImgSrc})` }}
      >
        {/* Soft shade behind the text only, so the painting keeps its colours */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.22),transparent_60%)]" />
        <div className="relative max-w-4xl">
          <h1
            className="font-sans-black text-5xl tracking-tighter drop-shadow-lg md:text-8xl"
            data-aos="fade-up"
          >
            Saanjh Mentorship
          </h1>
          <p
            className="mx-auto mb-8 mt-6 max-w-2xl text-balance text-lg drop-shadow md:text-2xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            A space for new therapists to get support and find their footing
          </p>
          <div data-aos="fade-up" data-aos-delay="200">
            <a
              href={JOIN_LINK}
              className="inline-block rounded-full border border-white/30 bg-white/20 px-8 py-3 text-lg font-bold shadow-lg backdrop-blur-md transition-colors hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Join the Mentorship
            </a>
          </div>
        </div>
      </section>

      {/* Vision, mission and values */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-8 shadow-xl" data-aos="fade-up">
          <HalfSun className="mb-4 size-14 text-mango" />
          <h2 className={cardTitleClass}>Vision</h2>
          <p className="mt-3 text-gray-700">
            To create a space where final year Master’s students and new
            therapists get the support and scaffolding to set up their private
            practice, while also building community.
          </p>
        </div>
        <div
          className="rounded-2xl bg-white p-8 shadow-xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <HalfSun className="mb-4 size-14 text-sunset" />
          <h2 className={cardTitleClass}>Mission</h2>
          <ul className="mt-3 list-outside list-disc space-y-2 pl-5 text-gray-700 marker:text-sunset">
            <li>
              Give new therapists access to experienced therapists, to better
              understand how therapy works
            </li>
            <li>Provide a toolkit that helps in setting up private practice</li>
          </ul>
        </div>
        <div
          className="rounded-2xl bg-white p-8 shadow-xl"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <HalfSun className="mb-4 size-14 text-iris" />
          <h2 className={cardTitleClass}>Our Values</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {VALUES.map((value) => (
              <li
                key={value.name}
                className={`rounded-full px-4 py-1 text-sm ${value.color}`}
              >
                {value.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What it includes */}
      <section className="bg-pink-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <h2 className={headingClass} data-aos="fade-up">
                What You Get
              </h2>
              <ul className="mt-10 space-y-8">
                {INCLUDED.map(({ title, description, Icon, color }) => (
                  <li key={title} className="flex gap-4" data-aos="fade-up">
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-full ${color}`}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold">{title}</h3>
                      <p className="mt-1 max-w-prose text-gray-700">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <img
              src={sharingGroupImgSrc}
              alt="Four people sitting in a circle, talking"
              className="mx-auto w-full max-w-lg"
              data-aos="fade-up"
            />
          </div>

          <div className="mt-16 border-t border-gray-300 pt-8">
            <h3 className={cardTitleClass}>
              Plus all the benefits of being in the Collective
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-gray-700">
              {COLLECTIVE_BENEFITS.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <Link
              to="/our-collectives"
              className="mt-6 inline-block font-bold underline decoration-mango decoration-2 underline-offset-4 hover:decoration-sunset"
            >
              See Our Collective
            </Link>
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className={headingClass} data-aos="fade-up">
          How to Join
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <div data-aos="fade-up">
            <h3 className={cardTitleClass}>Who can join</h3>
            <ul className="mt-3 list-outside list-disc space-y-2 pl-5 text-lg text-gray-700 marker:text-mango">
              <li>
                Final year Master’s students in counselling or clinical
                psychology
              </li>
              <li>Therapists with less than 1 year of experience</li>
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className={cardTitleClass}>Membership fee</h3>
            <p className="mt-3 text-lg text-gray-700">
              <span className="font-sans-black text-4xl tracking-tighter text-gray-900">
                ₹5,000
              </span>{" "}
              per month
            </p>
            <p className="mt-2 text-gray-700">
              Once the mentorship is over, you can move to the regular
              Collective fee.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid gap-1 md:grid-cols-3" data-aos="fade-up">
          {STEPS.map((step, index) => (
            <li
              key={step}
              className="relative flex h-28 items-center justify-center bg-sunset px-12 text-center font-sans-black text-xl tracking-tighter"
            >
              <span
                className="absolute start-1 top-1 flex size-8 items-center justify-center bg-white text-base"
                aria-hidden="true"
              >
                {index + 1}.
              </span>
              {step}
            </li>
          ))}
        </ol>

        <div className="mt-12 max-w-3xl" data-aos="fade-up">
          <h3 className={cardTitleClass}>What this is not</h3>
          <p className="mt-3 text-lg text-gray-700">
            This is not a training program in any specific modality, and it is
            not an internship.
          </p>
        </div>
      </section>

      {/* Join banner */}
      <section className="bg-pink-50 px-6 py-20">
        <div
          className="mx-auto flex max-w-5xl flex-col items-center gap-10 rounded-3xl bg-white p-8 text-center shadow-xl md:flex-row md:p-12 md:text-left"
          data-aos="fade-up"
        >
          <img
            src={saanjhLogo}
            alt=""
            className="size-44 object-cover md:size-52"
          />
          <div className="min-w-0">
            <h2 className={headingClass}>Want to join the Mentorship?</h2>
            <p className="mb-8 mt-4 text-xl text-gray-700">
              Reach out and start the conversation.
            </p>
            <a href={JOIN_LINK} className={joinButtonClass}>
              Email Us to Join
            </a>
            <p className="mt-4 text-sm text-gray-600">
              This opens your email app. You can also write to {EMAIL}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
