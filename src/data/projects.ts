export interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  moduleRef: string;
  iconName:
    | 'clipboard'
    | 'shield-check'
    | 'gauge'
    | 'book-open'
    | 'sparkles'
    | 'check-circle'
    | 'file-text';
}

export interface CaseStudyContent {
  overview: string;
  problem: string;
  objective: string;
  approach: string;
  contributions: string[];
  technologies: string[];
  limitations: string[];
}

export const selectedWorkHeader = {
  heading: 'My Projects',
  supportingText: 'Exploring healthcare challenges through data and intelligent technology.',
};

export const t2dProject = {
  id: 't2d-eviguide',
  category: 'Healthcare AI · Research Prototype · 2026',
  status: 'In Development',
  title: 'T2D-EviGuide',
  fullTitle: 'Early Disease Prediction Using AI and Multimodal Clinical Data',
  shortDescription:
    'An evidence-grounded AI research prototype integrating FINDRISC screening, medical literature retrieval, and LLM-assisted clinical summaries for Type 2 Diabetes risk assessment.',
  homepageTags: ['Python', 'Streamlit', 'RAG', 'LLM', 'FINDRISC'],
  disclaimer: 'Academic research prototype. Not a clinically validated diagnostic system.',
  route: '/projects/t2d-eviguide',
  githubUrl: 'https://github.com/dharani-bot/T2D-EviGuide.git',
  githubNote: 'Collaborative academic research repository.',
  workflowLabel: 'Conceptual & Repository-Aligned Research Workflow',
  workflowSteps: [
    {
      id: 'patient-info',
      stepNumber: '01',
      title: 'Structured Patient Information',
      shortTitle: 'Patient Intake',
      description:
        'Captures structured demographic, anthropometric, lifestyle, dietary, vital sign, laboratory, and medical history inputs inside the interactive Streamlit interface.',
      moduleRef: 'app.py',
      iconName: 'clipboard',
    },
    {
      id: 'validation',
      stepNumber: '02',
      title: 'Patient Data Validation',
      shortTitle: 'Data Validation',
      description:
        'Applies required-field checks, numeric boundary verification, BMI and blood pressure consistency checks, and missing-information flagging before assessment.',
      moduleRef: 'clinical_validation.py',
      iconName: 'shield-check',
    },
    {
      id: 'findrisc',
      stepNumber: '03',
      title: 'FINDRISC Risk Screening',
      shortTitle: 'FINDRISC Screening',
      description:
        'Incorporates the established Finnish Diabetes Risk Score (FINDRISC) methodology alongside structured clinical context to frame non-diagnostic risk screening.',
      moduleRef: 'clinical_assessment.py',
      iconName: 'gauge',
    },
    {
      id: 'rag-retrieval',
      stepNumber: '04',
      title: 'Medical Literature and Clinical Guidelines Retrieval',
      shortTitle: 'Evidence Retrieval',
      description:
        'Uses Retrieval-Augmented Generation backed by ChromaDB and sentence embeddings with semantic and lexical matching to surface relevant excerpts from processed guidelines and medical literature.',
      moduleRef: 'backend/rag_engine.py',
      iconName: 'book-open',
    },
    {
      id: 'llm-summary',
      stepNumber: '05',
      title: 'LLM-Assisted Clinical Summary Generation',
      shortTitle: 'Clinical Summary',
      description:
        'Combines structured patient context with retrieved guideline evidence to draft an explainable, reference-linked clinical summary highlighting uncertainty and missing data.',
      moduleRef: 'backend/ai_engine.py',
      iconName: 'sparkles',
    },
    {
      id: 'safety-verification',
      stepNumber: '06',
      title: 'Clinical Safety Verification',
      shortTitle: 'Safety Verification',
      description:
        'Runs heuristic clinical guardrails and evidence-citation checks to separate risk assessment from clinical diagnosis and block unsupported prescribing language.',
      moduleRef: 'clinical_guardrails_v2.py',
      iconName: 'check-circle',
    },
    {
      id: 'pdf-report',
      stepNumber: '07',
      title: 'PDF Report Generation',
      shortTitle: 'PDF Report',
      description:
        'Compiles the structured assessment overview, retrieved reference citations, safety review notes, and non-diagnostic disclaimers into a downloadable PDF document.',
      moduleRef: 'backend/report_generator.py',
      iconName: 'file-text',
    },
  ] as WorkflowStep[],
  caseStudy: {
    overview:
      'T2D-EviGuide is an academic healthcare informatics research prototype in development during 2026. It investigates how structured clinical inputs, standardized Type 2 Diabetes risk screening, medical literature retrieval, and Large Language Models can be coordinated within an interactive Python and Streamlit application.',
    problem:
      'General-purpose language models can produce fluent clinical text without transparent grounding in guidelines or structured screening logic. The research motivation is exploring how structured patient information, established diabetes risk-screening methods, and retrieved medical evidence can be integrated into a unified, safety-checked decision-support workflow.',
    objective:
      'To prototype an evidence-grounded clinical decision-support workflow preserving traceability across structured patient intake, risk screening, retrieved clinical literature, LLM-assisted summaries, and safety verification.',
    approach:
      'The application orchestrates patient data validation, FINDRISC risk screening, semantic and lexical evidence retrieval over indexed medical literature via ChromaDB, LLM-assisted clinical summary generation, automated safety guardrails, and PDF report export.',
    contributions: [
      'Developing an AI-assisted clinical decision-support research prototype in Python and Streamlit.',
      'Integrating structured patient information across demographic, anthropometric, lifestyle, and clinical fields.',
      'Incorporating the Finnish Diabetes Risk Score (FINDRISC) for structured risk screening.',
      'Using Retrieval-Augmented Generation (RAG) with ChromaDB to retrieve relevant evidence from medical literature and clinical guidelines.',
      'Integrating Large Language Models to generate evidence-supported clinical summaries.',
      'Coordinating patient-data validation, risk screening, evidence retrieval, assessment generation, and safety verification.',
      'Incorporating clinical safety checks and structured PDF report generation.',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'Retrieval-Augmented Generation (RAG)',
      'Large Language Models (LLMs)',
      'ChromaDB',
      'FINDRISC',
      'Clinical Decision Support',
      'Healthcare Informatics',
      'Evidence Retrieval',
      'Workflow Orchestration',
      'PDF Report Generation',
    ],
    limitations: [
      'T2D-EviGuide is an ongoing academic research prototype in development, not a finished clinical product.',
      'It is not a clinically validated diagnostic system and must not be used as a substitute for professional medical judgment.',
      'Outputs depend on the completeness of input data, the indexed literature corpus, and the underlying language model.',
    ],
  } as CaseStudyContent,
};

