export default function ComplexDashboardPage({
  children,
  users,
  revenue,
  notifications,
  login,
}: {
  children: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
  login: React.ReactNode;
}) {
  const isLoggedIn = false;

  return isLoggedIn ? (
    <div>
      <div style={{ marginBottom: 20 }}>{children}</div>
      <div style={{ display: "flex", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            backgroundColor: "#f0f0f0",
            padding: 10,
          }}
        >
          <div style={{ backgroundColor: "#d1e7dd", padding: 10 }}>{users}</div>
          <div style={{ backgroundColor: "#f8d7da", padding: 10 }}>
            {revenue}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            backgroundColor: "#cff4fc",
            padding: 10,
          }}
        >
          {notifications}
        </div>
      </div>
    </div>
  ) : (
    login
  );
}
