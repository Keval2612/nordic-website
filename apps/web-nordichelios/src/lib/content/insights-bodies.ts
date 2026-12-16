import type { PostId } from "./insights";

/*
 * [Demo] English bodies of the three demo posts (PRD 6.7.1 rule 1). Written
 * fresh for the prototype, 600 to 900 words, no sentence copied from the
 * source. Facts are limited to what each source article states; any
 * Nordic-specific claim is marked [Verify]. Finnish pages show these
 * bodies in English under "Suomenkielinen teksti tulossa" (rule 2).
 * Sources checked on heliossolutions.co on 16 December 2026.
 */

export type BodyBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; source: string };

const quoteSource = "Nordic Helios editorial team, adapted from Helios Solutions [Demo]";

export const bodies: Record<PostId, BodyBlock[]> = {
  "privacy-first-ai": [
    {
      type: "p",
      text: "Health and public services in the Nordics run on trust. Patients log in with a national e-ID, records follow them across providers, and people expect their data to be handled with care. AI can help these services work faster and more fairly, but only if the way it handles personal data holds up to scrutiny from patients, auditors and regulators alike.",
    },
    {
      type: "p",
      text: "The Helios Solutions article this post is based on makes a simple case: in regulated industries, privacy is not a brake on AI. Built in from the start, it becomes the reason a project can scale. Here is what that means for a Nordic health or public-sector team.",
    },
    { type: "h2", id: "compliant-by-default", text: "Compliant by default, not by retrofit" },
    {
      type: "p",
      text: "Many AI projects start as experiments and meet governance only when they are about to go live. By then, the data flows are set, the model has been trained and changes are expensive. A privacy-first approach turns this around. The architecture is designed so that the system is compliant by default, and governance is part of the design rather than a layer added under pressure.",
    },
    {
      type: "p",
      text: "For a Nordic buyer, the frame is GDPR today and the EU AI Act as it comes into force [Verify: applicable obligations per use case]. Neither has to be a surprise late in a project if the questions they raise are part of the first sprint: what data is used, where it is processed, who can see it and how a decision can be explained.",
    },
    {
      type: "quote",
      text: "Privacy that is designed in early costs less than privacy that is bolted on late, and it lets a service grow without a governance crisis at every step.",
      source: quoteSource,
    },
    { type: "h2", id: "three-pillars", text: "Three things every AI use case needs" },
    {
      type: "p",
      text: "The source article names three pillars of AI governance. They map well onto how Nordic public organisations already think about accountability.",
    },
    {
      type: "ul",
      items: [
        "Accountability. Each use case has a named owner who watches how the model performs and acts on risks. Oversight that belongs to everyone ends up belonging to no one.",
        "Bias monitoring. Models learn from history, and history can carry patterns you would not choose today. Regular checks on outcomes across groups catch drift before it harms people.",
        "Transparency. Teams can say how a model was trained, which data sources it used and how it reaches an output. An auditor can follow the trail.",
      ],
    },
    {
      type: "p",
      text: "None of this needs a new bureaucracy. Regulated organisations already have risk management, internal audit and documentation practices. AI governance works best when it plugs into those, instead of building a parallel system next to them.",
    },
    { type: "h2", id: "architecture", text: "Architecture choices that keep data close" },
    {
      type: "p",
      text: "Governance only holds if the technical design supports it. The source article points to three techniques that reduce how much sensitive data moves around:",
    },
    {
      type: "ul",
      items: [
        "Federated learning trains a shared model across separate data sources without pooling the raw data in one place. Only model updates are combined, which supports data sovereignty.",
        "Local processing keeps sensitive information inside controlled environments, on devices or private infrastructure, and narrows the surface an attacker could reach.",
        "Differential privacy adds calibrated noise to model updates, so individual records are much harder to reconstruct from what is shared.",
      ],
    },
    {
      type: "p",
      text: "For a hospital district or a municipality, the practical question is often simpler: can the data stay where it already lives, under the rules that already apply to it? When the answer is yes, many privacy risks never arise.",
    },
    {
      type: "h2",
      id: "remote-team",
      text: "Working with a remote team on sensitive data",
    },
    {
      type: "p",
      text: "Nordic Helios pairs a Nordic technical lead with a remote team in India. For sensitive data, that model needs clear rules: which environments the remote team can reach, whether they work with real or synthetic data, how access is logged and who reviews it [Verify: delivery practice]. The Nordic lead owns those rules with the client and keeps them visible to everyone on the project.",
    },
    {
      type: "p",
      text: "Governance is also a team effort across roles. Engineers build privacy and security into the design, legal and compliance check each use case against the rules that apply, and service teams explain to citizens and patients where AI is used and where a person stays in charge. When those groups work together from the start, compliance stops being a hurdle and becomes part of why people trust the service.",
    },
  ],

  "ai-native-development": [
    {
      type: "p",
      text: "Most product teams now use AI somewhere in their work, often as a coding assistant. The Helios Solutions article behind this post argues that this is only the first step. The bigger change is AI-native development: systems and ways of working where intelligence is part of the foundation, not an add-on.",
    },
    {
      type: "p",
      text: "For a Nordic product company that works with a remote team, this raises a practical question. If AI shapes how software is planned, written, tested and run, who decides what good looks like? Our answer is the Nordic lead.",
    },
    { type: "h2", id: "native-vs-integrated", text: "AI-integrated or AI-native?" },
    {
      type: "p",
      text: "The source draws a clear line. In an AI-integrated system, a model is attached to an architecture that was designed without it. It improves one function, but the rest of the system stays static. In an AI-native system, intelligence is a first principle of the design. The platform learns from feedback, adapts to changing conditions and makes context-aware decisions as part of normal operation.",
    },
    {
      type: "p",
      text: "The same distinction applies to how teams work. Using an assistant to write functions faster is AI-integrated development. Building a workflow where AI takes part in planning, reviewing, testing and operating the product is AI-native.",
    },
    {
      type: "quote",
      text: "Generated code still needs an owner. AI changes how the work gets done, not who answers for it.",
      source: quoteSource,
    },
    { type: "h2", id: "developer-role", text: "From writing code to specifying behaviour" },
    {
      type: "p",
      text: "As natural language and high-level specifications become a main way to instruct systems, the source describes developers moving from producing code to designing behaviour, constraints and intent. AI becomes an expert that is present across the whole lifecycle, and documentation, APIs and standards become easier to find because the platform understands them.",
    },
    {
      type: "p",
      text: "This shift puts more weight on the person who holds the intent. In the Nordic Helios model, that is the Nordic technical architect and project manager. They agree with you what to build and why, write down the constraints that matter in your market, and judge whether the output meets them. The remote team in India works within that frame, with AI tools as part of their daily work [Verify: tooling per engagement].",
    },
    {
      type: "ul",
      items: [
        "The Nordic lead owns the specification: goals, constraints, acceptance criteria.",
        "The remote team turns it into working software, using AI across coding and testing.",
        "Review and testing stay human-led, because generated code can be confidently wrong.",
      ],
    },
    { type: "h2", id: "platform", text: "The platform does the heavy lifting" },
    {
      type: "p",
      text: "The source gives platform engineering a central role. Internal developer platforms become the place where AI work happens: model training and evaluation, inference pipelines, compute scheduling and data pipelines. Self-service infrastructure hides the operational detail, so that what once took weeks of coordination can be set up quickly while policies, cost limits and security rules still apply.",
    },
    {
      type: "p",
      text: "The article also recommends codified paths: templates for LLM integration, standard patterns for retrieval-augmented generation, secure data access and reusable components. These let teams without deep machine learning skills build responsibly. For a client, they mean faster starts and fewer one-off solutions to maintain.",
    },
    {
      type: "p",
      text: "The source also says this shift should lead to better software, not only faster delivery: fewer defects, more consistent code and closer alignment with an organisation's standards. That only happens if the standards exist and someone checks against them. AI amplifies whatever process it is placed in. A team with clear specifications, good tests and honest reviews gets faster and better. A team without them gets faster at producing problems.",
    },
    { type: "h2", id: "start-small", text: "Where to start" },
    {
      type: "p",
      text: "AI-native development is a direction, not a switch. A sensible first step is one team, one workflow and one clear measure, for example time from a specification to a tested change. With a Nordic lead holding the intent and a remote team working inside a well-governed platform, you get the speed that AI promises without losing track of quality, security or ownership. Then you expand from what works.",
    },
    {
      type: "p",
      text: "Ask any partner the same questions: which AI tools their team uses and under what licence, where your code and data go when those tools run, and how generated code is reviewed before it reaches your main branch [Verify: Nordic Helios answers per engagement]. Clear answers are a good sign that AI-native is a way of working and not a slogan.",
    },
  ],

  "data-quality-first": [
    {
      type: "p",
      text: "Finnish manufacturers have collected machine data for years: sensor readings, cycle times, alarms, maintenance logs. It is natural to expect that this history is ready for AI. In practice, many industrial AI projects stall long before the model is the problem. They stall on the data.",
    },
    {
      type: "p",
      text: "The Helios Solutions article behind this post makes the point plainly: AI and machine learning are only as good as the data they learn from. Here is a practical way to apply that on a factory floor.",
    },
    { type: "h2", id: "cost-of-poor-data", text: "What poor data costs" },
    {
      type: "p",
      text: "Poor data quality leads to wrong predictions, and wrong predictions lead to bad decisions. It also makes models harder to explain, because nobody can say with confidence why a model produced a given answer. The source notes that some sectors, such as healthcare and finance, have strict data and compliance rules that make this a regulatory risk as well as a technical one.",
    },
    {
      type: "p",
      text: "In manufacturing the cost is easy to picture. A predictive maintenance model trained on gappy sensor data either cries wolf, and people learn to ignore it, or stays silent before a real failure. Either way, the line still stops.",
    },
    {
      type: "quote",
      text: "Before asking what a model can predict, ask whether the data can be trusted to teach it.",
      source: quoteSource,
    },
    { type: "h2", id: "dimensions", text: "The dimensions to check" },
    {
      type: "p",
      text: "The source sets out the dimensions of data quality that matter most for AI. Each has a clear meaning for machine data:",
    },
    {
      type: "ul",
      items: [
        "Accuracy. Sensors drift and get replaced. Readings must reflect what the machine actually did.",
        "Completeness. Gaps during network outages or shift changes can bias a model towards the hours that were recorded.",
        "Consistency. The same measure should mean the same thing across lines, plants and software versions.",
        "Timeliness. A model that predicts failures needs current data, not yesterday's batch export.",
        "Uniqueness. Duplicate records from overlapping systems skew counts and averages.",
      ],
    },
    {
      type: "p",
      text: "These checks can run automatically on every new batch of data, so that problems show up in a dashboard before they show up in a model.",
    },
    {
      type: "p",
      text: "Machine data adds its own twists. Plants often mix old and new equipment, each with its own controller and units. Time stamps may come from different clocks. Maintenance notes are free text written in a hurry, in Finnish, English or both. None of this makes the data useless, but each quirk needs a decision: convert, flag or exclude. Writing those decisions down is part of the data foundation too, because the next project will meet the same quirks.",
    },
    { type: "h2", id: "order-of-work", text: "A practical order of work" },
    {
      type: "p",
      text: "For a Finnish industrial company starting out, we suggest an order that keeps the first project small and the foundation solid [Verify: Nordic angle, not in the source]:",
    },
    {
      type: "ul",
      items: [
        "Pick one use case with a clear business value, such as fewer unplanned stops on one line.",
        "List the data sources it needs and agree who owns each one, in operations and in IT.",
        "Profile the data against the dimensions above and fix the worst gaps at the source.",
        "Only then train a first model, and compare its results with what experienced operators expect.",
      ],
    },
    {
      type: "p",
      text: "This order feels slow at first. It is usually faster overall, because the second and third use cases reuse the same cleaned sources, the same quality checks and the same agreements on ownership. A remote team can do much of the profiling and pipeline work, while a Nordic lead keeps close contact with the plant and the people who know the machines.",
    },
    { type: "h2", id: "people", text: "Keep people in the loop" },
    {
      type: "p",
      text: "The source closes on human oversight and sound data management. Automated checks catch a lot, but the operator who knows that a machine always reads high after a restart catches what a rule does not. A good data foundation combines both. For manufacturers, that foundation is not a side project before the real AI work begins. It is the work that makes the rest possible.",
    },
  ],
};

export function headingsOf(blocks: BodyBlock[]) {
  return blocks.filter((b): b is Extract<BodyBlock, { type: "h2" }> => b.type === "h2");
}
