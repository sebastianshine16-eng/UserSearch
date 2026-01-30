import { useEffect, useState } from "react";
import UserInput from "./UserInput";
import UserCard from "./UserCard";
import "./UserSearch.css";

const UserSearch = () => {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUser = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error();

        const data = await response.json();
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to load user");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();

    return () => controller.abort();
  }, [userId]);

  return (
    <div className="container">
        
      <h2>User Database Search</h2>

      <UserInput userId={userId} setUserId={setUserId} />

      {isLoading && <p>Loading user...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user && !isLoading && !error && <UserCard user={user} />}
    </div>
  );
};

export default UserSearch;
