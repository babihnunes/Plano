
import React from 'react';
import { PlanSection, TabType } from './types';

export const PLANS: Record<TabType, PlanSection> = {
  [TabType.KIDS]: {
    title: "Com as Crianças",
    subtitle: "Sexta à noite → Segunda",
    objective: "Família leve + um momentinho de casal todo dia (mesmo curtinho).",
    days: [
      {
        id: 'kids-fri',
        title: "Sexta à noite (Chegada)",
        activities: [
          "Ritual de chegada (10 min): abraço demorado + “tava com saudade de você” + acolher as meninas com calma.",
          "Jantar simples + rodinha do dia: cada uma fala 1 coisa boa do dia.",
          "Depois que elas dormirem: 15–20 min sem celular para conversar e ficar juntinho."
        ]
      },
      {
        id: 'kids-sat',
        title: "Sábado (Dia Principal)",
        activities: [
          "Manhã: café simples + uma “missão em equipe” (arrumar mesa, escolher música, organizar cantinho do filme).",
          "Tarde: escolher 1 programa grátis (praça/piquenique, caminhada com bingo da natureza, caça ao tesouro, artes com sucata).",
          "Noite: lanche divertido (sanduíche com carinha/panqueca/pizza de pão) + 10 min de gratidão (elogios).",
          "Casal: 20 min de carinho antes de dormir (pode ser massagem na mão)."
        ]
      },
      {
        id: 'kids-sun',
        title: "Domingo (Conexão + Paz)",
        activities: [
          "Dia das duplas (30–40 min): ele com a filha dele + você com a sua; depois juntam todo mundo.",
          "Atividade em grupo: jogo, filme, quebra-cabeça ou cozinha simples.",
          "Noite: preparar a segunda juntos (pra não virar estresse) + pergunta do sono: “melhor parte do fim de semana?”"
        ]
      }
    ]
  },
  [TabType.COUPLE]: {
    title: "Só o Casal",
    subtitle: "Sábado à noite → Segunda cedinho",
    objective: "Romance + descanso + um “nós” bem cuidado.",
    days: [
      {
        id: 'couple-sat',
        title: "Sábado à noite (Chegada)",
        activities: [
          "Ritual de chegada (15 min): banho, roupa confortável, abraço demorado, música baixinha.",
          "Lanche/jantar simples especial (pipoca, sanduíche caprichado, macarrão).",
          "Momento casal (30–60 min): filme + carinho, conversa sem celular, ou perguntas fofas."
        ]
      },
      {
        id: 'couple-sun',
        title: "Domingo (Dia do Namoro)",
        activities: [
          "Manhã: café com calma + check-in leve: “o que te fez bem comigo?” e “o que você precisa de mim na próxima?”",
          "Tarde: passeio a pé, praça, cozinhar juntos, organizar algo da casa com música.",
          "Noite: mesa arrumadinha + elogios sinceros + um carinho (mesmo simples)."
        ]
      },
      {
        id: 'couple-mon',
        title: "Segunda (Despedida)",
        activities: [
          "2–3 min: abraço + beijo + “obrigada por esse fim de semana”.",
          "Mensagem combinada quando chegar: “chegou bem?”"
        ]
      }
    ]
  }
};

export const QUESTIONS = [
  "“O que eu fiz que te fez se sentir amado essa semana?”",
  "“O que você quer que a gente repita no próximo encontro?”",
  "“Tem algo pequeno que eu posso melhorar por você?”",
  "“O que você tá precisando: descanso, carinho, conversa ou risada?”"
];
