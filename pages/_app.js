
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap
import SideNavbar from "../app/components/SideNavbar";
import Footer from "../app/components/Footer/Footer";

function MyApp({ Component, pageProps }) {
  return (
    <div className="app-container">
      {/* Sidebar */}
      <SideNavbar />

      {/* Main content */}
      <main className="main-content">
        <Component {...pageProps} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default MyApp;
