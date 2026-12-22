/*
  SUB-EVENTOS / CALLS — BRACIS 2027
  Para criar outro sub-evento, duplique um objeto abaixo e altere:
  slug, sigla, subtítulo, data/local e conteúdo.
  A rota /2027/events/[slug]/ é gerada automaticamente: não é necessário duplicar páginas.
  A versão em português sai em /2027/pt/events/[slug]/.

  TEXTOS BILÍNGUES
  Use L('English', 'Português') em todo texto visível. Um texto sem L(...) aparece igual nos dois idiomas,
  o que serve para siglas, e-mails e nomes oficiais (BRACIS mantém o nome em inglês; ENIAC e WESAAC, em português).
  Termos como Call for Papers, camera-ready, chair, full paper e proceedings ficam em inglês nos dois idiomas.
*/
import { L, localize, type Lang } from '../i18n';

export const subevents2027Data = [
  {
    slug: 'bracis',
    acronym: 'BRACIS',
    subtitle: '37th Brazilian Conference on Intelligent Systems',
    date: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
    location: L('PUCRS Events Center — Porto Alegre, RS', 'Centro de Eventos da PUCRS — Porto Alegre, RS'), // Ideal: até 70 caracteres.
    about: L(
      'The Brazilian Conference on Intelligent Systems (BRACIS) is the main Brazilian scientific forum for research in Artificial Intelligence (AI) and Computational Intelligence (CI). It originated from the combination of the two most important Brazilian events in these areas, the Brazilian Symposium on Artificial Intelligence (SBIA) and the Brazilian Symposium on Neural Networks (SBRN), and has been held under its current name since 2012. BRACIS is an annual event of the Brazilian Computer Society (SBC), promoted by its Special Committees on Artificial Intelligence (CE-IA) and Computational Intelligence (CE-IC), and is held in a different region of Brazil each year. It brings together researchers, practitioners and students to discuss theoretical advances and applications across AI and CI. Papers are written in English and selected through double-anonymous peer review; the proceedings of recent editions were published by Springer in the Lecture Notes in Artificial Intelligence (LNAI) series.',
      'O Brazilian Conference on Intelligent Systems (BRACIS) é o principal fórum científico brasileiro de pesquisa em Inteligência Artificial (IA) e Inteligência Computacional (IC). O BRACIS surgiu da união dos dois eventos brasileiros mais importantes dessas áreas, o Simpósio Brasileiro de Inteligência Artificial (SBIA) e o Simpósio Brasileiro de Redes Neurais (SBRN), e é realizado com o nome atual desde 2012. O BRACIS é um evento anual da Sociedade Brasileira de Computação (SBC), promovido pelas Comissões Especiais de Inteligência Artificial (CE-IA) e de Inteligência Computacional (CE-IC), e ocorre a cada ano em uma região diferente do Brasil. O evento reúne pesquisadores, profissionais e estudantes para discutir avanços teóricos e aplicações em IA e IC. Os artigos são escritos em inglês e selecionados por revisão por pares duplo-anônima; os proceedings das edições recentes foram publicados pela Springer na série Lecture Notes in Artificial Intelligence (LNAI).',
    ),
    callForPapers: L(
      'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
      'Substitua pelo texto oficial da chamada. Resuma o escopo, a elegibilidade e o tipo de trabalho esperado antes de apresentar as instruções detalhadas de submissão.',
    ),
    submission: L(
      'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
      'Substitua por formato, limite de páginas, idioma, regras de anonimização, templates, plataforma de submissão e informações obrigatórias dos autores.',
    ),
    decisionProcess: L(
      'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
      'Explique os critérios de avaliação, as etapas de revisão, os conflitos de interesse, o processo de notificação e as exigências de rebuttal ou de apresentação, se houver.',
    ),
    publication: L(
      'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
      'Explique como os trabalhos selecionados serão publicados, apresentados ou reconhecidos. Inclua informações sobre proceedings e indexação somente depois da confirmação oficial.',
    ),
    topics: [L('Topic 1', 'Tópico 1'),L('Topic 2', 'Tópico 2'),L('Topic 3', 'Tópico 3'),L('Topic 4', 'Tópico 4'),L('Topic 5', 'Tópico 5'),L('Topic 6', 'Tópico 6'),L('Topic 7', 'Tópico 7'),L('Topic 8', 'Tópico 8'),L('Topic 9', 'Tópico 9'),L('Topic 10', 'Tópico 10')],
    dates: [
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Submission deadline', 'Prazo de submissão'), note: L('Timezone / AoE placeholder', 'Fuso horário / AoE a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Decision notification', 'Notificação da decisão'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Camera-ready / final version', 'Camera-ready / versão final'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Presentation at BRACIS', 'Apresentação no BRACIS'), note: L('Room / time placeholder', 'Sala e horário a definir') },
    ],
    chairs: [
      { name: L('Chair Name 1', 'Nome do chair 1'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 2', 'Nome do chair 2'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 3', 'Nome do chair 3'), institution: L('Institution / University', 'Instituição / Universidade') },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'eniac',
    acronym: 'ENIAC',
    subtitle: '24º Encontro Nacional de Inteligência Artificial e Computacional',
    date: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
    location: L('PUCRS Events Center — Porto Alegre, RS', 'Centro de Eventos da PUCRS — Porto Alegre, RS'), // Ideal: até 70 caracteres.
    about: L(
      'ENIAC 2027 is the 24th edition of a series of successful meetings bringing together Artificial Intelligence and Computational Intelligence, supported by the Brazilian Special Interest Groups on Artificial Intelligence and Computational Intelligence of the Brazilian Computer Society. ENIAC is part of the 37th Brazilian Conference on Intelligent Systems (BRACIS). This Brazilian meeting provides a forum for researchers, practitioners, educators, and students to present and discuss innovations, trends, experiences, and developments in the Artificial Intelligence and Computational Intelligence fields. In particular, it is the ideal event for postgraduate and undergraduate students to submit and present their ongoing results, even their first papers.',
      'O ENIAC 2027 é a 24ª edição de uma série de encontros bem-sucedidos que reúnem a Inteligência Artificial e a Inteligência Computacional, com o apoio das Comissões Especiais de Inteligência Artificial e de Inteligência Computacional da Sociedade Brasileira de Computação. O ENIAC faz parte do BRACIS 2027 (37th Brazilian Conference on Intelligent Systems). O encontro oferece um fórum para pesquisadores, profissionais, educadores e estudantes apresentarem e discutirem inovações, tendências, experiências e avanços nas áreas de Inteligência Artificial e Inteligência Computacional. É o evento ideal para estudantes de pós-graduação e de graduação submeterem e apresentarem resultados em andamento, inclusive seus primeiros artigos.',
    ),
    callForPapers: L(
      'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
      'Substitua pelo texto oficial da chamada. Resuma o escopo, a elegibilidade e o tipo de trabalho esperado antes de apresentar as instruções detalhadas de submissão.',
    ),
    submission: L(
      'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
      'Substitua por formato, limite de páginas, idioma, regras de anonimização, templates, plataforma de submissão e informações obrigatórias dos autores.',
    ),
    decisionProcess: L(
      'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
      'Explique os critérios de avaliação, as etapas de revisão, os conflitos de interesse, o processo de notificação e as exigências de rebuttal ou de apresentação, se houver.',
    ),
    publication: L(
      'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
      'Explique como os trabalhos selecionados serão publicados, apresentados ou reconhecidos. Inclua informações sobre proceedings e indexação somente depois da confirmação oficial.',
    ),
    topics: [L('Topic 1', 'Tópico 1'),L('Topic 2', 'Tópico 2'),L('Topic 3', 'Tópico 3'),L('Topic 4', 'Tópico 4'),L('Topic 5', 'Tópico 5'),L('Topic 6', 'Tópico 6'),L('Topic 7', 'Tópico 7'),L('Topic 8', 'Tópico 8'),L('Topic 9', 'Tópico 9'),L('Topic 10', 'Tópico 10')],
    dates: [
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Submission deadline', 'Prazo de submissão'), note: L('Timezone / AoE placeholder', 'Fuso horário / AoE a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Decision notification', 'Notificação da decisão'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Camera-ready / final version', 'Camera-ready / versão final'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Presentation at BRACIS', 'Apresentação no BRACIS'), note: L('Room / time placeholder', 'Sala e horário a definir') },
    ],
    chairs: [
      { name: L('Chair Name 1', 'Nome do chair 1'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 2', 'Nome do chair 2'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 3', 'Nome do chair 3'), institution: L('Institution / University', 'Instituição / Universidade') },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'stil',
    acronym: 'STIL',
    subtitle: L('18th Symposium on Information Technology and Human Language', '18º Simpósio Brasileiro de Tecnologia da Informação e da Linguagem Humana'),
    date: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
    location: L('PUCRS Events Center — Porto Alegre, RS', 'Centro de Eventos da PUCRS — Porto Alegre, RS'), // Ideal: até 70 caracteres.
    about: L(
      'The Symposium on Information Technology and Human Language (STIL) is the most important event in Brazil for researchers interested in publishing significant and innovative results related to Natural Language Processing (NLP), in general (and not only in Portuguese). Since 2023, STIL has been held annually with the support of the Brazilian Computer Society (SBC) and the Special Interest Group on NLP (CE-PLN). In 2027, the 18th STIL will be held in Porto Alegre, RS, Brazil, jointly with BRACIS 2027 (37th Brazilian Conference on Intelligent Systems). The symposium is multidisciplinary and covers several areas related to human language technology, such as Linguistics, Computer Science, Psycholinguistics, and Information Science, bringing together participants from academia and industry.',
      'O Simpósio Brasileiro de Tecnologia da Informação e da Linguagem Humana (STIL) é o evento mais importante do Brasil para pesquisadores interessados em publicar resultados relevantes e inovadores em Processamento de Linguagem Natural (PLN) em geral, sem restrição ao português. Desde 2023, o STIL é realizado anualmente com o apoio da Sociedade Brasileira de Computação (SBC) e da Comissão Especial de PLN (CE-PLN). Em 2027, o 18º STIL será realizado em Porto Alegre, RS, em conjunto com o BRACIS 2027 (37th Brazilian Conference on Intelligent Systems). O simpósio é multidisciplinar e abrange diversas áreas ligadas às tecnologias da linguagem humana, como Linguística, Ciência da Computação, Psicolinguística e Ciência da Informação, reunindo participantes da academia e da indústria.',
    ),
    callForPapers: L(
      'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
      'Substitua pelo texto oficial da chamada. Resuma o escopo, a elegibilidade e o tipo de trabalho esperado antes de apresentar as instruções detalhadas de submissão.',
    ),
    submission: L(
      'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
      'Substitua por formato, limite de páginas, idioma, regras de anonimização, templates, plataforma de submissão e informações obrigatórias dos autores.',
    ),
    decisionProcess: L(
      'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
      'Explique os critérios de avaliação, as etapas de revisão, os conflitos de interesse, o processo de notificação e as exigências de rebuttal ou de apresentação, se houver.',
    ),
    publication: L(
      'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
      'Explique como os trabalhos selecionados serão publicados, apresentados ou reconhecidos. Inclua informações sobre proceedings e indexação somente depois da confirmação oficial.',
    ),
    topics: [L('Topic 1', 'Tópico 1'),L('Topic 2', 'Tópico 2'),L('Topic 3', 'Tópico 3'),L('Topic 4', 'Tópico 4'),L('Topic 5', 'Tópico 5'),L('Topic 6', 'Tópico 6'),L('Topic 7', 'Tópico 7'),L('Topic 8', 'Tópico 8'),L('Topic 9', 'Tópico 9'),L('Topic 10', 'Tópico 10')],
    dates: [
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Submission deadline', 'Prazo de submissão'), note: L('Timezone / AoE placeholder', 'Fuso horário / AoE a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Decision notification', 'Notificação da decisão'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Camera-ready / final version', 'Camera-ready / versão final'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Presentation at BRACIS', 'Apresentação no BRACIS'), note: L('Room / time placeholder', 'Sala e horário a definir') },
    ],
    chairs: [
      { name: L('Chair Name 1', 'Nome do chair 1'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 2', 'Nome do chair 2'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 3', 'Nome do chair 3'), institution: L('Institution / University', 'Instituição / Universidade') },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'wesaac',
    acronym: 'WESAAC',
    subtitle: 'XXI Workshop-Escola sobre Agentes, Ambientes e Aplicações',
    date: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
    location: L('PUCRS Events Center — Porto Alegre, RS', 'Centro de Eventos da PUCRS — Porto Alegre, RS'), // Ideal: até 70 caracteres.
    about: L(
      'The Workshop-School on Agents, Environments, and Applications (WESAAC) is a long-standing national forum dedicated to the study, development, and application of autonomous agents and multi-agent systems. Its primary goal is to foster interaction between students and researchers at all career stages, promote the visibility of ongoing research, and strengthen collaboration among Brazilian research groups in the area. WESAAC combines the depth of a scientific workshop with the formative role of a school. The event features invited lectures by experienced researchers, technical sessions, and the presentation of Full Papers and Short Papers, fostering both mature research contributions and work in progress. By encouraging participation from undergraduate, M.Sc. and Ph.D. students, WESAAC prepares the next generation of researchers and disseminates innovative ideas, methodologies, and applications in agent-based systems. The XXI WESAAC will be held as part of the 37th Brazilian Conference on Intelligent Systems (BRACIS).',
      'O Workshop-Escola sobre Agentes, Ambientes e Aplicações (WESAAC) é um fórum nacional de longa tradição dedicado ao estudo, ao desenvolvimento e à aplicação de agentes autônomos e sistemas multiagentes. Seu objetivo principal é promover a interação entre estudantes e pesquisadores em todos os estágios da carreira, dar visibilidade às pesquisas em andamento e fortalecer a colaboração entre os grupos de pesquisa brasileiros da área. O WESAAC combina a profundidade de um workshop científico com o papel formativo de uma escola. O evento conta com palestras convidadas de pesquisadores experientes, sessões técnicas e a apresentação de full papers e short papers, acolhendo tanto contribuições maduras quanto trabalhos em andamento. Ao incentivar a participação de estudantes de graduação, mestrado e doutorado, o WESAAC prepara a próxima geração de pesquisadores e dissemina ideias, metodologias e aplicações inovadoras em sistemas baseados em agentes. O XXI WESAAC será realizado como parte do BRACIS 2027 (37th Brazilian Conference on Intelligent Systems).',
    ),
    callForPapers: L(
      'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
      'Substitua pelo texto oficial da chamada. Resuma o escopo, a elegibilidade e o tipo de trabalho esperado antes de apresentar as instruções detalhadas de submissão.',
    ),
    submission: L(
      'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
      'Substitua por formato, limite de páginas, idioma, regras de anonimização, templates, plataforma de submissão e informações obrigatórias dos autores.',
    ),
    decisionProcess: L(
      'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
      'Explique os critérios de avaliação, as etapas de revisão, os conflitos de interesse, o processo de notificação e as exigências de rebuttal ou de apresentação, se houver.',
    ),
    publication: L(
      'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
      'Explique como os trabalhos selecionados serão publicados, apresentados ou reconhecidos. Inclua informações sobre proceedings e indexação somente depois da confirmação oficial.',
    ),
    topics: [L('Topic 1', 'Tópico 1'),L('Topic 2', 'Tópico 2'),L('Topic 3', 'Tópico 3'),L('Topic 4', 'Tópico 4'),L('Topic 5', 'Tópico 5'),L('Topic 6', 'Tópico 6'),L('Topic 7', 'Tópico 7'),L('Topic 8', 'Tópico 8'),L('Topic 9', 'Tópico 9'),L('Topic 10', 'Tópico 10')],
    dates: [
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Submission deadline', 'Prazo de submissão'), note: L('Timezone / AoE placeholder', 'Fuso horário / AoE a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Decision notification', 'Notificação da decisão'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Camera-ready / final version', 'Camera-ready / versão final'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Presentation at BRACIS', 'Apresentação no BRACIS'), note: L('Room / time placeholder', 'Sala e horário a definir') },
    ],
    chairs: [
      { name: L('Chair Name 1', 'Nome do chair 1'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 2', 'Nome do chair 2'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 3', 'Nome do chair 3'), institution: L('Institution / University', 'Instituição / Universidade') },
    ],
    contactEmail: 'event-email@example.org',
  },
  {
    slug: 'ctdiac',
    acronym: 'CTDIAC',
    subtitle: L('16th edition of the Thesis and Dissertation Contest in Artificial and Computational Intelligence', '16ª edição do Concurso de Teses e Dissertações em Inteligência Artificial e Computacional'),
    date: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
    location: L('PUCRS Events Center — Porto Alegre, RS', 'Centro de Eventos da PUCRS — Porto Alegre, RS'), // Ideal: até 70 caracteres.
    about: L(
      'The 16th edition of the Thesis and Dissertation Contest in Artificial and Computational Intelligence (CTDIAC) is a satellite event of the 37th Brazilian Conference on Intelligent Systems (BRACIS 2027), which will take place from October 20 to 23, 2027, in Porto Alegre, Rio Grande do Sul, Brazil. As in previous editions, the event aims to recognize and award the best master\'s theses and doctoral dissertations in AI/CI defended at Brazilian universities.',
      'A 16ª edição do Concurso de Teses e Dissertações em Inteligência Artificial e Computacional (CTDIAC) é um evento satélite do BRACIS 2027 (37th Brazilian Conference on Intelligent Systems), que ocorrerá de 20 a 23 de outubro de 2027 em Porto Alegre, Rio Grande do Sul. Como nas edições anteriores, o evento reconhece e premia as melhores dissertações de mestrado e teses de doutorado em IA/IC defendidas em universidades brasileiras.',
    ),
    callForPapers: L(
      'Replace with the official call text. Summarize scope, eligibility and the type of work expected before presenting detailed submission instructions.',
      'Substitua pelo texto oficial da chamada. Resuma o escopo, a elegibilidade e o tipo de trabalho esperado antes de apresentar as instruções detalhadas de submissão.',
    ),
    submission: L(
      'Replace with format, page limit, language, anonymization rules, templates, submission platform and any mandatory author information.',
      'Substitua por formato, limite de páginas, idioma, regras de anonimização, templates, plataforma de submissão e informações obrigatórias dos autores.',
    ),
    decisionProcess: L(
      'Explain evaluation criteria, review stages, conflicts of interest, notification process and any rebuttal or presentation requirements.',
      'Explique os critérios de avaliação, as etapas de revisão, os conflitos de interesse, o processo de notificação e as exigências de rebuttal ou de apresentação, se houver.',
    ),
    publication: L(
      'Explain how selected works will be published, presented or recognized. Include proceedings/indexing information only when officially confirmed.',
      'Explique como os trabalhos selecionados serão publicados, apresentados ou reconhecidos. Inclua informações sobre proceedings e indexação somente depois da confirmação oficial.',
    ),
    topics: [L('Topic 1', 'Tópico 1'),L('Topic 2', 'Tópico 2'),L('Topic 3', 'Tópico 3'),L('Topic 4', 'Tópico 4'),L('Topic 5', 'Tópico 5'),L('Topic 6', 'Tópico 6'),L('Topic 7', 'Tópico 7'),L('Topic 8', 'Tópico 8'),L('Topic 9', 'Tópico 9'),L('Topic 10', 'Tópico 10')],
    dates: [
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Submission deadline', 'Prazo de submissão'), note: L('Timezone / AoE placeholder', 'Fuso horário / AoE a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Decision notification', 'Notificação da decisão'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Camera-ready / final version', 'Camera-ready / versão final'), note: L('Date placeholder', 'Data a definir') },
      { date: L('Month 00, 2027', '00 de mês de 2027'), title: L('Presentation at BRACIS', 'Apresentação no BRACIS'), note: L('Room / time placeholder', 'Sala e horário a definir') },
    ],
    chairs: [
      { name: L('Chair Name 1', 'Nome do chair 1'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 2', 'Nome do chair 2'), institution: L('Institution / University', 'Instituição / Universidade') },
      { name: L('Chair Name 3', 'Nome do chair 3'), institution: L('Institution / University', 'Instituição / Universidade') },
    ],
    contactEmail: 'event-email@example.org',
  },
];

/* Sub-eventos em um idioma. */
export const getSubevents2027 = (lang: Lang = 'en') => localize(subevents2027Data, lang);

/* Versão em inglês, usada pelas páginas que não dependem do idioma. */
export const subevents2027 = getSubevents2027('en');
