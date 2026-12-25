import { LegalPage } from "../components/LegalPage";
import { terms } from "../data/legal";

const Terms = () => <LegalPage here="Terms" title="Terms for a shop that is not a shop" lead="What you can expect from this concept website, and what you cannot." sections={terms} />;

export default Terms;
