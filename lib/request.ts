/** An error message to show the user, or null when the request succeeded. */
export type RequestResult = string | null;

/** Runs a request and turns a failure into a message for the form to show. */
export async function attempt(request: () => Promise<unknown>, fallback: string): Promise<RequestResult> {
  try {
    await request();
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : fallback;
  }
}
