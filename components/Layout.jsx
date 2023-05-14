import Navbar from "./Navbar";
import Header from "./Header";
import Footer from "./Footer";
import MobileNav from "./MobileNav";

const Layout = ({ children }) => {
  return (
    <main className="relative dashboard-container" >
      <Header />
      <Navbar />
      <section className="dashboard-content container px-[20px] pt-[30px]">
        {children}
      <Footer />
      </section>
      <MobileNav />
    </main>
  );
};

export default Layout;
