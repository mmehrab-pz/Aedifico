import React, { useEffect, useState } from "react";

export default function useLogin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://api.mockapi.com/api/v1/users");
        if (!response.ok) {
          throw new Error(`Request failed with status: ${response.status}`);
        }
        const result = await response.json();
        setUsers(result);
      } catch (error) {
        console.error("API Error:", error);
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers()
  }, [url]);
  return {users,loading,error};
}
