import type { BundledLanguage } from "shiki";
import { codeToHtml } from "shiki";

type CodeBlockProps = {
  children: string;
  lang?: BundledLanguage;
};

export default async function CodeBlock({
  children,
  lang = "jsx",
}: CodeBlockProps) {
  const out = await codeToHtml(children, {
    lang,
    theme: "github-dark",
  });

  return (
    <div
      className="p-4 w-full overflow-auto bg-[#24292e] text-xs"
      dangerouslySetInnerHTML={{ __html: out }}
    />
  );
}
