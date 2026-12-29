import { Navigate, Route, Routes } from "react-router";
import WebsiteLayout from "./website/components/WebsiteLayout";
import Home from "./website/pages/Home";
import Services from "./website/pages/Services";
import Contact from "./website/pages/Contact";
import NotFound from "./website/pages/NotFound";
import AdminSettings from "./dashboard/pages/AdminSettings";
import DashboardLayout from "./dashboard/components/DashboardLayout";
import AdminOnly from "./dashboard/components/AdminOnly";
import Login from "./dashboard/pages/Login";
import SetPassword from "./dashboard/pages/SetPassword";
import AdminOverview from "./dashboard/pages/AdminOverview";
import AdminServices from "./dashboard/pages/AdminServices";
import AdminContent from "./dashboard/pages/AdminContent";
import AdminMessages from "./dashboard/pages/AdminMessages";
import AdminUsers from "./dashboard/pages/AdminUsers";
import Profile from "./dashboard/pages/Profile";
import ChangePassword from "./dashboard/pages/ChangePassword";
import AdminImages from "./dashboard/pages/AdminImages";
import { SiteSettingsProvider } from "./SiteSettings";
function App() {
  return (
    <SiteSettingsProvider>
      <Routes>
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/set-password" element={<SetPassword />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route element={<AdminOnly />}>
            <Route index element={<AdminOverview />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          <Route path="profile" element={<Profile />} />
          <Route path="images" element={<AdminImages />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>
      </Routes>
    </SiteSettingsProvider>
  );
}

export default App;