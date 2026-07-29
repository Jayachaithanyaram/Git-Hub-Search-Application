import React, { useState } from "react";
import { getUserDetails } from "./service";

function Search({ setUserData, setLoading, setError }) {
  const [username, setUsername] = useState("");

  const getUser = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await getUserDetails(username);

      setUserData(res.data);
    } catch (err) {
      setUserData(null);
      setError("User not found!");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      getUser();
    }
  };

  return (
    <>
      <h1 className="title">
        <i className="bi bi-github"></i> GitHub Explorer
      </h1>

      <p className="subtitle">
        Search any GitHub developer instantly
      </p>

      <div className="search-box">

        <div className="input-group">

          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
          />

        </div>

        <button
          className="search-btn"
          onClick={getUser}
        >
          Search
        </button>

      </div>
    </>
  );
}

export default Search;