import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { homeFaq } from "../data/faq";
import { faqIntro } from "../data/home";
import { company } from "../data/site";

export const Questions = () => (
  <section data-section="11">
    <div className="section-y wrap grid items-start gap-10 lg:grid-cols-[392px_1fr] lg:gap-24">
      <div className="flex flex-col gap-6 lg:sticky lg:top-28">
        <p className="eyebrow text-cobalt">{faqIntro.eyebrow}</p>
        <h2 className="heading-lg">{faqIntro.title}</h2>
        <p className="leading-[1.6] text-slate">
          Still curious? Write to{" "}
          <Link to="/contact" className="hover:text-cobalt max-md:inline-block max-md:min-h-6 max-md:leading-6">{company.email}</Link>{" "}
          and a roaster will answer within one working day.
        </p>
      </div>
      <Accordion items={homeFaq} name="home-faq" openFirst />
    </div>
  </section>
);
