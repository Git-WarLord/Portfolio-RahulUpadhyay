import { useEffect } from "react";
import {gsap} from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Header from "./assets/components/Header";
import Hero from "./assets/components/Hero";
import CustomCursor from "./assets/components/CustomCursor";
import About from "./assets/components/About";
import ProjectsSection from "./assets/components/ProjectsSection";
import ContactSection from "./assets/components/ContactSection";
import Footer from "./assets/components/Footer";
import ProgressBar from "./assets/components/ProgressBar";

export default function App() {
  useEffect(()=>{
    //register scrollTriger plugin
    gsap.registerPlugin(ScrollTrigger)

    //Refresh scrollTrigger when the page is fully Loaded
    ScrollTrigger.refresh()

    // Clean up ScrollTrigger on component unmount
    return ()=>{
      ScrollTrigger.getAll().forEach((trigger)=>trigger.kill())
    }
  },[])
  return (
    <>
    <Header />
    <Hero/>
    <CustomCursor />
    <About />
    <ProjectsSection />
    <ContactSection />
    <Footer />
    <ProgressBar />
    </>
  )
}