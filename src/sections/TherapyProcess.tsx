import { ReactNode } from "react";
import { Link } from "react-router";
import processBackground from "../assets/images/process_background.webp";

type StepProps = {
  number: number;
  color: string;
  title: string;
  text: string;
  children?: ReactNode;
};

function Step({ number, color, title, text, children }: StepProps) {
  return (
    <li className="flex flex-col items-start rounded-2xl bg-white p-6 shadow-lg lg:p-8">
      <span
        className={`flex size-14 items-center justify-center rounded-full bg-${color} font-sans-black text-2xl text-white`}
      >
        {number}
      </span>
      <h3 className="mt-6 font-sans-black text-2xl tracking-tighter text-gray-900 2xl:text-3xl">
        {title}
      </h3>
      <p className="mb-8 mt-2 text-gray-700 2xl:text-lg">{text}</p>
      {children && <div className="mt-auto">{children}</div>}
    </li>
  );
}

type Props = {
  therapistName: string;
  /** Left out when the therapist has no intake form yet */
  onOpenForm?: () => void;
};

/** How a visitor gets from the therapist's profile to a first session. */
function TherapyProcess({ therapistName, onOpenForm }: Props) {
  return (
    <section>
      <h2 className="py-8 text-center font-sans-black text-5xl tracking-tighter text-gray-900 opacity-90 2xl:text-6xl">
        Process
      </h2>
      <ol
        className="mx-4 mb-20 grid gap-4 rounded-3xl bg-cover bg-center p-4 sm:p-8 md:mx-[5dvw] md:grid-cols-3 md:gap-6 lg:p-14"
        style={{ backgroundImage: `url(${processBackground})` }}
      >
        <Step
          number={1}
          color="mango"
          title="Reach Out"
          text="Write to us or call us, and tell us what you are looking for."
        >
          <Link
            to="/contact"
            className="inline-block rounded-full border-2 border-gray-900 px-7 py-2.5 font-medium text-gray-900 hover:bg-gray-900 hover:text-white"
          >
            Contact Us
          </Link>
        </Step>
        <Step
          number={2}
          color="sunset"
          title="Fill Intake Form"
          text={
            onOpenForm
              ? `A few questions that help ${therapistName} understand what you need.`
              : `We send you the form for ${therapistName} after you reach out.`
          }
        >
          {onOpenForm && (
            <button
              type="button"
              onClick={onOpenForm}
              className="rounded-full border-2 border-mango bg-mango px-7 py-2.5 font-medium text-gray-900 hover:border-gray-900"
            >
              Fill the Form
            </button>
          )}
        </Step>
        <Step
          number={3}
          color="iris"
          title="Schedule a Session"
          text="We get back to you, and together we find a day and time for your first session."
        />
      </ol>
    </section>
  );
}

export default TherapyProcess;
