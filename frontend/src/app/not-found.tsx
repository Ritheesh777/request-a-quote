import Link from "next/link";
import { FullScreenMessage, messageAction } from "@/shared/components/full-screen-message";

export default function NotFound() {
  return (
    <FullScreenMessage title="We could not find that page" text="The request may have been removed, or the link may be wrong.">
      <Link href="/" className={messageAction}>
        See all requests
      </Link>
    </FullScreenMessage>
  );
}
