import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// const twMerge = extendTailwindMerge({
//   prefix: "g-",
// });
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
