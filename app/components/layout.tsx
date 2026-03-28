import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "vøid ui | Components",
  // description: "A collection of recipes of a bit complex React components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="max-w-screen-xl mx-auto px-8 flex">
      <aside className="h-[calc(100vh-64px)] border-r py-8 pr-8 max-w-64 flex-1 sticky top-[64px]">
        <p className="font-semibold mb-4 text-sm">Overview</p>
        <nav>
          <ul className="flex flex-col gap-3 [&>li>a:hover]:underline mb-8">
            <li>
              <Link href="/components">Introduction</Link>
            </li>
            <li>
              <Link href="/components/installation">Installation</Link>
            </li>
          </ul>

          <p className="font-semibold mb-4 text-sm">Inputs</p>
          <ul className="flex flex-col gap-3 [&>li>a:hover]:underline mb-8">
            {INPUTS_LIST.map(([name, href]) => (
              <li key={href}>
                <Link href={href}>{name}</Link>
              </li>
            ))}
          </ul>

          <p className="font-semibold mb-4 text-sm">Others</p>
          <ul className="flex flex-col gap-3 [&>li>a:hover]:underline">
            {OTHERS_LIST.map(([name, href]) => (
              <li key={href}>
                <Link href={href}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="p-8 flex-1">{children}</main>
    </div>
  );
}

const INPUTS_LIST = [
  ["Base Input", "/components/base-input"],
  ["Auto Complete", "/components/auto-complete"],
  ["Date Input", "/components/date-input"],
  ["Phone Input", "/components/phone-input"],
  ["Text Input", "/components/text-input"],
];

const OTHERS_LIST = [
  ["Calendar", "/components/calendar"],
  ["CSV Import", "/components/csv-import"],
];
