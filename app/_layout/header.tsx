import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b sticky top-0 bg-white z-50">
      <div className="py-2 flex items-center px-8 max-w-screen-xl mx-auto h-[64px]">
        <nav className="flex items-center flex-1">
          <p className="font-bold flex-1 max-w-64 text-slate-900">
            <Link href="/" className="text-xl">
              vøid ui
            </Link>{" "}
            <span className="font-normal text-sm text-gray-400">
              {" _ "}
              by{" "}
              <a
                href="https://www.liamklyneker.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Liam Klyneker
              </a>
            </span>
          </p>
          <ul className="flex px-6 gap-8">
            <li>Home</li>
            <li>Components</li>
            <li>GitHub</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
