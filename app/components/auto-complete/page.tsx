import fs from "fs";
import path from "path";
import CodeBlock from "@/void-ui/code-block";
import ComponentsContainer from "../_components/container";
import ComponentShowcase, {
  ComponentShowcaseCodeBlock,
  ComponentShowcaseSpecimen,
} from "../_components/showcase-component";
import AutoCompleteWithSingleItems from "./auto-complete-with-single-items";
import AutoCompleteWithGroupedItems from "./auto-complete-with-grouped-items";
import AutoCompleteWithCustomItems from "./auto-complete-with-custom-items";
import Chip from "@/void-ui/chip";
import ShowcaseCode from "../_components/showcase-code";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/void-ui/table";

export default async function ComponentPage() {
  const {
    autoCompleteComponentToString,
    autoCompleteWithSingleItemsFileToString,
    autoCompleteWithGroupedItemsFileToString,
    autoCompleteWithCustomItemsFileToString,
  } = await readFiles();

  return (
    <ComponentsContainer>
      <div className="mb-8">
        <h2 className="mb-4">AutoComplete</h2>
        <p className="mb-3">
          An input field that suggests options as you type, supports single,
          grouped and custom items, and it is full keyboard navigable ⏤ made
          with:
        </p>
        <ul className="flex gap-2">
          <li>
            <Chip>Radix UI Popover</Chip>
          </li>
          <li>
            <Chip>Radix Icons</Chip>
          </li>
          <li>
            <Chip>cmdk</Chip>
          </li>
        </ul>
      </div>

      <ComponentShowcase>
        <ComponentShowcaseSpecimen>
          <AutoCompleteWithSingleItems />
        </ComponentShowcaseSpecimen>
      </ComponentShowcase>
      <ShowcaseCode>
        <CodeBlock>{autoCompleteWithSingleItemsFileToString}</CodeBlock>
      </ShowcaseCode>

      <section className="mb-8">
        <h3 className="mb-2">Recipe</h3>
        <div className="mb-4">
          <p className="mb-2">1. Install the following dependencies:</p>
          <div className="p-5 bg-slate-800 text-white">
            <code className="text-sm">
              {`pnpm i @radix-ui/react-popover @radix-ui/react-icons cmdk`}
            </code>
          </div>
        </div>

        <div className="mb-4">
          <p className="mb-2">2. You should already have these from vøid-ui:</p>
          <ul>
            <li>The cn utility.</li>
            <li>The BaseInput atom.</li>
            <li>
              The optional tailwind.config.ts if you want it as in the showcase.
            </li>
          </ul>
        </div>

        <p className="mb-2">3. Copy and paste this code:</p>
        <ShowcaseCode>
          <CodeBlock>{autoCompleteComponentToString}</CodeBlock>
        </ShowcaseCode>
      </section>

      <section className="mb-8">
        <h3 className="mb-2">API Reference & Anatomy</h3>
        <p className="mb-2">
          For deep usage check the docs of the libraries used on this component:
        </p>
        <ul className="flex gap-2 mb-8">
          <li>
            <Chip>Radix UI Popover</Chip>
          </li>
          <li>
            <Chip>Radix Icons</Chip>
          </li>
          <li>
            <Chip>cmdk</Chip>
          </li>
        </ul>

        <h4 className="mb-2">{"<AutoComplete />"}</h4>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Default</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>onValueChange</TableCell>
              <TableCell>{"(value: string) => void"}</TableCell>
              <TableCell>-</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>removeItemsDefaultStyles</TableCell>
              <TableCell>Boolean</TableCell>
              <TableCell>-</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>filter</TableCell>
              <TableCell>{'CommandPrimitive["filter"]'}</TableCell>
              <TableCell>-</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      <h4 className="mb-2">{"<AutoCompleteItem />"}</h4>
      <p className="mb-8">
        Accepts the same props as the CommandPrimitive.Item component.
      </p>

      <h4 className="mb-2">{"<AutoCompleteGroup />"}</h4>
      <p className="mb-8">
        Accepts the same props as the CommandPrimitive.Group component.
      </p>

      <h3 className="mb-2">Variants</h3>
      <p className="mb-4">This component has 3 variants:</p>
      <h4 className="mb-2">AutoComplete with Single Items</h4>
      <ComponentShowcase className="mb-12">
        <ComponentShowcaseSpecimen>
          <AutoCompleteWithSingleItems />
        </ComponentShowcaseSpecimen>
        <ComponentShowcaseCodeBlock>
          <CodeBlock>{autoCompleteWithSingleItemsFileToString}</CodeBlock>
        </ComponentShowcaseCodeBlock>
      </ComponentShowcase>

      <h4 className="mb-2">AutoComplete with Grouped Items</h4>
      <ComponentShowcase className="mb-12">
        <ComponentShowcaseSpecimen>
          <AutoCompleteWithGroupedItems />
        </ComponentShowcaseSpecimen>
        <ComponentShowcaseCodeBlock>
          <CodeBlock>{autoCompleteWithGroupedItemsFileToString}</CodeBlock>
        </ComponentShowcaseCodeBlock>
      </ComponentShowcase>

      <h4 className="mb-2">AutoComplete with Custom Items</h4>
      <ComponentShowcase className="mb-12">
        <ComponentShowcaseSpecimen>
          <AutoCompleteWithCustomItems />
        </ComponentShowcaseSpecimen>
        <ComponentShowcaseCodeBlock>
          <CodeBlock>{autoCompleteWithCustomItemsFileToString}</CodeBlock>
        </ComponentShowcaseCodeBlock>
      </ComponentShowcase>
    </ComponentsContainer>
  );
}

async function readFiles(): Promise<{
  autoCompleteComponentToString: string;
  autoCompleteWithSingleItemsFileToString: string;
  autoCompleteWithGroupedItemsFileToString: string;
  autoCompleteWithCustomItemsFileToString: string;
}> {
  const autoCompleteComponentToString = fs.readFileSync(
    path.join(process.cwd(), "/void-ui/auto-complete.tsx"),
    "utf8"
  );
  const autoCompleteWithSingleItemsFileToString = fs.readFileSync(
    path.join(
      process.cwd(),
      "/app/components/auto-complete/auto-complete-with-single-items.tsx"
    ),
    "utf8"
  );
  const autoCompleteWithGroupedItemsFileToString = fs.readFileSync(
    path.join(
      process.cwd(),
      "/app/components/auto-complete/auto-complete-with-grouped-items.tsx"
    ),
    "utf8"
  );
  const autoCompleteWithCustomItemsFileToString = fs.readFileSync(
    path.join(
      process.cwd(),
      "/app/components/auto-complete/auto-complete-with-custom-items.tsx"
    ),
    "utf8"
  );

  return {
    autoCompleteComponentToString,
    autoCompleteWithSingleItemsFileToString,
    autoCompleteWithGroupedItemsFileToString,
    autoCompleteWithCustomItemsFileToString,
  };
}
