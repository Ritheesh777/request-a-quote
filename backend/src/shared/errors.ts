import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

export class NotFoundError extends Error {}

export const unknownRoute: RequestHandler = (req) => {
  throw new NotFoundError(`No route for ${req.method} ${req.path}.`);
};

/** First message for each field, e.g. { title: "Enter a title." }. */
function fieldMessages(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const name = issue.path.join(".");
    if (name) fields[name] ??= issue.message;
  }
  return fields;
}

/** Every failure leaves the API in the same shape: { error: { message, fields? } }. */
export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof ZodError) {
    res.status(400).json({
      error: { message: "Please check the highlighted fields.", fields: fieldMessages(err) },
    });
    return;
  }
  if (err instanceof NotFoundError) {
    res.status(404).json({ error: { message: err.message } });
    return;
  }
  // express.json() errors: broken JSON (400), body too large (413).
  if (typeof err?.status === "number" && err.status >= 400 && err.status < 500) {
    const message =
      err.type === "entity.parse.failed" ? "The request body is not valid JSON." : "The request could not be read.";
    res.status(err.status).json({ error: { message } });
    return;
  }

  console.error(err);
  res.status(500).json({ error: { message: "Something went wrong on our side. Please try again." } });
};
