import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import './App.css';
const App = () => {
  return (
  
    <div className="app">
      <h1>My First React Project</h1>
      <p>Welcome to my website.</p>
      <br/>
      <button>Get Started</button>
      <br/>
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}

export default App;
