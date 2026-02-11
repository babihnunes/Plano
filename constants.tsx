
import React from 'react';
import { PlanSection, TabType } from './types';

export const PLANS: Record<TabType, PlanSection> = {
  [TabType.KIDS]: {
    title: "Com Leona & Mariah",
    subtitle: "Sexta à noite → Segunda",
    objective: "Família leve + um momentinho para Babi & Silas todo dia.",
    days: [
      {
        id: 'kids-fri',
        title: "Sexta à noite (Chegada)",
        activities: [
          "Ritual de chegada (10 min): abraço demorado + “tava com saudade de você” + acolher Leona e Mariah com calma.",
          "Jantar simples + rodinha do dia: Babi, Silas e as meninas contam 1 coisa boa do dia.",
          "Depois que elas dormirem: 15–20 min sem celular para Babi e Silas conversarem e ficarem juntinhos."
        ]
      },
      {
        id: 'kids-sat',
        title: "Sábado (Dia Principal)",
        activities: [
          "Manhã: café simples + uma “missão em equipe” com Leona e Mariah (arrumar mesa, escolher música).",
          "Tarde: programa em família (praça, piquenique ou artes com as pequenas).",
          "Noite: lanche divertido + 10 min de gratidão (Babi e Silas trocam elogios).",
          "Casal: 20 min de carinho antes de dormir."
        ]
      },
      {
        id: 'kids-sun',
        title: "Domingo (Conexão + Paz)",
        activities: [
          "Momento Duplas (40 min): Babi com uma pequena + Silas com a outra; depois todos se reúnem.",
          "Atividade em grupo: jogo, filme ou cozinha simples com Leona e Mariah.",
          "Noite: preparar a segunda juntos + pergunta do sono: “melhor parte do fim de semana?”"
        ]
      }
    ]
  },
  [TabType.COUPLE]: {
    title: "Babi & Silas (Só os Dois)",
    subtitle: "Sábado à noite → Segunda cedinho",
    objective: "Romance + descanso + o nosso “nós” bem cuidado.",
    days: [
      {
        id: 'couple-sat',
        title: "Sábado à noite",
        activities: [
          "Ritual de chegada (15 min): banho, roupa confortável, abraço demorado Babi & Silas.",
          "Lanche/jantar especial para dois (pipoca, sanduíche caprichado ou vinho).",
          "Momento casal (30–60 min): filme + carinho ou conversa sem telas."
        ]
      },
      {
        id: 'couple-sun',
        title: "Domingo (Nosso Namoro)",
        activities: [
          "Manhã: café com calma + check-in leve: “o que te fez bem comigo esta semana?”",
          "Tarde: passeio a pé, praça ou apenas curtir a companhia um do outro.",
          "Noite: mesa arrumadinha + elogios sinceros + um carinho especial."
        ]
      },
      {
        id: 'couple-mon',
        title: "Segunda (Despedida)",
        activities: [
          "Ritual matinal: 3 min de abraço + beijo + “obrigada por esse fim de semana”.",
          "Mensagem durante o dia: “chegou bem? já estou com saudades”."
        ]
      }
    ]
  }
};

export const QUESTIONS = [
  "“Babi, o que eu fiz que te fez se sentir amada essa semana?”",
  "“Silas, o que você quer que a gente repita no próximo encontro?”",
  "“O que Leona e Mariah mais gostaram de fazer conosco?”",
  "“O que nós dois estamos precisando hoje: descanso ou diversão?”"
];
