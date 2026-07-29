import React, { useState } from "react";
import Search from "./Search";
import UserCard from "./UserCard";
import "./GithubHome.css";

function GithubHome() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="github-container">

      <Search
        setUserData={setUserData}
        setLoading={setLoading}
        setError={setError}
      />

      {loading && (
        <div className="loader-container">
          <div className="loader"></div>
          <h3>Searching GitHub...</h3>
        </div>
      )}

      {error && (
        <div className="error-box">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <p>{error}</p>
        </div>
      )}

      {!loading && userData && (
        <UserCard user={userData} />
      )}

    </div>
  );
}

export default GithubHome;