import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

type LoginInput = { email: string; password: string };

export const useLogin = (storeSlug: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const login = useCallback(async (input: LoginInput) => {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...input, storeSlug }),
      });

      if (!response.ok) {
        const msg =
          (await response.json().catch(() => ({}))).message ??
          "Failed to login!";
        throw new Error(msg);
      }

      return true;
    } catch (err: any) {
      setError(err?.message ?? "Failed to login!");
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "content-type": "application/json" },
      });

      if (!response.ok) {
        const msg =
          (await response.json().catch(() => ({}))).message ??
          "Failed to logout!";
        throw new Error(msg);
      }

      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });

      return true;
    } catch (err: any) {
      setError(err?.message ?? "Failed to logout!");
    } finally {
      setLoading(false);
    }
  }, []);

  return { login, logout, loading, error };
};
