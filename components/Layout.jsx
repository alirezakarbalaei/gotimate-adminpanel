import Navbar from "./Navbar";
import Header from "./Header";

const Layout = ({ children }) => {
  return (
    <main className="relative dashboard-container" >
      <Header />
      <Navbar />
      <section className="dashboard-content">{children}</section>
    </main>
  );
};

export default Layout;
