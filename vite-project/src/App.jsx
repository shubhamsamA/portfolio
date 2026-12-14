
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Homes from "./pages/Homes";
import Footer from "./components/Footer";
import About from "./components/About";
import AppleCardsCarouselDemo from "./components/AppleCardsCarouselDemo";
import BlogAdmin from "./pages/BlogAdmin";
import BlogReader from "./pages/BlogReader";
import BlogPost from "./pages/BlogPost";
import { Element } from "react-scroll";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

const ThreeScene = () => {
  return (
    <Canvas frameloop="demand" className="absolute inset-0">
        <Environment background blur={0.75}>
        <color attach="background" args={['#ffffff']} />
        <Lightformer intensity={1} color="white" position={[0, 1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={2} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
      </Environment>
    </Canvas>
  );
};

export default function App() {
  return (
    <Router>
      <div className="relative w-full h-full bg-white">
        {/* Background 3D Scene */}
        <div className="fixed inset-0 -z-10">
          <ThreeScene />
        </div>

        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <div className="fixed top-4 right-4 z-50">
                <Link to="/blog" className="text-black bg-white px-4 py-2 rounded-full font-bold">Blog</Link>
              </div>
              <Element name="home">
                <Homes />
              </Element>
              <Element name="about">
                <About />
              </Element>
              <Element name="appleCardsCarouselDemo">
                <AppleCardsCarouselDemo />
              </Element>
              <Footer />
            </>
          } />
          <Route path="/blog" element={<BlogReader />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/blog-admin" element={<BlogAdmin />} />
        </Routes>
      </div>
    </Router>
  );
}
