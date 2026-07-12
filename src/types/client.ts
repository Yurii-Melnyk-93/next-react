import { z } from "zod";

export const createClientSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
