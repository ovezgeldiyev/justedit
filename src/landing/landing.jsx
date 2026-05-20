import React from "react";
import Header from "../components/header/header";
import Hero from "./components/hero";
import Edit from "./components/edit";
import Edit2 from "./components/edit2";
import Limits from "./components/limits";
import Info from "./components/info";
import Join from "./components/join";
import Faq from "./components/faq";
import Process from "./components/process";

const Landing = () => {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <Edit />
        <Edit2 />
        <Limits />
        <Info />
        <Join />
        <Process />
        <Faq />
      </main>
    </>
  );
};

export default Landing;
