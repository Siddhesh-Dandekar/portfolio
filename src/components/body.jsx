import ScrollReveal from "./ScrollReveal";
import Section1 from "./section1";
import Section2 from "./section2";
import Section3 from "./section3";
import Section4 from "./section4";
import Section5 from "./section5";
import Section6 from "./section6";
import Certifications from "./Certifications";
import Contact from "./Contact";

function Body() {
  return (
    <>
      {/* Hero plays its own fadeUp on load — no scroll reveal needed */}
      <Section1 />

      <ScrollReveal>
        <Section6 />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Section5 />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Section2 />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Section3 />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Section4 />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Certifications />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <Contact />
      </ScrollReveal>
    </>
  );
}

export default Body;
