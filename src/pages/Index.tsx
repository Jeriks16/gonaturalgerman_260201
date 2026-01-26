import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CourseDetails from "@/components/CourseDetails";
import WhyUs from "@/components/WhyUs";
import Location from "@/components/Location";
import WhatIncludes from "@/components/WhatIncludes";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <CourseDetails />
      <WhyUs />
      <Location />
      <WhatIncludes />
      <Booking />
      <Footer />
    </main>
  );
};

export default Index;
