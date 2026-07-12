"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireOrgId } from "@/lib/auth";
import { createClientSchema } from "@/types/client";

export type FormState = { error: string } | null;

export async function createClientAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const organizationId = await requireOrgId();

  const parsed = createClientSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  await prisma.client.create({
    data: { ...parsed.data, organizationId },
  });

  revalidatePath("/clients");
  return null;
}
