import { ArrowDown } from "lucide-react";
import { Photo } from "@/shared/components/photo";
import { quoteCountLabel } from "@/shared/format";
import { getRequests } from "../api";
import { requestPhoto } from "../categories";

/** Takes the visitor down to the list. It shows the newest requests and always counts all of them, whatever the filter. */
export async function OpenRequestsButton() {
  const requests = await getRequests();
  if (requests.length === 0) return null;

  const quotes = requests.reduce((total, r) => total + r.quoteCount, 0);
  const photos = [...new Set(requests.map(requestPhoto))].slice(0, 4);

  return (
    <a
      href="#requests"
      className="group flex w-fit items-center gap-3 rounded-3xl bg-white p-2 text-ink shadow-card transition-transform duration-300 ease-out-soft hover:-translate-y-0.5 active:scale-[0.98] sm:gap-4 sm:p-2.5"
    >
      <span aria-hidden className="flex">
        {photos.map((photo) => (
          // Three photos fit on a phone, and two on the smallest ones.
          <span
            key={photo.image.src}
            className="relative size-11 overflow-hidden rounded-xl bg-ink ring-3 ring-white not-first:-ml-3.5 nth-4:max-sm:hidden nth-3:max-[359px]:hidden sm:size-12"
          >
            <Photo photo={photo} sizes="72px" />
          </span>
        ))}
      </span>
      <span className="leading-snug whitespace-nowrap">
        <span className="block font-extrabold tracking-[-0.02em] sm:text-lg sm:leading-snug">
          {requests.length} open {requests.length === 1 ? "request" : "requests"}
        </span>
        <span className="block text-sm font-medium text-muted">{quotes ? `${quoteCountLabel(quotes)} so far` : "No quotes yet"}</span>
      </span>
      <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-sunrise sm:ml-1 sm:size-12">
        <ArrowDown className="size-5 transition-transform duration-300 ease-out-soft group-hover:translate-y-0.5" strokeWidth={2.4} />
      </span>
    </a>
  );
}
