import { AuthProvider } from "../context/AuthContext";
import AppRouter from "../router/Approuter";
import type { JSX } from "react";

function App(): JSX.Element {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;