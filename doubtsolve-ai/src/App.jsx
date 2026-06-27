import { AuthProvider, useAuth } from "./context/AuthContext";
import { ChatProvider } from "./context/ChatContext";
import LoginPage from "./pages/LoginPage";
import MainPage from "./pages/MainPage";

function AppRouter() {
  const { user } = useAuth();
  return user ? (
    <ChatProvider>
      <MainPage />
    </ChatProvider>
  ) : (
    <LoginPage />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
