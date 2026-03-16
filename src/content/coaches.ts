export type CoachId = 'flow' | 'savage' | 'anime' | 'custom';

export const coaches: Record<
  CoachId,
  { name: string; vibe: string; examples: string[] }
> = {
  flow: {
    name: 'Flow Coach',
    vibe: 'Calmo, constante e leve',
    examples: [
      'Constância muda tudo.',
      'Um passo de cada vez.',
    ],
  },
  savage: {
    name: 'Savage Coach',
    vibe: 'Direto, intenso e provocador',
    examples: [
      'Sem desculpa hoje.',
      'Disciplina > vontade.',
    ],
  },
  anime: {
    name: 'Anime Coach',
    vibe: 'Modo treinamento ativado',
    examples: [
      'O Naruto não desistiria.',
      'Mais um dia de evolução.',
    ],
  },
  custom: {
    name: 'Coach Personalizado',
    vibe: 'Sua foto, suas frases, sua motivação',
    examples: [
      'Crie um coach com sua própria foto e 5 frases personalizadas.',
    ],
  },
};