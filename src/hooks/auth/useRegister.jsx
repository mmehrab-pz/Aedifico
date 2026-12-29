import { useState } from "react";

const USERS_API_URL =
  "https://690df677bd0fefc30a02fc79.mockapi.io/users";

export default function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const register = async ({ email, username, password }) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(USERS_API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,
          username,
          password
        }),
      });

      if (!response.ok) {
        throw new Error(
          `The request was unsuccessful. Error code: ${response.status}`
        );
      }

      const data = await response.json();

      return {
        data,
        error: null,
      };
    } catch (error) {
      const message = error.message || "An error occurred.";

      setError(message);

      return {
        data: null,
        error: message,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    loading,
    error,
  };
}
