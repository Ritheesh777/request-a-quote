import { isRecent, quoteCountLabel, shortTimeAgo } from "@/shared/format";
import { getRequests } from "../api";
import { RequestGrid } from "./request-grid";

/** Says what the list holds. Its height never changes, so the filter below it stays in place. */
export async function RequestSummary({ category }: { category?: string }) {
  const requests = await getRequests(category);
  const quotes = requests.reduce((total, r) => total + r.quoteCount, 0);
  return (
    <>
      <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.04em] sm:text-4xl">{category ?? "Open"} requests</h2>
      <p className="mt-1.5 font-medium text-white/90 lg:text-lg">
        {requests.length || "No"} {requests.length === 1 ? "job" : "jobs"}, {quotes ? `${quoteCountLabel(quotes)} so far` : "no quotes yet"}
      </p>
    </>
  );
}

export async function RequestList({ category }: { category?: string }) {
  const requests = await getRequests(category);

  if (requests.length === 0) {
    return (
      <div className="grid min-h-(--list-height) place-content-center rounded-3xl bg-white px-6 text-center">
        <p className="text-2xl font-extrabold tracking-[-0.03em]">{category ? `No ${category} requests yet` : "No requests yet"}</p>
        <p className="mt-2 text-muted">Add one with the form and it will appear here.</p>
      </div>
    );
  }

  // Times are worked out here on the server, so the browser shows the same text.
  return (
    <RequestGrid
      requests={requests.map((r) => ({ ...r, posted: shortTimeAgo(r.createdAt), isNew: isRecent(r.createdAt) }))}
    />
  );
}
