const christmasCampaignLabel = 'NATAL VALUTIN';

export const christmasCollectionHref = '/catalogo/natal-2026';
export const featuredDressHandle = 'vestido-maternelli-vermelho-vlt-josi002ct';

const yearEndClosureNoticeStart = Date.parse('2026-12-29T00:00:00-03:00');
const yearEndClosureNoticeEnd = Date.parse('2027-01-04T00:00:00-03:00');

export function isYearEndClosureNoticeActive(date = new Date()) {
  const time = date.getTime();
  return time >= yearEndClosureNoticeStart && time < yearEndClosureNoticeEnd;
}

export function isChristmasCampaignActive(date = new Date()) {
  return seasonalCampaign(date).label === christmasCampaignLabel;
}

export function seasonalCampaign(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year:'numeric', month:'2-digit',day:'2-digit' }).formatToParts(date);
  const value=(key:string)=>Number(parts.find(p=>p.type===key)?.value);
  if(value('year')===2026){
    const month=value('month'),day=value('day');
    if(month===9 && day<20)return {label:'PRIMAVERA VALUTIN',title:'Leveza para os dias de primavera.',body:'Algodão, cores delicadas e detalhes para acompanhar a infância. Explore as peças e encontre tamanhos e combinações com nossa equipe.'};
    if((month===9&&day>=20)||(month===10&&day<=12))return {label:'DIA DAS CRIANÇAS',title:'Um presente para viver a infância.',body:'Escolha com carinho: peças para brincar, passear e celebrar. Nossa equipe ajuda com o tamanho e a combinação para presentear.'};
    if(month===10)return {label:'PRIMAVERA · OCASIÕES ESPECIAIS',title:'Para os encontros que viram lembrança.',body:'Do passeio em família às celebrações, encontre uma composição especial e consulte tamanhos com nossa equipe.'};
    if(month===11)return {label:'CURADORIA DE FIM DE ANO',title:'Os primeiros detalhes de uma celebração.',body:'Inspire-se para os encontros de fim de ano e comece a escolher os presentes de Natal. Consulte as opções disponíveis com nossa equipe.'};
    if(month===12&&day<=25)return {
      label:christmasCampaignLabel,
      title:'O carinho também está no que vestimos.',
      body:'Para presentear e compartilhar a ceia em família. Consulte tamanhos, disponibilidade e prazos de atendimento antes de combinar sua compra.',
      babyProductHandles:[
        featuredDressHandle,
        'macacao-curto-pima-bordado-vermelho-vlt25-bd023bb',
        'composicao-auriel-orquidea-vermelha',
        'jardineira-fleece-vermelha-vlt-ro085bb',
        'macacao-curto-aviao-bordado-vermelho-pv24-25kil010bb',
        'jardineira-cargo-listras-azuis-pv26-27ge009bb',
        'shorts-algodao-rosa',
        'vestido-casinha-abelha-azul-vlt-nad004bb',
      ],
      childOutfits:[
        {
          slug:'camisa-bege-bermuda-verde',
          title:'Camisa bege e bermuda verde',
          image:'/media/natal-look-camisa-bege-bermuda-verde.png',
          pieces:[
            {handle:'camisa-linho',label:'Ver camisa bege'},
            {handle:'bermuda-linho-verde',label:'Ver bermuda verde'},
          ],
        },
        {
          slug:'polo-branca-bermuda-marinho',
          title:'Polo branca e bermuda marinho',
          image:'/media/natal-look-polo-branca-bermuda-marinho.png',
          pieces:[
            {handle:'polo-algodao-pima-pf045ct-branca',label:'Ver polo branca'},
            {handle:'bermuda-marinho-bolsos-frontais',label:'Ver bermuda marinho'},
          ],
        },
      ],
      productHandles:[
        'macacao-tricoline',
        'conjunto-camisa-shorts-verde',
        'macacao-bordado-elefante',
        'vestido-bordado-creme',
        'vestido-laise-babados-vermelho-vlt-ange009ct',
        'vestido-vermelho-casinha-abelha-vlt-josi004ct',
        'vestido-bordado-verde',
        'vestido-bordado-listrado-azul',
        'vestido-linho-pregas-vermelho-ange012ct',
        'vestido-linho-pregas-verde-ange012ct',
        'vestido-malha-floral-vlt-geni015ct-off-white',
        'vestido-floral-gola-verde',
      ],
    };
    if(month===12)return {label:'BOAS FESTAS',title:'Novas lembranças para vestir.',body:'A família Valutin deseja boas festas. Encontre inspirações para os próximos encontros e consulte nosso atendimento.'};
  }
  return {label:'CURADORIA VALUTIN',title:'Uma elegância que pertence à infância.',body:'Peças para bebês e crianças, encontros em família e presentes escolhidos com cuidado. Consulte as opções com nossa equipe.'};
}

// Curated from the current catalog; additions to the collection are intentional.
export const springSummerSourceHandles = [
  'camiseta-algodao', 'conjunto-laise', 'vestido-percal-tricolor',
  'vestido-de-laise', 'vestido-listrado-algodao', 'saia-algodao',
  'macacao-tricoline', 'macacao-fustao', 'conjunto-body-shorts',
  'bloomer-fustao', 'vestido-xadrez', 'vestido-algodao-rosa',
  'bermuda-linho', 'camisa-linho', 'body-linho', 'shorts-algodao',
  'vestido-laise-novidades', 'vestido-algodao-bordado',
] as const;
