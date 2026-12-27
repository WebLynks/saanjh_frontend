import { Link } from "react-router";
import pearlBackgroundImgSrc from "../assets/images/pearl_background.webp";
import HalfSun from "../components/HalfSun";

const FAQ_GROUPS = [
  {
    title: "Getting Started with Therapy",
    color: "text-mango",
    questions: [
      {
        question: "What happens in a counselling session?",
        answer:
          "It’s a space where you can pause and bring whatever feels heavy, confusing, or even unclear. Some days you might have a lot to say, and some days you might not. We sit with whatever comes up, together. Sessions are mostly conversational, mixed with some other activities if you’d like them and if the need arises.",
      },
      {
        question: "How does the counselling process work?",
        answer:
          "Therapy is a space where you can feel heard without judgment and show up however you are feeling. A lot of the work comes from feeling safe and understood. From there, we shape the process based on what you need. This work is not linear, and there is no single right path.",
      },
      {
        question: "Do I need to have a serious problem to start therapy?",
        answer:
          "Not at all. You can come in with anything, even if it feels small or unclear. Therapy can also be a space to understand yourself better.",
      },
      {
        question: "What if I don’t know what to talk about?",
        answer:
          "That’s completely okay. Many people feel this way in the beginning. We can start wherever you are, and your therapist can help by holding the conversation.",
      },
      {
        question: "Is it normal to feel nervous before starting?",
        answer:
          "Yes, very normal. Starting therapy can feel a little unfamiliar. We’ll take it one step at a time.",
      },
    ],
  },
  {
    title: "Safety, Trust, and Confidentiality",
    color: "text-sunset",
    questions: [
      {
        question:
          "Will everything I share be kept confidential? What does confidentiality mean?",
        answer:
          "Confidentiality means what you share stays private. Your information is stored safely and not shared with others. The only exceptions are if there is serious risk of harm either to you or others, or in supervision, where your identity is not shared.",
      },
      {
        question:
          "Why do you ask for an emergency contact? Will you share my information with them?",
        answer:
          "Your emergency contact is only for safety reasons. We don’t share anything with them in regular situations. They are only contacted if there is serious risk, and your therapist will try to inform you first.",
      },
    ],
  },
  {
    title: "Fit and Expectations",
    color: "text-iris",
    questions: [
      {
        question: "How do I know if this is the right kind of support for me?",
        answer:
          "It can take a couple of sessions to get a feel for it. Notice if you feel comfortable and understood. You’re always welcome to share if something doesn’t feel right. If you feel unsafe in any way or unheard, that may be a sign that it is not a good fit. Therapy is not meant to be comfortable all the time, though. Listen to your gut about how you feel in a session, but don’t take discomfort to necessarily mean a poor fit.",
      },
      {
        question: "What if I don’t feel comfortable with my therapist?",
        answer:
          "You can talk about it in the session if you’d like. We can try to adjust things together. If it still doesn’t feel right, it’s okay to look for someone else.",
      },
      {
        question: "How long does therapy take? How many sessions will I need?",
        answer:
          "Therapy usually takes a little time to settle into. There is no specific number of sessions, and it usually depends on what you’re looking for. You and your therapist can check in and decide together as you go. Some therapists do long-term, deep work, which can last some months or even years.",
      },
    ],
  },
  {
    title: "Practical Questions",
    color: "text-sapphire",
    questions: [
      {
        question: "How often will I need to come for sessions?",
        answer:
          "In the beginning, it’s usually helpful to meet regularly, often once a week, as you and your therapist get to know each other. After that, you can decide the pace together, based on your schedule and what feels right for you.",
      },
      {
        question: "Can I ask for advice or solutions in therapy?",
        answer:
          "You and your therapist can work together to understand your options and find what feels right for you. This can include ways of coping or making decisions that fit your life. Therapists don’t give direct advice or solutions, though. Therapy is about working through your emotions and arriving at your own conclusions.",
      },
      {
        question: "How much are the session fees?",
        answer:
          "Session fees vary based on the therapist’s experience. All therapists at Saanjh work on a sliding scale, which means they may have different fee options for people with different needs. Whether a different fee is possible has to be discussed with the therapist personally and is up to their discretion.",
      },
      {
        question:
          "Can session fees be reduced or negotiated? What does sliding scale mean?",
        answer:
          "Session fees are usually fixed and not open for general negotiation. A sliding scale means a few lower fee slots are available for people facing financial difficulty. These are limited and based on need.",
      },
    ],
  },
];

function TherapyFaq() {
  return (
    <section
      aria-labelledby="therapy-faq-heading"
      className="bg-cover bg-center"
      style={{ backgroundImage: `url(${pearlBackgroundImgSrc})` }}
    >
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16">
        <h2 id="therapy-faq-heading" className="font-sans-black text-5xl">
          Before You Begin
        </h2>
        <p className="mt-4 max-w-xl text-lg text-gray-700">
          Starting therapy can bring up a lot of questions. Here are some
          answers to help you settle in.
        </p>

        <div className="mt-12 space-y-12">
          {FAQ_GROUPS.map((group, groupIndex) => (
            <div
              key={group.title}
              className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10"
            >
              <h3 className="font-sans-black text-2xl md:pt-4">
                {group.title}
              </h3>
              <div className="divide-y divide-gray-200 rounded-2xl border border-gray-100 bg-white shadow-md">
                {group.questions.map((item, itemIndex) => (
                  <details
                    key={item.question}
                    className="group"
                    open={groupIndex === 0 && itemIndex === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl px-4 py-4 text-lg font-bold hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sapphire sm:px-6 [&::-webkit-details-marker]:hidden">
                      <HalfSun className={`size-8 shrink-0 ${group.color}`} />
                      <span className="min-w-0">{item.question}</span>
                    </summary>
                    <p className="max-w-prose pb-6 pl-16 pr-4 leading-relaxed text-gray-700 group-open:motion-safe:animate-settle-in sm:pl-[4.5rem] sm:pr-6">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-lg text-gray-700">
          Still unsure about something?{" "}
          <Link
            to="/contact"
            className="font-bold text-gray-900 underline decoration-mango decoration-2 underline-offset-4 hover:decoration-sunset"
          >
            Write to us
          </Link>
        </p>
      </div>
    </section>
  );
}

export default TherapyFaq;
