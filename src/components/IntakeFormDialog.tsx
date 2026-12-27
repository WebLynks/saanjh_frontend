import { useEffect, useRef, useState } from "react";
import paintedStrip from "../assets/images/background_slice.png";

const HEADING_ID = "intake-form-heading";

type Props = {
  /** Public address of the therapist's Google Form */
  url: string;
  therapistName: string;
  open: boolean;
  onClose: () => void;
};

/** Shows a therapist's Google Form on top of the page. */
function IntakeFormDialog({ url, therapistName, open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The form is loaded on the first opening and stays loaded after closing,
  // so nobody loses their answers by closing the window
  const [started, setStarted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const page = document.documentElement;
    setStarted(true);
    element?.showModal();
    page.style.overflow = "hidden";
    return () => {
      page.style.overflow = "";
      element?.close();
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby={HEADING_ID}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-gray-900 backdrop:bg-gray-900/60 md:m-auto md:h-[90dvh] md:max-w-3xl md:rounded-3xl"
    >
      <div className="flex h-full flex-col">
        <div
          className="h-3 shrink-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${paintedStrip})` }}
        />
        <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div>
            <h2
              id={HEADING_ID}
              className="font-sans-black text-2xl tracking-tighter 2xl:text-3xl"
            >
              Intake Form
            </h2>
            <p className="text-gray-700">for {therapistName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-gray-900 px-6 py-2 font-medium text-white hover:bg-gray-700"
          >
            Close
          </button>
        </div>
        <div className="relative min-h-0 flex-1 border-y">
          {!loaded && (
            <p className="absolute inset-x-0 top-1/3 text-center text-gray-700">
              Loading the form...
            </p>
          )}
          {started && (
            <iframe
              src={`${url}${url.includes("?") ? "&" : "?"}embedded=true`}
              title={`Intake form for ${therapistName}`}
              onLoad={() => setLoaded(true)}
              className="relative h-full w-full"
            />
          )}
        </div>
        <p className="shrink-0 px-5 py-3 text-center text-sm text-gray-700">
          Trouble with the form?{" "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-900 underline"
          >
            Open it in a new tab
          </a>
        </p>
      </div>
    </dialog>
  );
}

export default IntakeFormDialog;
