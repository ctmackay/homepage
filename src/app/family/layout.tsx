import { requireFamilySession } from "@/lib/auth";

export default async function FamilyLayout({ children }: { children: React.ReactNode }) {
  await requireFamilySession();
  return children;
}
