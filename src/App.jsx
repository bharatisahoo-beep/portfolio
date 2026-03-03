import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Internship from "./components/Internship";
import Navbar from "./components/Navbar";
import "./index.css"
const App=()=> {
  const showInternship = true;

  return (
    <div>
      <Navbar name={"Bharati Sahoo"}/>

      <main>
        <Hero main_title="Hello I'M Bharati Sahoo"
          title="Python Fullstack Developer"
          subtitle="Experienced Python fullstack developer with a passion for building visually stunning,
          modern and user-friendly applications."
          showHireButton={true}/>
        <About/>
        {showInternship && <Internship/>} {/* conditional rendering */}
        <Contact/>
      </main>
      <Footer/>
    </div>
      
    
  );
}

export default App;
