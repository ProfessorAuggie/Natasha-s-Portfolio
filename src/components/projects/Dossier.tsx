import type { Project } from "@/lib/projects";
import ProjectSamples from "./ProjectSamples";

type Step = {
  title: string;
  detail: string;
  navigation?: string;
};

function projectSteps(study: Project): Step[] {
  const concept = study.slug === "nykaa";
  return [
    ...("role" in study
      ? [
          { title: "Role", detail: study.role },
          { title: "The brand", detail: study.context },
          { title: "Challenge", detail: study.challenge },
        ]
      : [{ title: "Challenge", detail: study.context }]),
    { title: "Research", detail: study.research, navigation: "01 Research" },
    { title: "Strategy", detail: study.strategy, navigation: "02 Strategy" },
    {
      title: concept ? "Execution" : "My contribution",
      detail: study.approach.join(" "),
      navigation: "03 Execution",
    },
    { title: "Deliverables", detail: study.deliverables },
    {
      title: concept || study.slug === "traction-layer" ? "Outcome" : "Impact",
      detail: study.outcome,
      navigation: concept ? "04 Proposal" : "04 Results",
    },
  ];
}

export function Dossier({ study }: { study: Project }) {
  const steps = projectSteps(study).map((step) => ({
    ...step,
    id: "step-" + step.title.toLowerCase().replaceAll(" ", "-"),
  }));
  return (
    <>
      <h2 className="sr-only">Project details</h2>
      <div className="journey" role="group" aria-label="Campaign journey">
        {steps.map(
          ({ id, navigation }) =>
            navigation && (
              <a key={id} href={"#" + id}>
                {navigation}
              </a>
            ),
        )}
      </div>
      <div className="dossier">
        <dl>
          {steps.map(({ id, title, detail }) => (
            <div key={id} id={id} tabIndex={-1}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <ProjectSamples study={study} />
      </div>
    </>
  );
}
