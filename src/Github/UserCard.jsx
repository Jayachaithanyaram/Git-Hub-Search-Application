import React from "react";

function UserCard({ user }) {
  return (
    <div className="user-card">

      {/* Profile Section */}
      <div className="profile-header">

        <img
          src={user.avatar_url}
          alt={user.login}
          className="avatar"
        />

        <div className="profile-info">

          <h2>{user.name || user.login}</h2>

          <h5>@{user.login}</h5>

          <p>
            {user.bio || "No bio available."}
          </p>

        </div>

      </div>

      {/* Stats */}

      <div className="stats">

        <div className="stat-card">
          <h2>{user.followers}</h2>
          <span>Followers</span>
        </div>

        <div className="stat-card">
          <h2>{user.public_repos}</h2>
          <span>Repositories</span>
        </div>

        <div className="stat-card">
          <h2>{user.following}</h2>
          <span>Following</span>
        </div>

      </div>

      {/* Details */}

      <div className="details">

        <div className="detail-row">
          <i className="bi bi-geo-alt-fill"></i>

          <span>
            {user.location || "Location not available"}
          </span>
        </div>

        <div className="detail-row">
          <i className="bi bi-building"></i>

          <span>
            {user.company || "Company not available"}
          </span>
        </div>

        <div className="detail-row">
          <i className="bi bi-envelope-fill"></i>

          <span>
            {user.email || "Email not public"}
          </span>
        </div>

        <div className="detail-row">
          <i className="bi bi-link-45deg"></i>

          <span>
            {user.blog ? (
              <a
                href={user.blog}
                target="_blank"
                rel="noreferrer"
              >
                {user.blog}
              </a>
            ) : (
              "Website not available"
            )}
          </span>
        </div>

        <div className="detail-row">
          <i className="bi bi-calendar-event"></i>

          <span>
            Joined :{" "}
            {new Date(user.created_at).toLocaleDateString()}
          </span>
        </div>

      </div>

      {/* Button */}

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="github-btn"
      >
        <i className="bi bi-github"></i>

        View GitHub Profile
      </a>

    </div>
  );
}

export default UserCard;