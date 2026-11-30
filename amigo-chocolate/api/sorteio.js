// api/sorteio.js
const SORTEIO = {
  "MBoldkJbW1TQPwJU": {
    giver: "Elaine Moras",
    receiver: "Gustavo Matsushita",
    chocolates: "Lacta, Lindt, Milka, Kopenhagen, Dengo",
    restricoes: "Nenhuma"
  },
  "UYkd6Swa3-q8tPrl": {
    giver: "Gustavo Matsushita",
    receiver: "Carolina Napolitano",
    chocolates: "Alpino, lingua de gato ou meio amargo",
    restricoes: "Nenhuma"
  },
  "IO5H0-OJKlDMXx9S": {
    giver: "Carolina Napolitano",
    receiver: "Cintia",
    chocolates: "Qualquer um que seja branco",
    restricoes: "Nenhuma"
  },
  "VQp4x1WOylHtHsTd": {
    giver: "Cintia",
    receiver: "Andre",
    chocolates: "Cacau show, Lindt Vermelho, Chocolate ao leite",
    restricoes: "Sou alérgico a nozes, castanha, amendoim, coco, chocolate branco e panetone de chocoleate"
  },
  "Ai59B-F8siA_QyGW": {
    giver: "Andre",
    receiver: "Júlia",
    chocolates: "tablete de pistache chocolate ao leite da cacau show, mil folhas da cacau show",
    restricoes: "Não é restrição mas não gosto de chocolate branco"
  },
  "2BywRnf077m6Yrwk": {
    giver: "Júlia",
    receiver: "Derick Domingues",
    chocolates: "Laka Branco - Lingua de Gato - Alpino - Diamante Negro - Chocolate +60% cacau",
    restricoes: "Nenhuma"
  },
  "xXOQYwC7q5ULJZB0": {
    giver: "Derick Domingues",
    receiver: "Mônica Cassiano",
    chocolates: "Lindt, Cacau Show, Kopenhagen, Dengo",
    restricoes: "Nenhuma"
  },
  "1V2WVxT56Pywo9-B": {
    giver: "Mônica Cassiano",
    receiver: "Henrique Magno",
    chocolates: "Lacta, Tortuguita",
    restricoes: "Nenhuma"
  },
  "fTob5iubVtm-aOz1": {
    giver: "Henrique Magno",
    receiver: "Gabriel",
    chocolates: "Guarda-chuva, Bolinha de chocolate ou tortuguita",
    restricoes: "Nenhuma"
  },
  "sR8lXFRBl_Tdu0dS": {
    giver: "Gabriel",
    receiver: "Isabelle",
    chocolates: "Meio amargo em geral, mil folhas da cacau show, milka hazelnut, dengo",
    restricoes: "Qualquer chocolate daqueles que tem muita gordura hidrogenada ( bolinha, guarda chuva etc)"
  },
  "_Qo8MyfBG4K_TtZ6": {
    giver: "Isabelle",
    receiver: "Aline",
    chocolates: "Chocolate LOLO (Nestle) Chocolate Oreo (Nestle) Trufa de Chocolate (Cacau Show) Barra de Chocolate de Brigadeiro (Cacau show)",
    restricoes: "Nenhuma"
  },
  "7y95g7khl7MlxULd": {
    giver: "Aline",
    receiver: "Elaine Moras",
    chocolates: "Milka, Ferrero Rocher, Kit Kat",
    restricoes: "Nenhuma"
  }
};

export default function handler(req, res) {
  const { id } = req.query;

  if (!id || !SORTEIO[id]) {
    return res.status(404).json({ error: "Link inválido ou participante não encontrado." });
  }

  return res.status(200).json(SORTEIO[id]);
}
