import Button from "@/void-ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-128px)] max-w-screen-xl mx-auto p-8 flex flex-col justify-center">
      <h1 className="mb-2">vøid ui</h1>
      <p className="mb-6">
        A collection of recipes of a bit complex React components.
      </p>
      <Button asChild>
        <Link href="/components">See Components</Link>
      </Button>
    </main>
  );
}
