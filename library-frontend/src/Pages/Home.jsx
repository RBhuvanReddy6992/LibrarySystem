import { useEffect } from "react";
import Navbar from "../Components/Navbar";
import "./Home.css";

const features = [
  {
    title: "Access Anytime",
    description: "Access your library resources anytime, anywhere, from any device."
  },
  {
    title: "Efficient Search",
    description: "Quickly find books or resources using our smart search feature."
  },
  {
    title: "User Management",
    description: "Manage students, teachers, and other users efficiently."
  },
  {
    title: "Track Borrowing",
    description: "Keep track of borrowed and returned books seamlessly."
  }
];

const Home = () => {
  useEffect(() => {
    document.title = "Digital Library Manager";
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-card">
          <div className="hero-text">
            <h1>Welcome to Digital Library Manager</h1>
            <p>Your gateway to managing digital resources efficiently.</p>
          </div>
          
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="features-title">Why Use Our Digital Library?</h2>
        <div className="features-cards">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        &copy; {new Date().getFullYear()} Digital Library Manager.
      </footer>
    </>
  );
};

export default Home;
