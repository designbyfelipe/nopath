const translations = {
  en: {
    skip: 'Skip to content', navAbout: 'ABOUT', navMusic: 'MUSIC', navLive: 'LIVE', navContact: 'CONTACT',
    location: 'LISBON, PORTUGAL · HEAVY MUSIC',
    heroTagline: 'HEAVY MUSIC<br>AGAINST HATE<br>&amp; BIGOTRY.',
    heroNote: 'A FOUR-PIECE FORCE FROM LISBON.<br>NO SHORTCUTS. NO COMFORT.', heroCta: 'ENTER THE NOISE',
    aboutLabel: 'THE BAND', origin: 'LISBON, PORTUGAL', statementLabel: 'A STATEMENT, NOT A SLOGAN.',
    statement: 'MUSIC<br>AGAINST<br><em>HATE.</em>', aboutSideNote: 'PERSONAL REBELLION.<br>POLITICAL ANGER.<br>COLLECTIVE RELEASE.',
    bioLead: 'NoPath represents the new wave of sonic fury emerging from Lisbon’s heavy scene.',
    bioBody: 'Anchored by the visceral statement “Heavy music against hate and bigotry”, the Portuguese four-piece delivers a chaotic yet calculated mix of modern metalcore breakdowns and old-school punk urgency. Fueled by raw personal and political rebellion, their single “Damned Saints” serves as the perfect blueprint for their suffocating atmosphere.',
    bioLive: 'Their live shows are a volatile wave of energy, turning the stage into a space for collective catharsis and absolute defiance.',
    lineupTitle: 'THE FOUR', vocals: 'VOCALS', bass: 'BASS', drums: 'DRUMS', guitar: 'GUITAR',
    musicLabel: 'LATEST RELEASE', singleOut: 'NO PATH · SINGLE',
    singleDescription: 'Raw personal and political rebellion. The sound of a suffocating atmosphere pushed to the breaking point.',
    askForMusic: 'ASK FOR LISTENING LINKS', musicLinkNote: 'Streaming links will be added here.',
    liveLabel: 'LIVE & VIDEO', archive: 'SELECTED MATERIAL / ARCHIVE', liveTitle: 'BUILT<br>FOR THE<br><em>ROOM.</em>',
    liveIntro: 'A volatile wave of energy. No distance between the band and the room. These are fragments of the NoPath live world.',
    featuredVideo: 'FEATURED VIDEO', blindDescription: 'A visual piece featuring the four members of NoPath. Directed by Guilherme Miraculo. Music recorded by NoPath.',
    posterArchive: 'POSTER ARCHIVE', liveFootage: 'LIVE FOOTAGE', liveFootageTitle: 'NO STAGE<br>IS TOO SMALL.',
    liveFootageText: 'Three live video recordings are featured in the press kit.',
    contactLabel: 'GET IN TOUCH', booking: 'BOOKING / PRESS / COLLABORATIONS', contactTitle: 'MAKE<br>SOME<br><em>NOISE.</em>',
    footerText: 'INDEPENDENT / LOUD / UNCOMPROMISING', backTop: 'BACK TO TOP ↑'
  },
  pt: {
    skip: 'Pular para o conteúdo', navAbout: 'A BANDA', navMusic: 'MÚSICA', navLive: 'AO VIVO', navContact: 'CONTATO',
    location: 'LISBOA, PORTUGAL · MÚSICA PESADA',
    heroTagline: 'MÚSICA PESADA<br>CONTRA O ÓDIO<br>&amp; O FANATISMO.',
    heroNote: 'QUARTETO DE LISBOA.<br>SEM ATALHOS. SEM CONFORTO.', heroCta: 'ENTRE NO RUÍDO',
    aboutLabel: 'A BANDA', origin: 'LISBOA, PORTUGAL', statementLabel: 'UMA DECLARAÇÃO, NÃO UM SLOGAN.',
    statement: 'MÚSICA<br>CONTRA<br><em>O ÓDIO.</em>', aboutSideNote: 'REBELIÃO PESSOAL.<br>RAIVA POLÍTICA.<br>CATARSE COLETIVA.',
    bioLead: 'NoPath representa a nova onda de fúria sónica emergindo da cena pesada de Lisboa.',
    bioBody: 'Ancorado pela declaração visceral “Música pesada contra o ódio e o fanatismo”, o quarteto português oferece uma mistura caótica, mas calculada, de quebras modernas de metalcore e urgência punk da velha escola. Alimentado por uma rebelião pessoal e política crua, seu single “Damned Saints” serve como o modelo perfeito para sua atmosfera sufocante.',
    bioLive: 'Seus shows ao vivo são uma onda volátil de energia, transformando o palco em um espaço para catarse coletiva e desafio absoluto.',
    lineupTitle: 'OS QUATRO', vocals: 'VOCAL', bass: 'BAIXO', drums: 'BATERIA', guitar: 'GUITARRA',
    musicLabel: 'LANÇAMENTO', singleOut: 'NOPATH · SINGLE',
    singleDescription: 'Rebelião pessoal e política crua. O som de uma atmosfera sufocante levada ao ponto de ruptura.',
    askForMusic: 'SOLICITAR LINKS PARA OUVIR', musicLinkNote: 'Os links das plataformas serão adicionados aqui.',
    liveLabel: 'AO VIVO & VÍDEO', archive: 'MATERIAL SELECIONADO / ARQUIVO', liveTitle: 'FEITO<br>PARA A<br><em>RODA.</em>',
    liveIntro: 'Uma onda volátil de energia. Nenhuma distância entre a banda e o público. Fragmentos do universo ao vivo do NoPath.',
    featuredVideo: 'VÍDEO EM DESTAQUE', blindDescription: 'Uma peça audiovisual com os quatro integrantes do NoPath. Direção de Guilherme Miraculo. Música gravada pelo NoPath.',
    posterArchive: 'ARQUIVO DE CARTAZES', liveFootage: 'REGISTROS AO VIVO', liveFootageTitle: 'NENHUM PALCO<br>É PEQUENO DEMAIS.',
    liveFootageText: 'O press kit apresenta três registros em vídeo das apresentações ao vivo.',
    contactLabel: 'FALE COM A BANDA', booking: 'BOOKING / IMPRENSA / COLABORAÇÕES', contactTitle: 'FAÇA<br>ALGUM<br><em>RUÍDO.</em>',
    footerText: 'INDEPENDENTE / ALTO / INTRANSIGENTE', backTop: 'VOLTAR AO TOPO ↑'
  }
};

let currentLanguage = 'en';
const languageButton = document.querySelector('.language-toggle');
const nav = document.querySelector('.main-nav');
const menuButton = document.querySelector('.menu-toggle');

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelector('.lang-en').classList.toggle('is-active', language === 'en');
  document.querySelector('.lang-pt').classList.toggle('is-active', language === 'pt');
  languageButton.setAttribute('aria-pressed', String(language === 'pt'));
  document.title = language === 'en' ? 'NoPath — Lisbon, Portugal' : 'NoPath — Lisboa, Portugal';
}

languageButton.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'pt' : 'en'));
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
