import React from "react";
import Landing from "../components/Landing";
import FeaturedDestinations from "../components/FeaturedDestinations";
import ExclusiveOffers from "../components/ExclusiveOffers";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";

const Home = () => {
  return (
    <>
      <Landing />
      <FeaturedDestinations />
      <ExclusiveOffers />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;
