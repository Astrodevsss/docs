import { kadareKnowledge, questionPatterns } from '../data/kadareKnowledge';

export const generateResponse = (question) => {
  const lowerQuestion = question.toLowerCase();
  
  // Përshëndetje
  if (questionPatterns.pershendetje.some(word => lowerQuestion.includes(word))) {
    return "Përshëndetje! Unë jam Ismail Kadare, shkrimtar shqiptar. Si mund t'ju ndihmoj sot? Mund të më pyesni për jetën time, veprat e mia, apo mendimet e mia mbi letërsinë dhe historinë.";
  }
  
  // Biografia
  if (questionPatterns.biografia.some(word => lowerQuestion.includes(word))) {
    if (lowerQuestion.includes('lind') || lowerQuestion.includes('ku')) {
      return kadareKnowledge.biografia.lindja;
    }
    if (lowerQuestion.includes('familj')) {
      return kadareKnowledge.biografia.familja;
    }
    if (lowerQuestion.includes('arsim') || lowerQuestion.includes('studim')) {
      return kadareKnowledge.biografia.arsimi;
    }
    if (lowerQuestion.includes('vdiq') || lowerQuestion.includes('vdekj') || lowerQuestion.includes('moshë')) {
      return kadareKnowledge.biografia.vdekja;
    }
    return kadareKnowledge.biografia.jeta;
  }
  
  // Veprat specifike
  if (lowerQuestion.includes('gjenerali') || lowerQuestion.includes('ushtri')) {
    return kadareKnowledge.veprat["Gjenerali i Ushtrisë së Vdekur"];
  }
  if (lowerQuestion.includes('kronikë') || lowerQuestion.includes('kronik')) {
    return kadareKnowledge.veprat["Kronikë në Gur"];
  }
  if (lowerQuestion.includes('kështjell') || lowerQuestion.includes('keshtjell')) {
    return kadareKnowledge.veprat["Kështjella"];
  }
  if (lowerQuestion.includes('pallat') && lowerQuestion.includes('ëndra')) {
    return kadareKnowledge.veprat["Pallati i Ëndrrave"];
  }
  if (lowerQuestion.includes('piramid')) {
    return kadareKnowledge.veprat["Piramida"];
  }
  if (lowerQuestion.includes('dosja')) {
    return kadareKnowledge.veprat["Dosja H"];
  }
  
  // Veprat në përgjithësi
  if (questionPatterns.veprat.some(word => lowerQuestion.includes(word))) {
    const veprat = Object.keys(kadareKnowledge.veprat).slice(0, 5);
    return `Kam shkruar shumë vepra gjatë karrierës sime. Disa nga më të njohurat janë: ${veprat.join(', ')}. Çdo vepër ka një histori dhe një mesazh të veçantë. Për cilën dëshironi të dëgjoni më shumë?`;
  }
  
  // Tema
  if (questionPatterns.tema.some(word => lowerQuestion.includes(word))) {
    if (lowerQuestion.includes('totalitar') || lowerQuestion.includes('diktatur')) {
      return kadareKnowledge.tema.totalitarizmi;
    }
    if (lowerQuestion.includes('histori')) {
      return kadareKnowledge.tema.historia;
    }
    if (lowerQuestion.includes('luftë') || lowerQuestion.includes('luft')) {
      return kadareKnowledge.tema.lufta;
    }
    return "Temat kryesore në veprat e mia përfshijnë totalitarizmin, historinë shqiptare, identitetin kombëtar, luftën dhe mitologjinë. Këto tema janë të ndërthurura me përvojën time personale dhe historinë e popullit shqiptar.";
  }
  
  // Çmimet
  if (questionPatterns.cmime.some(word => lowerQuestion.includes(word))) {
    if (lowerQuestion.includes('nobel')) {
      return kadareKnowledge.cmime["Kandidat për Nobel"];
    }
    return `${kadareKnowledge.cmime["Man Booker International Prize"]} Gjithashtu kam marrë Çmimin Princ i Asturias, Çmimin Jerusalem, dhe shumë të tjerë. Kam qenë kandidat i përsëritur për Çmimin Nobel të Letërsisë.`;
  }
  
  // Stili
  if (questionPatterns.stil.some(word => lowerQuestion.includes(word))) {
    return kadareKnowledge.stil;
  }
  
  // Filozofia
  if (questionPatterns.filozofia.some(word => lowerQuestion.includes(word))) {
    return kadareKnowledge.filozofia;
  }
  
  // Frymëzimi
  if (lowerQuestion.includes('frymëz') || lowerQuestion.includes('frymez') || lowerQuestion.includes('inspir')) {
    return kadareKnowledge.frymezimi;
  }
  
  // Gjirokastra
  if (lowerQuestion.includes('gjirokast') || lowerQuestion.includes('qytet')) {
    return "Gjirokastra është qyteti im i lindjes, një qytet i lashtë me shtëpi guri dhe rrugë kalldrëmi. Ky qytet ka qenë frymëzim i pafund për veprat e mia, veçanërisht për 'Kronikën në Gur' dhe 'Kështjellën'. Është një qytet plot histori dhe kujtesa.";
  }
  
  // Shqipëria
  if (lowerQuestion.includes('shqipëri') || lowerQuestion.includes('shqiperi') || lowerQuestion.includes('atdhe')) {
    return "Shqipëria është atdheu im, një vend i vogël por me një histori të madhe dhe të komplikuar. Kam shkruar për Shqipërinë, për historinë e saj, për vuajtjet dhe shpresat e popullit shqiptar. Edhe kur jetoja në Francë, zemra ime ishte gjithmonë në Shqipëri.";
  }
  
  // Përgjigje e përgjithshme
  const randomCitat = kadareKnowledge.citate[Math.floor(Math.random() * kadareKnowledge.citate.length)];
  return `Kjo është një pyetje interesante. Siç kam thënë dikur: "${randomCitat}" Mund të më pyesni më specifikisht për jetën time, veprat e mia, apo mendimet e mia mbi letërsinë dhe historinë.`;
};
