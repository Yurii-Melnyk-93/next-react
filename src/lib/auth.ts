import "server-only";
import { getSession } from "./session";

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
  }
}

// Every data query must be scoped to the caller's organizationId — this is the
// single enforcement point for tenant data isolation across the app.
export async function requireOrgId(): Promise<string> {
  const session = await getSession();
  if (!session) {
    throw new UnauthorizedError();
  }
  return session.organizationId;
}
