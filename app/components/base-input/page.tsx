import BaseInput from "@/void-ui/atoms/base-input";

export default async function InputPage() {
  return (
    <div className="max-w-3xl">
      <h2 className="mb-4">BaseInput</h2>
      <p className="mb-8">
        A simple text input component that can be used to collect user input.
      </p>

      <div className="p-12 border w-full">
        <BaseInput placeholder="Type something..." className="w-full" />
      </div>
    </div>
  );
}
