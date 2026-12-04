import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import SobreNos from "./components/pages/SobreNos";

function App() {
  return (
    <>
      {/* Seu conteúdo */}
      <Navbar/>
      <SobreNos />
      <Hero/>
      <Footer />
    </>
  );
}

export default App;