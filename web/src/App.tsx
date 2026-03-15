import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ClaimListPage from "./pages/ClaimListPage";
import ClaimDetailPage from "./pages/ClaimDetailPage";
import CreateClaimPage from "./pages/CreateClaimPage";
import EditClaimPage from "./pages/EditClaimPage";
import NotificationsPage from "./pages/NotificationsPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/claims" replace />} />
        <Route path="/claims" element={<ClaimListPage />} />
        <Route path="/claims/new" element={<CreateClaimPage />} />
        <Route path="/claims/:id" element={<ClaimDetailPage />} />
        <Route path="/claims/edit/:id" element={<EditClaimPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
      </Routes>
    </div>
  );
}
