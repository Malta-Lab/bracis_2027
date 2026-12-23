import { subevents2027Data } from './subevents-2027';
import { L, localize, type Lang } from '../i18n';

/* TEXTOS BILÍNGUES
   Todo texto visível usa L('English', 'Português'). O inglês é o idioma padrão do site.
   Nomes de comitês e cargos (Program Committee, General Chair...) e termos como
   Call for Papers e keynote ficam em inglês também na versão em português (ver src/i18n/index.ts).
   As páginas leem estes dados com getEdition2027(lang). */
const edition2027Data = {
  year: '2027',
  /* Idiomas em que a edição está publicada. Com 'pt', o cabeçalho mostra o seletor EN | PT. */
  languages: ['en', 'pt'],
  editionNumber: '37',
  conferenceName: '37th Brazilian Conference on Intelligent Systems',
  city: 'Porto Alegre',
  state: 'RS',
  country: L('Brazil', 'Brasil'),
  dates: L('October 20–23, 2027', '20 a 23 de outubro de 2027'),
  venue: L('PUCRS Events Center', 'Centro de Eventos da PUCRS'),

  /* EVENTO CO-LOCALIZADO — link usado na home (seção "Edição conjunta") e na página Attending.
     O site do SBBD tem o português na raiz da edição e o inglês em /en/. */
  colocated: {
    name: 'SBBD 2027',
    href: L('https://sbbd.org.br/2027/en/', 'https://sbbd.org.br/2027/'),
  },

  /* VENUE — usado na página Attending.
     Troque endereço, texto, foto e mapa a cada edição.
     Mapa: o formato q=...&output=embed do Google Maps dispensa API key para este uso simples. */
  venueAddress: 'Avenida Ipiranga, 6681, Partenon — Porto Alegre, RS',
  venueDescription: L(
    'The main campus of PUCRS (Pontifical Catholic University of Rio Grande do Sul) covers more than 55 hectares in the Partenon district of Porto Alegre. Alongside its schools and central library, it hosts the PUCRS Museum of Science and Technology, the Tecnopuc science and technology park and the PUCRS Events Center (building 41), one of the largest in southern Brazil. Hospital São Lucas da PUCRS is on the north block of the campus, across Avenida Ipiranga. The campus has restaurants and cafés, paid parking with more than 6,000 spaces, and city buses along Avenida Ipiranga and Avenida Bento Gonçalves.',
    'O campus central da PUCRS (Pontifícia Universidade Católica do Rio Grande do Sul) ocupa mais de 55 hectares no bairro Partenon, em Porto Alegre. Além das escolas e da biblioteca central, ele abriga o Museu de Ciências e Tecnologia da PUCRS, o parque científico e tecnológico Tecnopuc e o Centro de Eventos da PUCRS (prédio 41), um dos maiores do sul do Brasil. O Hospital São Lucas da PUCRS fica na quadra norte do campus, do outro lado da Avenida Ipiranga. O campus tem restaurantes e cafés, estacionamento pago com mais de 6.000 vagas e linhas de ônibus urbanos nas avenidas Ipiranga e Bento Gonçalves.',
  ),
  venuePhoto: '/assets/2027/venue-pucrs.jpg',
  mapEmbedUrl: 'https://www.google.com/maps?q=PUCRS%2C%20Avenida%20Ipiranga%206681%2C%20Porto%20Alegre&output=embed',

  /* NOVA EDIÇÃO — COR DE DESTAQUE
     Usada em CTAs, links ativos, ícones e pequenos detalhes de interface.
     Ela NÃO precisa ser igual às cores do degradê do banner. */
  accentColor: '#fd5745',

  /* NOVA EDIÇÃO — DEGRADÊ DO BANNER
     O banner usa APENAS DUAS cores para manter consistência entre as edições.
     O padrão abaixo é neutro (cinzas), mas cada organização pode personalizá-lo.
     Exemplos: petróleo #073642 → #168f82 | roxo #24143c → #7548a8. */
  heroGradientStart: '#fd5745',
  heroGradientEnd: '#00b3ce',

  /* LOGO ANUAL
     SVG é preferível. Para PNG: fundo transparente, 1600×700 px recomendado,
     mínimo 1200 px de largura e idealmente até ~700 KB. */
  editionLogo: '/assets/2027/bracis-2027-logo.png',
  editionLogoAlt: L(
    'SBBD and BRACIS 2027 joint logo, with the Usina do Gasômetro in front of a red sun',
    'Logo conjunto do SBBD e do BRACIS 2027, com a Usina do Gasômetro diante de um sol vermelho',
  ),

  registration: {
    statusTitle: L('Registration opening soon', 'Inscrições em breve'), // Ideal ≤45 caracteres.
    statusDetail: L('Registration dates will be announced', 'As datas de inscrição serão divulgadas'), // Ideal ≤90.
    ctaLabel: L('Register now', 'Inscreva-se'),
    ctaHref: '#', // SUBSTITUIR pelo link oficial de inscrição.
  },

  /* MENU 2
     Itens com children viram dropdowns. Não crie uma página para o pai do dropdown.
     Events é alimentado automaticamente por src/data/subevents-2027.ts. */
  nav: [
    {
      key: 'events',
      label: L('Events & Call for Papers', 'Eventos e Call for Papers'),
      icon: 'file',
      children: subevents2027Data.map((event) => ({
        label: event.acronym,
        description: event.subtitle,
        href: `/2027/events/${event.slug}/`,
      })),
    },
    {
      key: 'program',
      label: L('Program', 'Programação'),
      icon: 'schedule',
      children: [
        { label: L('General Schedule', 'Programação geral'), description: L('Conference-wide schedule by day', 'Programação da conferência, dia a dia'), href: '/2027/program/general-schedule/' },
        { label: L('Speakers', 'Palestrantes'), description: L('Keynote and invited speakers', 'Keynotes e palestrantes convidados'), href: '/2027/program/speakers/' },
      ],
    },
    { key: 'attending', label: L('Attending', 'Local e viagem'), icon: 'pin', href: '/2027/attending/' },
    { key: 'organization', label: L('Organization', 'Organização'), icon: 'users', href: '/2027/organization/' },
  ],
};

/* Dados da edição em um idioma. Os caminhos (href) ficam sem o segmento /pt/:
   os layouts e as páginas aplicam localizedPath() ao montar os links. */
export const getEdition2027 = (lang: Lang = 'en') => localize(edition2027Data, lang);

/* Versão em inglês, usada pelas páginas que não dependem do idioma. */
export const edition2027 = getEdition2027('en');
