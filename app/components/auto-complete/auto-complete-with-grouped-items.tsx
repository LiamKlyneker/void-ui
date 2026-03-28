"use client";

import AutoComplete, {
  AutoCompleteGroup,
  AutoCompleteItem,
} from "@/void-ui/auto-complete";
import { useState } from "react";

export default function AutoCompleteWithGroupedItems() {
  const [value, setValue] = useState("");
  return (
    <AutoComplete
      placeholder="Type here..."
      onValueChange={setValue}
      value={value}
      className="w-full"
    >
      <AutoCompleteGroup heading="Fruits">
        <AutoCompleteItem value="Apple">Apple</AutoCompleteItem>
        <AutoCompleteItem value="Banana">Banana</AutoCompleteItem>
      </AutoCompleteGroup>
      <AutoCompleteGroup heading="Vegetables">
        <AutoCompleteItem value="Carrot">Carrot</AutoCompleteItem>
        <AutoCompleteItem value="Potato">Potato</AutoCompleteItem>
      </AutoCompleteGroup>
    </AutoComplete>
  );
}
