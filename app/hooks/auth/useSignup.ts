import { useCallback, useState } from "react";

type SignupInput = {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
};

export const useSignup = (storeSlug: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const signup = useCallback(async (input: SignupInput) => {
    setError(null);
    setLoading(true);

    try {
      const { email, confirmPassword, password, firstName, lastName } = input;

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match!");
      }

      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          storeSlug,
          email,
          password,
          firstName,
          lastName,
        }),
      });

      if (!response.ok) {
        const msg =
          (await response.json().catch(() => ({}))).message ??
          "Failed to signup!";
        throw new Error(msg);
      }

      return true;
    } catch (err: any) {
      setError(err?.message ?? "Failed to signup!");
    } finally {
      setLoading(false);
    }
  }, []);

  return { signup, loading, error };
};
