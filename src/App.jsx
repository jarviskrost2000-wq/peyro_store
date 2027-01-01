import Navbar from "./components/Navbar";
import Storefront from "./pages/Storefront";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Storefront />
    </div>
  );
}
