import { Outlet } from "react-router";
import { Footer } from "../components/Footer";
import { ScrollToHash } from "../components/shared/ScrollToHash";
import Navbar from "../components/Navbar";
import logo from "/logo.png";
const RootLayout = () => {
  return (
    <>
      <ScrollToHash />
      <Navbar
        logo={logo}
        logoAlt="Logo"
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/#about" },
          { label: "Services", href: "/#services" },
          { label: "Projects", href: "/#projects" },
          { label: "Contact", href: "/#contact" },
        ]}
        className="custom-nav"
        ease="power3.easeOut"
        initialLoadAnimation={false}
        githubUrl="https://github.com/dev-sharafat"
        linkedinUrl="https://www.linkedin.com/in/sharafathassain23"
        mailTo="mailto:mdsharafathassainbinoy@gmail.com"
      />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};
export default RootLayout;
