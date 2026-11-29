import Container from "../ui/Container";
import Revel from "../ui/Animation/Revel";
import OurValues from "./OurValues";
import OurTeams from "./OurTeams";
import QualityAssurance from "./QualityAssurance";

const WhyUs = () => {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-24 xl:pt-28 overflow-hidden">
      <Container>
        <OurValues />
      </Container>
      <div>
        <OurTeams />
      </div>
      <div>
        <QualityAssurance />
      </div>
    </div>
  );
};

export default WhyUs;
