import EngineeringCta from "../components/home/engineering-cta";
import FeaturedProductsSection from "../components/home/featured-products-section";
import HelpSection from "../components/home/help-section";
import Hero from "../components/home/hero";
import StepsSection from "../components/home/steps-section";

export default function HomePage(){
    return (
        <>
        <Hero/>
        <HelpSection/>
      <FeaturedProductsSection/>
        <StepsSection/>
        <EngineeringCta/>

        </>

    )
}