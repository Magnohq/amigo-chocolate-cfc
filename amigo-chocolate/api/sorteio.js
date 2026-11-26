// api/sorteio.js
const SORTEIO = {
  "4wSXZzsHTSRsFFp0": {
    giver: "Derick Domingues",
    receiver: "Andre",
    chocolates: "Cacau show, Lindt Vermelho, Chocolate ao leite",
    restricoes: "Sou alérgico a nozes, castanha, amendoim, coco, chocolate branco e panetone de chocoleate"
  },
  "2fusuiBS8YDqlc6O": {
    giver: "Andre",
    receiver: "Henrique Magno",
    chocolates: "Lacta, Tortuguita",
    restricoes: "Nenhuma"
  },
  "UPAzpGdr_QuqYoIf": {
    giver: "Henrique Magno",
    receiver: "Cintia",
    chocolates: "Qualquer um que seja branco",
    restricoes: "Nenhuma"
  },
  "xzWVKvEhUqmAoJz4": {
    giver: "Cintia",
    receiver: "Gabriel",
    chocolates: "Guarda-chuva, Bolinha de chocolate ou tortuguita",
    restricoes: "Nenhuma"
  },
  "ZXs8mgiQnP1damVd": {
    giver: "Gabriel",
    receiver: "Elaine Moras",
    chocolates: "Milka, Ferrero Rocher, Kit Kat",
    restricoes: "Nenhuma"
  },
  "l4m7eWQBqAO4mZJy": {
    giver: "Elaine Moras",
    receiver: "Gustavo Matsushita",
    chocolates: "Lacta, Lindt, Milka, Kopenhagen, Dengo",
    restricoes: "Nenhuma"
  },
  "0pKys0fh7qmKID7o": {
    giver: "Gustavo Matsushita",
    receiver: "Derick Domingues",
    chocolates: "Laka Branco - Lingua de Gato - Alpino - Diamante Negro - Chocolate +60% cacau",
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