export const projects = [
  {
    slug: 'creator-operations',
    number: '01',
    title: 'Creator Operations & Content Management System',
    shortTitle: 'Creator operations system',
    category: 'Operations',
    type: 'Self-initiated simulation',
    description:
      'A practical operating system for a solo creator balancing ideas, production, publishing and partnerships.',
    scenario:
      'A hypothetical independent creator publishes across several channels while managing sponsorship enquiries alone. Ideas arrive everywhere, production status is hard to see, and deadlines compete for attention.',
    problem:
      'Without one agreed workflow, promising ideas get lost between capture and production. Publishing dates, review steps and sponsor commitments live in separate places, making planning reactive.',
    objectives: [
      'Create one reliable home for ideas and active content.',
      'Make the path from brief to publication visible.',
      'Separate recurring commitments from one-off tasks.',
    ],
    approach: [
      'Map the content lifecycle and identify handoffs.',
      'Define a small set of statuses with clear entry criteria.',
      'Connect the editorial calendar to production checklists.',
      'Add a lightweight weekly review for capacity and blockers.',
    ],
    solution:
      'A proposed content workspace with a central idea bank, a production board, a publishing calendar and a partner tracker. Each content item carries its owner, channel, next action and target date.',
    workflow: ['Capture', 'Shape', 'Produce', 'Review', 'Publish'],
    deliverables: [
      'Content lifecycle map',
      'Editorial planning board structure',
      'Repeatable production checklist',
      'Weekly planning and review ritual',
    ],
    tools: ['Notion (proposed)', 'Google Calendar (proposed)', 'Process mapping'],
    learnings:
      'A workflow only helps when it reflects how work actually moves. Keeping statuses few and next actions explicit makes the system easier to maintain than adding more fields.',
    visual: 'creator',
  },
  {
    slug: 'startup-operations',
    number: '02',
    title: 'Startup Business Operations Framework',
    shortTitle: 'Startup operations framework',
    category: 'Operations',
    type: 'Self-initiated simulation',
    description:
      'A foundational operating rhythm for a hypothetical early-stage team moving from ad hoc work to shared clarity.',
    scenario:
      'A fictional three-person startup is testing an early product. Priorities shift quickly, decisions are scattered across chats, and recurring operational work has no consistent owner.',
    problem:
      'The team lacks a shared view of priorities, decisions and recurring responsibilities. Work is not necessarily slow, but context is repeatedly rebuilt and follow-through is difficult to inspect.',
    objectives: [
      'Establish a clear weekly view of priorities and owners.',
      'Capture decisions with context and follow-up actions.',
      'Document only the recurring processes that need consistency.',
    ],
    approach: [
      'Group work into a few understandable operating areas.',
      'Create a lightweight responsibility and decision log.',
      'Set a weekly planning and review cadence.',
      'Use simple indicators to surface overdue work and blockers.',
    ],
    solution:
      'A proposed starter framework comprising a weekly priorities board, decision log, recurring operations checklist and concise team review agenda.',
    workflow: ['Set priorities', 'Assign owners', 'Do the work', 'Review signals', 'Adjust'],
    deliverables: [
      'Weekly operating cadence',
      'Ownership and decision log templates',
      'Recurring work checklist',
      'Simple status and blocker view',
    ],
    tools: ['Notion (proposed)', 'Google Sheets (proposed)', 'Meeting documentation'],
    learnings:
      'Early-stage structure should reduce coordination overhead, not create ceremony. The best starting point is a small shared habit that the team can adapt as it learns.',
    visual: 'startup',
  },
  {
    slug: 'product-discovery-roadmap',
    number: '03',
    title: 'Product Discovery & Roadmap',
    shortTitle: 'Product discovery & roadmap',
    category: 'Product',
    type: 'Self-initiated simulation',
    description:
      'A discovery-to-roadmap exercise showing how user needs can be translated into focused, testable product bets.',
    scenario:
      'A hypothetical appointment-booking product hears repeated requests from small service businesses, but the team has limited evidence about which friction matters most.',
    problem:
      'Feature requests are being treated as solutions before the underlying needs are understood. The roadmap risks becoming a list of opinions rather than a sequence of learning.',
    objectives: [
      'Frame the user problem before selecting features.',
      'Plan practical research to reduce key uncertainties.',
      'Prioritise a small set of outcomes over a long feature list.',
    ],
    approach: [
      'Write a clear problem statement and assumptions.',
      'Outline interview prompts and a simple research plan.',
      'Compare opportunity areas using impact, confidence and effort.',
      'Sequence experiments before committing to larger builds.',
    ],
    solution:
      'A proposed discovery brief, assumption map and outcome-oriented roadmap. The sequence begins with validating booking friction, then tests a focused scheduling improvement before expanding scope.',
    workflow: ['Frame problem', 'Plan research', 'Synthesize signals', 'Prioritize', 'Test & learn'],
    deliverables: [
      'Problem and assumption brief',
      'Interview plan and synthesis themes',
      'Opportunity prioritisation matrix',
      'Now / Next / Later roadmap',
    ],
    tools: ['FigJam (proposed)', 'Spreadsheet (proposed)', 'Product discovery methods'],
    learnings:
      'A roadmap communicates choices under uncertainty. Stating what still needs to be learned can be more useful than presenting a false sense of certainty.',
    visual: 'product',
  },
  {
    slug: 'agency-client-delivery',
    number: '04',
    title: 'Agency & Client Delivery Management',
    shortTitle: 'Agency delivery management',
    category: 'Delivery',
    type: 'Self-initiated simulation',
    description:
      'A clear delivery workflow for a small creative agency coordinating client input, reviews and handovers.',
    scenario:
      'A fictional small agency runs several website projects at once. Feedback arrives in different channels, review windows are unclear, and team members cannot quickly see what is waiting on a client.',
    problem:
      'There is no consistent shared view of project stage, client dependencies or approval status. Unclear feedback loops make delivery dates harder to plan responsibly.',
    objectives: [
      'Make project stages and handoffs visible.',
      'Set expectations for feedback and approvals.',
      'Surface client dependencies before they become blockers.',
    ],
    approach: [
      'Map a typical engagement from kickoff to handover.',
      'Define checkpoints, owners and client inputs at each stage.',
      'Create a reusable status update and feedback format.',
      'Add a weekly portfolio review for workload and risks.',
    ],
    solution:
      'A proposed delivery playbook with a project stage board, client input checklist, review log and concise weekly status update template.',
    workflow: ['Kickoff', 'Plan', 'Create', 'Review', 'Handover'],
    deliverables: [
      'Project stage and handoff map',
      'Client onboarding and input checklist',
      'Feedback and approval log',
      'Weekly project status template',
    ],
    tools: ['Trello (proposed)', 'Google Drive (proposed)', 'Project documentation'],
    learnings:
      'Clear communication is part of the delivery system. Defining when, where and how feedback is shared helps protect both the quality of work and the relationship.',
    visual: 'agency',
  },
]

export const capabilities = [
  {
    number: '01',
    title: 'Operations management',
    description:
      'Exploring the systems that make recurring work easier to understand, coordinate and improve.',
    items: ['Workflow organisation', 'Process documentation', 'SOP development', 'Operational tracking'],
  },
  {
    number: '02',
    title: 'Project coordination',
    description:
      'Bringing shared visibility to tasks, timelines, ownership and the decisions that keep work moving.',
    items: ['Task management', 'Deadline tracking', 'Team coordination', 'Project documentation'],
  },
  {
    number: '03',
    title: 'Product thinking',
    description:
      'Starting with the problem, learning from users and shaping focused product direction.',
    items: ['Problem identification', 'User research planning', 'Feature prioritisation', 'Product roadmaps'],
  },
  {
    number: '04',
    title: 'Business process improvement',
    description:
      'Looking for avoidable friction and designing practical ways to make work more repeatable.',
    items: ['Process analysis', 'Bottleneck identification', 'Reporting systems', 'Workflow optimisation'],
  },
]

export const thinkingSteps = ['Understand', 'Structure', 'Execute', 'Measure', 'Improve']
