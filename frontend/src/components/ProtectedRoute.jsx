import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");

  // 1. Not logged in
  if (!token || !userData) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(userData);
  } catch (error) {
    console.error("Invalid user data in localStorage:", error);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  // 2. Normalize raw role (removes 'ROLE_' prefix if present)
  const rawRole = user?.role || "";
  const normalizedRole = rawRole.startsWith("ROLE_")
    ? rawRole.replace("ROLE_", "")
    : rawRole;

  console.log("Logged-in user raw role:", rawRole);
  console.log("Logged-in user normalized role:", normalizedRole);
  console.log("Allowed roles for this route:", allowedRoles);

  // 3. Flexible role check: validates both raw and normalized formats
  if (
    allowedRoles &&
    !allowedRoles.includes(rawRole) &&
    !allowedRoles.includes(normalizedRole)
  ) {
    console.warn("Role rejected. Required:", allowedRoles, "Got:", rawRole);
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;