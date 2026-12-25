import { Link } from "react-router";
import usePageMeta from "../hooks/usePageMeta";

function NotFoundPage() {
  usePageMeta({ title: "Page not found", noIndex: true });

  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 bg-pink-100 px-[10dvw] pt-24 text-center">
      <h1 className="font-sans-black text-5xl tracking-tighter text-gray-900 opacity-90">
        Page not found
      </h1>
      <p className="text-lg">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="rounded-full bg-mango bg-opacity-50 px-6 py-2 font-medium shadow-md"
      >
        Go to the home page
      </Link>
    </div>
  );
}

export default NotFoundPage;
