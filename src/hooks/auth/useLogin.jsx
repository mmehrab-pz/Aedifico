import { useState } from "react";

const USERS_API_URL =
  "https://690df677bd0fefc30a02fc79.mockapi.io/users";

export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async ({ email, password }) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(USERS_API_URL);

      if (!response.ok) {
        throw new Error(
          `Failed to retrieve users. Error code: ${response.status}`
        );
      }

      const users = await response.json();

      const user = users.find(
        (item) =>
          item.email === email &&
          item.password === password
      );

      if (!user) {
        throw new Error("The email or password is incorrect.");
      }

      return {
        user,
        error: null,
      };
    } catch (error) {
      const message = error.message || "An error occurred.";

      setError(message);

      return {
        user: null,
        error: message,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    loading,
    error,
  };
}
