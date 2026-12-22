import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

function WebsiteLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default WebsiteLayout;