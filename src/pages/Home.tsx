import { NewsletterCta } from "../components/NewsletterCta";
import { Approach } from "../sections/Approach";
import { BrewGuides } from "../sections/BrewGuides";
import { CurrentRoasts } from "../sections/CurrentRoasts";
import { Hero } from "../sections/Hero";
import { OriginsMarquee } from "../sections/OriginsMarquee";
import { Questions } from "../sections/Questions";
import { Review } from "../sections/Review";
import { RoastingProcess } from "../sections/RoastingProcess";
import { Subscriptions } from "../sections/Subscriptions";
import { Visit } from "../sections/Visit";

const Home = () => (
  <>
    <Hero />
    <OriginsMarquee />
    <Approach />
    <CurrentRoasts />
    <RoastingProcess />
    <Subscriptions />
    <Visit />
    <BrewGuides />
    <Review />
    <Questions />
    <NewsletterCta section="12" />
  </>
);

export default Home;
