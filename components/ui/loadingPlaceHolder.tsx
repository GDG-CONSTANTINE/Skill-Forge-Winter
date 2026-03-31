import { Loader2 } from "lucide-react";

export default function LoadingPlaceHolder() {
  return (
    <div data-reveal="up" className="surface-card flex w-full items-center justify-center gap-3 px-4 py-10 text-sm font-medium text-[#2f2f2f]">
      <Loader2 className="size-5 animate-spin" />
      <p>Loading live registration numbers...</p>
    </div>
  );
}
