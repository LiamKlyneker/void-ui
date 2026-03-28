"use client";

import AutoComplete, { AutoCompleteItem } from "@/void-ui/auto-complete";
import { useState } from "react";

export default function AutoCompleteWithCustomItems() {
  const [value, setValue] = useState("");
  return (
    <AutoComplete
      placeholder="Type here..."
      onValueChange={setValue}
      value={value}
      className="w-full"
      removeItemsDefaultStyles
    >
      <AutoCompleteItem value="apple" customLabel="Custom Apple Item">
        Custom Apple Item
      </AutoCompleteItem>
      <AutoCompleteItem value="banana" customLabel="Custom Banana Item">
        Custom Banana Item
      </AutoCompleteItem>
    </AutoComplete>
  );
}
