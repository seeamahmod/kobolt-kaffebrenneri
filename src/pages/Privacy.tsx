import { LegalPage } from "../components/LegalPage";
import { privacy } from "../data/legal";

const Privacy = () => <LegalPage here="Privacy" title="Privacy, in plain words" lead="Last updated 1 December 2026. It takes about one minute to read." sections={privacy} />;

export default Privacy;
