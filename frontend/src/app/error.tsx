"use client";

import { FullScreenMessage, messageAction } from "@/shared/components/full-screen-message";

export default function ErrorPage() {
  return (
    <FullScreenMessage title="We could not load this page" text="The server is not responding. It may be starting up, so try again in a moment.">
      <button type="button" onClick={() => window.location.reload()} className={messageAction}>
        Try again
      </button>
    </FullScreenMessage>
  );
}
