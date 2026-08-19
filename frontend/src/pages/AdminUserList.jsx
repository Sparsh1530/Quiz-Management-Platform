import React, { useEffect, useState } from "react";
import api from "../services/api";

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");

      console.log("Users received from backend:", response.data);

      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Failed to load users", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Get role regardless of how backend sends it
  const getUserRole = (user) => {
    if (user.role) {
      return String(user.role).toUpperCase();
    }

    if (user.roles) {
      if (Array.isArray(user.roles)) {
        if (user.roles.length > 0) {
          const firstRole = user.roles[0];

          if (typeof firstRole === "string") {
            return firstRole
              .replace("ROLE_", "")
              .toUpperCase();
          }

          if (firstRole?.name) {
            return String(firstRole.name)
              .replace("ROLE_", "")
              .toUpperCase();
          }

          if (firstRole?.authority) {
            return String(firstRole.authority)
              .replace("ROLE_", "")
              .toUpperCase();
          }
        }
      }

      if (typeof user.roles === "string") {
        return user.roles
          .replace("ROLE_", "")
          .toUpperCase();
      }
    }

    if (user.authority) {
      return String(user.authority)
        .replace("ROLE_", "")
        .toUpperCase();
    }

    if (user.authorities) {
      if (Array.isArray(user.authorities) && user.authorities.length > 0) {
        const authority = user.authorities[0];

        if (typeof authority === "string") {
          return authority
            .replace("ROLE_", "")
            .toUpperCase();
        }

        if (authority?.authority) {
          return String(authority.authority)
            .replace("ROLE_", "")
            .toUpperCase();
        }
      }
    }

    // This page is for registered student accounts.
    return "STUDENT";
  };

  const getRoleStyle = (role) => {
    if (role === "ADMIN") {
      return {
        backgroundColor: "#e0e7ff",
        color: "#3730a3",
      };
    }

    return {
      backgroundColor: "#dcfce7",
      color: "#166534",
    };
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "32px",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        Loading user accounts...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "32px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <h2
        style={{
          marginBottom: "6px",
          color: "#0f172a",
        }}
      >
        👥 Registered Student Accounts
      </h2>

      <p
        style={{
          color: "#64748b",
          marginTop: 0,
        }}
      >
        Monitor registered students and active permissions.
      </p>

      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          marginTop: "20px",
          border: "1px solid #e2e8f0",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#f8fafc",
                textAlign: "left",
                borderBottom: "2px solid #e2e8f0",
              }}
            >
              <th style={{ padding: "12px 16px" }}>
                ID
              </th>

              <th style={{ padding: "12px 16px" }}>
                Name
              </th>

              <th style={{ padding: "12px 16px" }}>
                Email
              </th>

              <th style={{ padding: "12px 16px" }}>
                Role
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => {
              const role = getUserRole(user);
              const roleStyle = getRoleStyle(role);

              return (
                <tr
                  key={user.id}
                  style={{
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  <td
                    style={{
                      padding: "12px 16px",
                      fontWeight: "bold",
                      color: "#334155",
                    }}
                  >
                    {user.id}
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#475569",
                    }}
                  >
                    {user.name || user.fullName || "Unknown"}
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#64748b",
                    }}
                  >
                    {user.email}
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "5px 10px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "700",
                        letterSpacing: "0.3px",
                        backgroundColor: roleStyle.backgroundColor,
                        color: roleStyle.color,
                      }}
                    >
                      {role}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "30px",
            color: "#64748b",
          }}
        >
          No registered users found.
        </div>
      )}
    </div>
  );
};

export default AdminUserList;