/*
  SUB-EVENTOS / CALLS — BRACIS 2027
  Para criar outro sub-evento, duplique um objeto abaixo e altere:
  slug, sigla, subtítulo, data/local e conteúdo.
  A rota /2027/events/[slug]/ é gerada automaticamente: não é necessário duplicar páginas.
*/
export const subevents2027 = [
  {
    slug: 'bracis',
    acronym: 'BRACIS',
    subtitle: '37th Brazilian Conference on Intelligent Systems',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'The Brazilian Conference on Intelligent Systems (BRACIS) is the main Brazilian scientific forum for research in Artificial Intelligence (AI) and Computational Intelligence (CI). It originated from the combination of the two most important Brazilian events in these areas, the Brazilian Symposium on Artificial Intelligence (SBIA) and the Brazilian Symposium on Neural Networks (SBRN), and has been held under its current name since 2012. BRACIS is an annual event of the Brazilian Computer Society (SBC), promoted by its Special Committees on Artificial Intelligence (CE-IA) and Computational Intelligence (CE-IC), and is held in a different region of Brazil each year. It brings together researchers, practitioners and students to discuss theoretical advances and applications across AI and CI. Papers are written in English and selected through double-anonymous peer review; the proceedings of recent editions were published by Springer in the Lecture Notes in Artificial Intelligence (LNAI) series.',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'eniac',
    acronym: 'ENIAC',
    subtitle: '24º Encontro Nacional de Inteligência Artificial e Computacional',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'ENIAC 2027 is the 24th edition of a series of successful meetings bringing together Artificial Intelligence and Computational Intelligence, supported by the Brazilian Special Interest Groups on Artificial Intelligence and Computational Intelligence of the Brazilian Computer Society. ENIAC is part of the 37th Brazilian Conference on Intelligent Systems (BRACIS). This Brazilian meeting provides a forum for researchers, practitioners, educators, and students to present and discuss innovations, trends, experiences, and developments in the Artificial Intelligence and Computational Intelligence fields. In particular, it is the ideal event for postgraduate and undergraduate students to submit and present their ongoing results, even their first papers.',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'stil',
    acronym: 'STIL',
    subtitle: '18th Symposium on Information Technology and Human Language',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'The Symposium on Information Technology and Human Language (STIL) is the most important event in Brazil for researchers interested in publishing significant and innovative results related to Natural Language Processing (NLP), in general (and not only in Portuguese). Since 2023, STIL has been held annually with the support of the Brazilian Computer Society (SBC) and the Special Interest Group on NLP (CE-PLN). In 2027, the 18th STIL will be held in Porto Alegre, RS, Brazil, jointly with BRACIS 2027 (37th Brazilian Conference on Intelligent Systems). The symposium is multidisciplinary and covers several areas related to human language technology, such as Linguistics, Computer Science, Psycholinguistics, and Information Science, bringing together participants from academia and industry.',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'kdmile',
    acronym: 'KDMILE',
    subtitle: '15th Symposium on Knowledge Discovery, Mining and Learning (KDMiLe)',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'The Symposium on Knowledge Discovery, Mining and Learning (KDMiLe) aims at integrating researchers, practitioners, developers, students, and users to present their research results, discuss ideas, and exchange techniques, tools, and practical experiences related to the Data Mining and Machine Learning areas. KDMiLe originated from WAAMD (Workshop em Algoritmos e Aplicações de Mineração de Dados), held from 2005 to 2009 as a workshop of the Brazilian Symposium on Databases (SBBD). Since 2013, KDMiLe has been organized in conjunction with the Brazilian Conference on Intelligent Systems (BRACIS) or the Brazilian Symposium on Databases (SBBD). In 2027, in its fifteenth edition, KDMiLe will be held at PUCRS in Porto Alegre, Rio Grande do Sul, from October 20 to October 23, in conjunction with BRACIS.',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'wesaac',
    acronym: 'WESAAC',
    subtitle: 'XXI Workshop-Escola sobre Agentes, Ambientes e Aplicações',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'The Workshop-School on Agents, Environments, and Applications (WESAAC) is a long-standing national forum dedicated to the study, development, and application of autonomous agents and multi-agent systems. Its primary goal is to foster interaction between students and researchers at all career stages, promote the visibility of ongoing research, and strengthen collaboration among Brazilian research groups in the area. WESAAC combines the depth of a scientific workshop with the formative role of a school. The event features invited lectures by experienced researchers, technical sessions, and the presentation of Full Papers and Short Papers, fostering both mature research contributions and work in progress. By encouraging participation from undergraduate, M.Sc. and Ph.D. students, WESAAC prepares the next generation of researchers and disseminates innovative ideas, methodologies, and applications in agent-based systems. The XXI WESAAC will be held as part of the 37th Brazilian Conference on Intelligent Systems (BRACIS).',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'ctdiac',
    acronym: 'CTDIAC',
    subtitle: '16th edition of the Thesis and Dissertation Contest in Artificial and Computational Intelligence',
    date: 'October 20–23, 2027',
    location: 'PUCRS — Porto Alegre, RS', // Ideal: até 70 caracteres.
    about: 'The 16th edition of the Thesis and Dissertation Contest in Artificial and Computational Intelligence (CTDIAC) is a satellite event of the 37th Brazilian Conference on Intelligent Systems (BRACIS 2027), which will take place from October 20 to 23, 2027, in Porto Alegre, Rio Grande do Sul, Brazil. As in previous editions, the event aims to recognize and award the best master\'s theses and doctoral dissertations in AI/CI defended at Brazilian universities.',
    callForPapers: 'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
    submission: 'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
    decisionProcess: 'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
    publication: 'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
    topics: ['Topic 1','Topic 2','Topic 3','Topic 4','Topic 5','Topic 6','Topic 7','Topic 8','Topic 9','Topic 10'],
    dates: [
      { date: 'Month 00, 2027', title: 'Submission deadline', note: 'Timezone / AoE placeholder' },
      { date: 'Month 00, 2027', title: 'Decision notification', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Camera-ready / final version', note: 'Date placeholder' },
      { date: 'Month 00, 2027', title: 'Presentation at BRACIS', note: 'Room / time placeholder' },
    ],
    chairs: [
      { name: 'Chair Name 1', institution: 'Institution / University' },
      { name: 'Chair Name 2', institution: 'Institution / University' },
      { name: 'Chair Name 3', institution: 'Institution / University' },
    ],
    contactEmail: 'event-email@example.org',
  },
];
