// gitprofile.config.ts
//
// Majid Ahmad Khan's portfolio. Every fact here comes from dossier/facts.yaml or the CV
// (germany_cvs/simplified). Keep it in step with those files. No phone number on the public site.

const CONFIG = {
  github: {
    username: 'code-mj12', // Name, location and repositories are read live from GitHub.
  },
  /**
   * Deployed to https://code-mj12.github.io/ (repository code-mj12/code-mj12.github.io), so base is '/'.
   */
  base: '/',
  // Profile picture. Leave empty to use the GitHub avatar. To use a photo, put it in public/ and set e.g. '/photo.jpg'.
  avatarUrl: '/avatar.jpg',
  // Line under the name. Leave empty to use the GitHub bio.
  bio: 'Machine Learning Engineer · M.Sc. AI, Universität Passau',
  about: {
    summary:
      'Machine Learning Engineer in Munich. I spent almost three years at Sigrow (full-time until March 2025), taking computer vision models to production and building Python services on Docker and Kubernetes. Since April 2026 I have been a working student at Infineon Technologies, building RAG pipelines and data dashboards. I am finishing an M.Sc. in Artificial Intelligence at Universität Passau (March 2027) and I am looking for full-time machine learning roles in Germany from January 2027.',
    stats: [
      { value: '3 yrs', label: 'ML engineering in industry' },
      { value: '1,000+', label: 'API requests a day served' },
      { value: '90%', label: 'crop disease accuracy (CNN)' },
      { value: '2.3×', label: 'faster dashboard query' },
    ],
  },
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'More on GitHub',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'updated', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Repositories shown, in addition to the featured ones above. Add new repositories here.
        projects: [
          'code-mj12/MLOPS',
          'code-mj12/Crop_recommend',
          'code-mj12/SingleMLpipeline',
          'code-mj12/UrduPoetryGeneration',
          'code-mj12/Roman-to-Urdu-Transliteration',
          'code-mj12/K-Mean-clustering',
          'code-mj12/K-Nearest-Neighbors',
          'code-mj12/Multithreaded-Codes',
        ],
      },
    },
    external: {
      header: 'Featured work',
      // To hide this section, keep it empty. `link` is optional (work projects have no public code).
      projects: [
        {
          title: 'Personal assistant agent',
          description:
            'An email and calendar assistant built with LangGraph. A supervisor routes each request to specialist agents, and every write action waits at a human approval gate where the draft can be edited. Includes a benchmark that compares models on the same tasks.',
          tags: ['LangGraph', 'Agents', 'Human in the loop', 'Gradio'],
          link: 'https://github.com/code-mj12/agentic_ai',
        },
        {
          title: 'Hacker News AI sentiment',
          description:
            'A pipeline that finds Hacker News discussions about AI models and labels aspect and sentiment in a single LLM call, with 50% fewer API calls than the earlier two-step version. Results are exported as charts and JSON.',
          tags: ['LLMs', 'NLP', 'Python', 'pandas'],
          link: 'https://github.com/code-mj12/hn-ai-sentiment',
        },
        {
          title: 'Edge computer vision (Sigrow)',
          description:
            'Deployed a 7-class YOLO segmentation model on a Raspberry Pi 4 with INT8 quantization and ONNX Runtime. Built a 6-class image classifier (DINOv2 + SVM) from 460 hand-labelled images.',
          tags: ['YOLO', 'ONNX Runtime', 'INT8', 'DINOv2'],
        },
        {
          title: 'LLM grower assistant (Sigrow)',
          description:
            "Answers growers' questions from their own sensor data. A router sends each question to a local Qwen3 model or to Claude, and every number is checked against the data before it is shown.",
          tags: ['LLMs', 'Model routing', 'Qwen3', 'Guardrails'],
        },
      ],
    },
  },
  seo: {
    title: 'Majid Ahmad Khan | Machine Learning Engineer',
    description:
      'Machine Learning Engineer in Munich: computer vision, LLM and RAG systems, MLOps. M.Sc. Artificial Intelligence at Universität Passau.',
    imageURL: 'https://code-mj12.github.io/og.jpg',
  },
  social: {
    linkedin: 'majidahmadkhan',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: 'majidahmadkhan',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: '',
    phone: '', // never on the public site
    email: 'majidahmadkhan01@gmail.com',
  },
  resume: {
    fileUrl: '/Majid_Ahmad_Khan_CV.pdf', // built from germany_cvs/public_web (no phone number)
  },
  skills: [
    'Python',
    'PyTorch',
    'TensorFlow',
    'scikit-learn',
    'Computer Vision',
    'YOLO',
    'OpenCV',
    'RAG',
    'LangGraph',
    'LLMs',
    'MLflow',
    'Docker',
    'Kubernetes',
    'GitLab CI/CD',
    'FastAPI',
    'Flask',
    'pytest',
    'SQL',
    'Apache Superset',
    'AWS',
  ],
  experiences: [
    {
      company: 'Infineon Technologies, Munich',
      position: 'Data Scientist / AI Engineer (Working Student)',
      from: 'Apr 2026',
      to: 'Present',
      companyLink: 'https://www.infineon.com',
      highlights: [
        'Production RAG pipelines that let R&D teams search internal design documents, with the source linked for every answer.',
        'Dashboards covering 10,000+ memory orders; made the main view 2.3× faster (89 s to 38.7 s).',
        'A LangGraph multi-agent failure triage system with human approval before anything is posted.',
      ],
    },
    {
      company: 'Sigrow, Netherlands (remote; full-time until Mar 2025)',
      position: 'Machine Learning Engineer & Junior Backend Developer',
      from: 'May 2023',
      to: 'Mar 2026',
      companyLink: 'https://sigrow.com',
      highlights: [
        'Took PyTorch and TensorFlow models to production with Docker, GitLab CI/CD and MLflow.',
        'Flask and FastAPI microservices on Kubernetes serving 1,000+ requests a day, with 85% test coverage.',
        '90% accuracy in crop disease classification from RGB and thermal images.',
        'Led data annotation for a 15-person team: 20% higher model accuracy, 35% fewer redundant labels.',
      ],
    },
    {
      company: 'FAST-NUCES, Islamabad',
      position: 'Lab Demonstrator, Artificial Intelligence',
      from: 'Feb 2023',
      to: 'Jun 2023',
      companyLink: 'https://nu.edu.pk',
      highlights: [
        'Taught deep learning basics and model evaluation to 40+ students in weekly labs.',
      ],
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner',
      body: 'Amazon Web Services',
      year: '2022',
      link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    },
    {
      name: '3rd place, SOFTEC 23 data science competition',
      body: 'Predicting high-cost diabetes patients',
      year: '2023',
      link: '',
    },
    {
      name: 'Middle East Regional Finalist',
      body: 'Huawei ICT Competition',
      year: '2023',
      link: '',
    },
  ],
  educations: [
    {
      institution: 'Universität Passau',
      degree: 'M.Sc. Artificial Intelligence',
      from: 'Mar 2025',
      to: 'Mar 2027 (expected)',
    },
    {
      institution: 'FAST-NUCES, Islamabad',
      degree: "B.Sc. Artificial Intelligence, Dean's List (3 semesters)",
      from: 'Aug 2019',
      to: 'May 2023',
    },
  ],
  publications: [],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'medium', // medium | dev
    username: 'majidahmadkhan', // to hide blog section, keep it empty
    limit: 4, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'winter',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'winter',
      'corporate',
      'nord',
      'light',
      'procyon',
      'dim',
      'night',
      'business',
      'dark',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Built with <a
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a>`,

  enablePWA: false,
};

export default CONFIG;
