"use client";

import AutoComplete, { AutoCompleteItem } from "@/void-ui/auto-complete";
import { useState } from "react";

export default function AutoCompleteWithSingleItem() {
  const [value, setValue] = useState("");
  return (
    <AutoComplete
      placeholder="Type here..."
      onValueChange={setValue}
      value={value}
      className="w-full"
    >
      <AutoCompleteItem value="Apple">Apple</AutoCompleteItem>
      <AutoCompleteItem value="Banana">Banana</AutoCompleteItem>
    </AutoComplete>
  );
}
