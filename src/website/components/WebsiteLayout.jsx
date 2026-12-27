import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import useReveal from "../../hooks/useReveal";
import Navbar from "./Navbar";
import Footer from "./Footer";

function WebsiteLayout() {
  const location = useLocation();
  useReveal(location.pathname);

  // Go to the section in the link (like /#about), or to the top of a new page
  useEffect(() => {
    if (location.hash) {
      const section = document.getElementById(location.hash.slice(1));
      if (section) {
        section.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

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