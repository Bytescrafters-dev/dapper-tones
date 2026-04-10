import { useQuery } from "@tanstack/react-query";

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

async function fetchProfile(): Promise<UserProfile> {
  const res = await fetch("/api/profile");
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

export function useProfile() {
  return useQuery<UserProfile>({
    queryKey: ["profile"],
    queryFn: fetchProfile,
    retry: false,
  });
}