export const hospitalProject = {
  id: 'hospital-resource-management',
  category: 'Healthcare Analytics · Hospital Operations',
  title: 'Hospital Resource Management',
  fullTitle: 'Hospital Resource Management Dashboard',
  shortDescription:
    'A healthcare analytics dashboard visualizing hospital bed occupancy, ICU utilization, staff availability, and patient flow.',
  homepageTags: ['Healthcare Analytics', 'Data Visualization', 'Hospital Operations'],
  route: '/projects/hospital-resource-management',
  syntheticDisclaimer:
    'Illustrative Visualization — Synthetic Demonstration Data. Metrics shown are synthetic examples created to illustrate operational dashboard views.',
  caseStudy: {
    overview:
      'The Hospital Resource Management Dashboard is an academic healthcare analytics project designed to monitor hospital resources and operational indicators through structured data visualization.',
    problem:
      'Coordinating inpatient bed availability, ICU demand, clinical staffing, emergency arrivals, discharges, and patient waiting times requires clear operational visibility across connected hospital metrics.',
    objective:
      'To monitor core hospital resource and patient-flow indicators in a single visual analytics view supporting operational review.',
    approach:
      'Analyzes bed availability and occupancy, ICU utilization, staff availability, emergency cases, discharges, and waiting time using visual indicators tailored to hospital resource monitoring.',
    contributions: [
      'Analyzed hospital bed availability and occupancy.',
      'Examined ICU utilization across critical care capacity.',
      'Analyzed clinical staff availability.',
      'Monitored emergency cases and patient discharges.',
      'Examined patient waiting-time patterns.',
      'Used data visualization to support hospital resource monitoring and operational decision-making.',
    ],
    technologies: [
      'Healthcare Analytics',
      'Data Visualization',
      'Hospital Operations',
      'Data Cleaning',
      'Dashboard Development',
    ],
    limitations: [
      'Developed as an academic healthcare analytics project; the interactive preview uses synthetic demonstration data.',
      'Operational deployment would require live hospital system integration, data governance, and institutional validation.',
    ],
  } as CaseStudyContent,
};

export const syntheticHospitalData = {
  summaryCards: [
    { label: 'Bed Occupancy', value: '82%', subtext: 'Synthetic Ward Overview' },
    { label: 'ICU Utilization', value: '76%', subtext: 'Critical Care Capacity' },
    { label: 'Staff Availability', value: '91%', subtext: 'On-Duty Coverage' },
    { label: 'Avg. Wait Time', value: '24 min', subtext: 'Illustrative Indicator' },
  ],
  bedCapacityByWard: [
    { ward: 'General', occupied: 46, available: 10 },
    { ward: 'Surgical', occupied: 32, available: 8 },
    { ward: 'ICU', occupied: 19, available: 6 },
    { ward: 'Pediatrics', occupied: 21, available: 7 },
    { ward: 'Obs.', occupied: 18, available: 4 },
  ],
  flowTrends: [
    { day: 'Mon', emergencyCases: 38, discharges: 34, avgWaitMins: 26 },
    { day: 'Tue', emergencyCases: 42, discharges: 39, avgWaitMins: 29 },
    { day: 'Wed', emergencyCases: 35, discharges: 41, avgWaitMins: 22 },
    { day: 'Thu', emergencyCases: 44, discharges: 37, avgWaitMins: 28 },
    { day: 'Fri', emergencyCases: 47, discharges: 43, avgWaitMins: 31 },
    { day: 'Sat', emergencyCases: 39, discharges: 40, avgWaitMins: 21 },
    { day: 'Sun', emergencyCases: 33, discharges: 36, avgWaitMins: 19 },
  ],
  staffAvailability: [
    { group: 'Physicians', active: 28, scheduled: 30 },
    { group: 'Nursing Staff', active: 64, scheduled: 70 },
    { group: 'Allied Health', active: 22, scheduled: 25 },
  ],
};
