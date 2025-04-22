import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center p-8">
      <div>
        <p className="text-lg text-gray-600 mb-2">Page not found</p>
        <Link
          replace
          href="/"
          className="inline-block bg-ayda-pink-dark text-white px-6 py-3 rounded hover:bg-ayda-blue transition-colors"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
