import { useContext } from "react";
import type { JSX } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = (): JSX.Element => {
  const auth = useContext(AuthContext);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>
      <button onClick={auth?.logout}>Logout</button>
    </div>
  );
};

export default Dashboard;