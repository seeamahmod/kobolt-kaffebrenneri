import { ButtonLink } from "../components/Button";
import { PlanCard } from "../components/PlanCard";
import { subscriptions } from "../data/home";
import { plans } from "../data/plans";

export const Subscriptions = () => (
  <section data-section="07">
    <div className="section-y wrap flex flex-col gap-12 lg:gap-16">
      <div className="mx-auto flex max-w-190 flex-col items-center gap-5 text-center">
        <p className="eyebrow text-cobalt">{subscriptions.eyebrow}</p>
        <h2 className="heading-lg">{subscriptions.title}</h2>
        <p className="max-w-140 text-[18px] leading-[1.5] text-slate">{subscriptions.text}</p>
      </div>
      <div data-stagger className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            action={
              <ButtonLink to={`/subscriptions?plan=${plan.id}#builder`} look={plan.tag ? "white" : "outline"}>
                Choose {plan.name}
              </ButtonLink>
            }
          />
        ))}
      </div>
    </div>
  </section>
);
