import heroCoverDesktopImg from './assets/images/hero_cover_desktop_1796673682403.jpg';
import heroCoverMobileImg from './assets/images/hero_cover_mobile_clean_1796673695975.jpg';
import portraitMarianaAndradeImg from './assets/images/retrato-mariana-andrade-site.jpg';
import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Mariana de Andrade',
    shortName: 'Mariana de Andrade',
    title: 'Nutricionista • Emagrecimento e Hipertrofia',
    registration: '',
    cityTag: 'Goiânia • Atendimento presencial e online',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Mariana de Andrade',
      lead: 'Um olhar técnico e acolhedor para que a alimentação dialogue com a sua vida real.',
      paragraphs: [
        'Mariana de Andrade é nutricionista em Goiânia e há 14 anos acompanha pessoas no emagrecimento, na hipertrofia e na construção de uma relação mais tranquila com a comida.',
        'Mestre em Nutrição e Saúde e especialista em Nutrição Esportiva, Mariana une ciência e prática para montar planos que cabem na rotina real de cada pessoa, no consultório e no online. Também atua com nutrição voltada para estética.',
      ],
      pillars: [
        {
          label: 'Escuta individualizada',
          description: 'Atenção ao histórico alimentar, rotina de descanso, sinais do corpo e preferências.',
        },
        {
          label: 'Possibilidade prática',
          description: 'Caminhos pensados para funcionar em casa, no trabalho e na prática esportiva.',
        },
        {
          label: 'Relação com a comida',
          description: 'Orientação equilibrada, sem extremismos e com clareza para escolher com autonomia.',
        },
      ],
    },
    portrait: {
      src: portraitMarianaAndradeImg,
      alt: 'Retrato de Mariana de Andrade em ambiente claro de consultório',
      objectPosition: '50% 18%',
      caption: 'Retrato de Mariana de Andrade, nutricionista em Goiânia.',
    },
  },
  brand: {
    logo: {
      wordmark: 'Mariana de Andrade',
      monogram: 'MA',
      descriptor: 'Nutricionista • Emagrecimento e Hipertrofia',
    },
    colors: {
      warmWhite: '#F4F3EC',
      deepGreen: '#1F3A2B',
      supportSand: '#EFE5D0',
      darkText: '#1A2020',
      lightGreen: '#5B8C6C',
    },
    fonts: {
      serif: "'Playfair Display', Georgia, serif",
      sans: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
  },
  hero: {
    identification: 'Mariana de Andrade • Nutrição para emagrecimento e hipertrofia',
    headline: 'Emagreça e ganhe massa muscular com um plano feito para você.',
    subheadline: 'Acompanhamento nutricional em Goiânia, presencial e online, para emagrecimento, hipertrofia e estética, respeitando sua rotina e seus objetivos.',
    primaryCta: {
      label: 'Agendar minha consulta',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça o acompanhamento',
      href: '#etapas',
    },
    videos: {
      enabled: true,
      concept: 'Vídeo realista de atendimento nutricional, escuta e planejamento alimentar em consultório.',
      desktop: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Desktop_16_9_-_30s_5884b30e.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Mobile_9_16_-_30s_be8c06fd.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: heroCoverDesktopImg,
      desktopAlt: 'Mesa de atendimento nutricional iluminada por luz natural.',
      mobileSrc: heroCoverMobileImg,
      mobileAlt: 'Retrato vertical ilustrativo em ambiente acolhedor de atendimento.',
    },
    framing: {
      desktopObjectPosition: '50% 45%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Frentes de cuidado pensadas para diferentes momentos.',
      subtitle: 'Selecione uma área para conhecer o foco das orientações e como o planejamento se adapta a cada demanda.',
      items: [
        {
          id: 'emagrecimento',
          number: '01',
          title: 'Emagrecimento',
          shortDescription: 'Plano alimentar para emagrecer com saúde, sem dietas restritivas e com acompanhamento próximo.',
          details: 'Avaliação da rotina, preferências e histórico para construir um plano alimentar que caiba no seu dia a dia e sustente o resultado ao longo do tempo.',
          focusPoints: [
            'Ajustes graduais conforme a sua rotina',
            'Cardápio flexível com substituições claras',
            'Acompanhamento para manter o resultado',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'hipertrofia',
          number: '02',
          title: 'Hipertrofia',
          shortDescription: 'Estratégia nutricional para ganho de massa muscular alinhada ao seu treino e à sua rotina.',
          details: 'Organização de energia, proteína e hidratação antes, durante e após os treinos para apoiar força, recuperação e evolução muscular.',
          focusPoints: [
            'Distribuição de energia conforme os horários de treino',
            'Atenção à hidratação e à recuperação entre sessões',
            'Planejamento realista para dias de treino e descanso',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela artesanal com iogurte, frutas frescas, sementes e garrafa de água sobre pedra natural.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'saude-e-estetica',
          number: '03',
          title: 'Saúde e estética',
          shortDescription: 'Cuidado alimentar para apoiar saúde da pele, disposição e bem estar no dia a dia.',
          details: 'Orientações que conectam alimentação, hidratação e rotina para apoiar uma aparência saudável e uma relação tranquila com a comida.',
          focusPoints: [
            'Rotina alimentar alinhada ao seu objetivo estético',
            'Atenção à hidratação e à qualidade das refeições',
            'Flexibilidade para compromissos sociais e trabalho',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas que organizam todo o acompanhamento.',
      subtitle: 'Um processo transparente, conduzido com calma para que você entenda o porquê de cada escolha desde o início.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description: 'Alinhamento inicial pelo WhatsApp para entender seu objetivo, preferência de formato e disponibilidade.',
        },
        {
          step: '02',
          title: 'Consulta e compreensão da rotina',
          description: 'Conversa atenta sobre hábitos, horários de refeições, prática física, preferências e histórico de saúde.',
        },
        {
          step: '03',
          title: 'Planejamento alimentar',
          description: 'Elaboração de um plano individualizado com opções factíveis, equivalências e orientações diretas ao seu dia a dia.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description: 'Revisão periódica para avaliar como o plano funcionou na prática e recalibrar o que for necessário.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Cuidado próximo, sem fórmulas prontas.',
      subtitle: 'Um cuidado alimentar construído para a sua rotina, sem seguir um caminho único para todas as pessoas.',
      image: {
        src: diferenciaisImg,
        alt: 'Mesa com caderno de planejamento, frutas frescas e uma garrafa de água sobre fundo de madeira.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Planejamento que considera a rotina',
          description: 'Horários de deslocamento, refeições em família, treinos e preferências reais guiam a estrutura do plano.',
        },
        {
          number: '02',
          title: 'Orientações claras e aplicáveis',
          description: 'Em vez de recomendações abstratas, você recebe exemplos concretos de combinações e trocas simples para o dia a dia.',
        },
        {
          number: '03',
          title: 'Acompanhamento individualizado',
          description: 'Os encontros observam como você se adapta às mudanças propostas, ajustando o caminho no ritmo possível para você.',
        },
        {
          number: '04',
          title: 'Experiência de 14 anos',
          description: 'Há 14 anos acompanhando pessoas em Goiânia na transformação do corpo e da relação com a comida.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Presencial e online, adaptados ao seu dia.',
      subtitle: 'Duas formas de atendimento configuráveis para acompanhar a sua preferência de deslocamento e agenda.',
      items: [
        {
          id: 'presencial',
          enabled: true,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description: 'Consulta realizada pessoalmente em ambiente acolhedor e reservado, permitindo conversa aprofundada sobre a sua rotina.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Detalhe de ambiente acolhedor de consultório com luz suave e texturas naturais.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento online',
          description: 'Encontro por vídeo com a mesma escuta clínica e atenção à rotina, ideal para quem busca praticidade no dia a dia.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Consultório representado por uma cena calma, clara e organizada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Três formatos para o seu momento de cuidado.',
      subtitle: 'Valores sob consulta pelo WhatsApp, conforme a modalidade e o formato de acompanhamento.',
      illustrativeNote: 'Valores sob consulta pelo WhatsApp.',
      featureCatalog: [
        { id: 'consulta-detalhada', label: 'Consulta detalhada de rotina, saúde e objetivos' },
        { id: 'plano-individualizado', label: 'Plano alimentar individualizado com substituições' },
        { id: 'guia-compras', label: 'Guia prático de compras e organização semanal' },
        { id: 'material-digital', label: 'Material digital de apoio após a consulta' },
        { id: 'retornos-revisao', label: 'Consultas de retorno para revisão e ajustes' },
        { id: 'canal-duvidas', label: 'Canal de dúvidas entre consultas em dias úteis' },
        { id: 'estrategia-treinos', label: 'Estratégia nutricional periódica alinhada aos treinos' },
        { id: 'readequacoes', label: 'Readequações contínuas ao longo de todo o ciclo' },
      ],
      items: [],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle: 'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Primeiro contato',
      title: 'Prepare seu pedido de agendamento em três passos.',
      subtitle: 'Responda às três perguntas rápidas para organizar sua mensagem antes de conversar.',
      stepTitles: ['Qual é o principal objetivo do contato?', 'Qual modalidade você prefere?', 'Qual é o melhor período para retorno?'],
      objectives: ['Emagrecimento', 'Hipertrofia', 'Saúde e estética', 'Outro objetivo'],
      modalityOptions: ['Atendimento presencial', 'Atendimento online', 'Ainda não sei'],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice: 'A mensagem abaixo é uma prévia organizada e nenhuma informação é enviada automaticamente.',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Exemplo, preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas frequentes.',
      subtitle: 'Esclarecimentos diretos sobre o funcionamento da consulta, o formato online e a organização inicial.',
      items: [
        {
          question: 'Como funciona a primeira consulta?',
          answer: 'O encontro começa com uma conversa detalhada sobre sua rotina, preferências alimentares, horários, treinos e objetivos. A partir disso, Mariana monta um plano alimentar individualizado para o seu momento.',
        },
        {
          question: 'Como acontece o atendimento online?',
          answer: 'A consulta é realizada por videochamada em horário reservado, com o mesmo tempo de escuta e cuidado do atendimento presencial. Você recebe o plano e os materiais em formato digital.',
        },
        {
          question: 'Preciso seguir um cardápio fechado todos os dias?',
          answer: 'Não. A proposta prioriza combinações flexíveis e listas de substituições claras, para que você saiba o que trocar sem sair do plano.',
        },
        {
          question: 'Qual é o valor da consulta?',
          answer: 'Os valores são informados no WhatsApp, conforme a modalidade e o formato de acompanhamento.',
        },
        {
          question: 'Como solicito o agendamento de um horário?',
          answer: 'Você pode usar o fluxo de primeiro contato nesta página para organizar seu objetivo, preferência de modalidade e melhor período para retorno. Depois é só abrir a conversa no WhatsApp.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Quer conversar sobre o seu momento e conhecer o acompanhamento?',
      subtitle: 'Organize seu contato inicial de forma simples para alinhar modalidade e disponibilidade de agenda.',
      ctaLabel: 'Agendar minha consulta',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '5562998177728',
      display: '(62) 99817 7728',
      defaultMessage: 'Olá, Mariana, gostaria de consultar informações sobre agendamento nutricional.',
      baseUrl: '',
    },
    instagram: {
      handle: '@marianadeandradenutri',
      url: 'https://www.instagram.com/marianadeandradenutri',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Horários sob consulta pelo WhatsApp',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço Nutrire em Goiânia.',
    subtitle: 'Atendimento presencial no Espaço Nutrire e atendimento online para todo o Brasil.',
    addressConfirmed: false,
    demoTitle: 'O endereço exato será confirmado em breve.',
    demoSubtitle: 'Até a confirmação, o atendimento presencial acontece no Espaço Nutrire em Goiânia. Peça a rota e os horários pelo WhatsApp.',
    demoMapLabel: 'Mapa da região de Goiânia até a confirmação do endereço exato.',
    clinicName: 'Espaço Nutrire',
    address: {
      street: '',
      complement: '',
      cityState: 'Goiânia, Goiás',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Imagem ilustrativa de recepção tranquila com parede verde profunda, madeira clara e iluminação suave.',
      caption: 'Fotografia ilustrativa de ambientação.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      { id: 'google-maps', label: 'Google Maps', url: '' },
      { id: 'waze', label: 'Waze', url: '' },
    ],
  },
  settings: {
    demoMode: false,
    demoNotice: 'Prévia do site para aprovação.',
    demoActionNotices: {
      whatsapp: 'O WhatsApp da Mariana já está configurado neste site.',
      instagram: 'O Instagram da Mariana já está configurado neste site.',
      maps: 'O endereço exato ainda não foi confirmado. Peça a rota pelo WhatsApp.',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: false,
      testimonials: false,
      preContact: true,
      faq: true,
      location: true,
      finalCta: true,
    },
  },
};
