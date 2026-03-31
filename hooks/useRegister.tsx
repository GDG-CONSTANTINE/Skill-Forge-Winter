import { FormValues } from "@/components/join-session/form";
import { useMutation } from "@tanstack/react-query";

function useRegister() {
  return useMutation({
    mutationFn: async (data: FormValues) => {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        let message = "Registration failed";
        try {
          const parsed = await response.json();
          if (typeof parsed?.error === "string") {
            message = parsed.error;
          }
        } catch {
          // Fallback to generic message if response cannot be parsed.
        }

        throw new Error(message);
      }

      return response.json();
    },
  });
}

export default useRegister;
