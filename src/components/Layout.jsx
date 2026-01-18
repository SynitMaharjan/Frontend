import Header from "./Header";
import Footer from "./Footer";
// import About from "./pages/About";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default Layout;
