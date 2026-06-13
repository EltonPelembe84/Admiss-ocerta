import { Question, University, Discipline } from '../types';

export const QUESTIONS_BANK: Question[] = [
  // MATEMÁTICA - UEM
  {
    id: 'mat_uem_1',
    subject: 'Matemática',
    university: 'UEM',
    year: 2023,
    difficulty: 'Médio',
    questionText: 'Qual é o valor do limite lim(x → 3) (x² - 9) / (x - 3)?',
    options: ['3', '6', '1', 'Não existe'],
    correctAnswerIndex: 1,
    explanation: 'Ao substituir diretamente x = 3, obtemos a indeterminação 0/0. Para resolvê-la, fatorizamos o numerador como uma diferença de quadrados: x² - 9 = (x - 3)(x + 3). Substituindo na expressão: (x - 3)(x + 3) / (x - 3) = x + 3 (para x ≠ 3). Calculando o limite: lim(x → 3) (x + 3) = 3 + 3 = 6.',
    hint: 'Fatorize o numerador usando a diferença de quadrados: a² - b² = (a - b)(a + b) e simplifique a fração.'
  },
  {
    id: 'mat_uem_2',
    subject: 'Matemática',
    university: 'UEM',
    year: 2024,
    difficulty: 'Médio',
    questionText: 'Dado o número complexo z = 1 + i, qual é o seu módulo |z| e o seu argumento principal θ?',
    options: [
      '|z| = 1, θ = π/4',
      '|z| = √2, θ = π/4',
      '|z| = 2, θ = π/2',
      '|z| = √2, θ = π/3'
    ],
    correctAnswerIndex: 1,
    explanation: 'O módulo de um número complexo z = a + bi é |z| = √(a² + b²). Logo, |z| = √(1² + 1²) = √2. O argumento θ é dado por tg(θ) = b/a = 1/1 = 1. No primeiro quadrante, o ângulo cujo arco tangente é 1 é θ = π/4 (ou 45°).',
    hint: 'Use as fórmulas |z| = √(a² + b²) e tg(θ) = b/a para encontrar os valores.'
  },
  {
    id: 'mat_uem_3',
    subject: 'Matemática',
    university: 'UEM',
    year: 2022,
    difficulty: 'Difícil',
    questionText: 'Qual é a soma dos termos da progressão geométrica infinita (1/2, 1/4, 1/8, 1/16, ...)?',
    options: ['1/2', '1', '2', 'Infinita'],
    correctAnswerIndex: 1,
    explanation: 'Esta é uma PG infinita com primeiro termo a₁ = 1/2 e razão q = 1/2. Como |q| < 1, podemos usar a fórmula da soma infinita S = a₁ / (1 - q). Substituindo: S = (1/2) / (1 - 1/2) = (1/2) / (1/2) = 1.',
    hint: 'Aplique a fórmula da soma infinita de uma PG: S = a₁ / (1 - q).'
  },

  // MATEMÁTICA - UP
  {
    id: 'mat_up_1',
    subject: 'Matemática',
    university: 'UP',
    year: 2023,
    difficulty: 'Fácil',
    questionText: 'Se o logaritmo de um número x na base 2 é igual a 5 (log₂ x = 5), qual é o valor de x?',
    options: ['10', '25', '32', '64'],
    correctAnswerIndex: 2,
    explanation: 'Pela definição de logaritmo, se log_b y = a, então b^a = y. Aplicando à equação log₂ x = 5, temos que x = 2⁵ = 32.',
    hint: 'Lembre-se da definição fundamental do logaritmo: log_b(a) = c equivale a b^c = a.'
  },
  {
    id: 'mat_up_2',
    subject: 'Matemática',
    university: 'UP',
    year: 2024,
    difficulty: 'Médio',
    questionText: 'Qual é o conjunto solução da equação quadrática x² - 5x + 6 = 0?',
    options: [
      'S = {1, 5}',
      'S = {2, 3}',
      'S = {-2, -3}',
      'S = {0, 6}'
    ],
    correctAnswerIndex: 1,
    explanation: 'Podemos usar a fórmula de Bhaskara ou o método da soma e produto. A soma das raízes é -b/a = 5, e o produto é c/a = 6. Os dois números que somados dão 5 e multiplicados dão 6 são 2 e 3. Portanto, as soluções são x = 2 e x = 3.',
    hint: 'Encontre dois números que multiplicados resultem em 6 e somados resultem em 5.'
  },

  // FÍSICA - UP
  {
    id: 'fis_up_1',
    subject: 'Física',
    university: 'UP',
    year: 2023,
    difficulty: 'Fácil',
    questionText: 'Um carro parte do repouso com uma aceleração constante de 2 m/s². Qual é a sua velocidade após 5 segundos?',
    options: ['2 m/s', '5 m/s', '10 m/s', '25 m/s'],
    correctAnswerIndex: 2,
    explanation: 'Como o movimento é retilíneo uniformemente variado (MRUV) e ele parte do repouso, a velocidade inicial v₀ = 0. Usando a equação da velocidade v = v₀ + a · t, temos v = 0 + 2 · 5 = 10 m/s.',
    hint: 'Use a fórmula da velocidade para o movimento uniformemente acelerado: v = v₀ + at.'
  },
  {
    id: 'fis_up_2',
    subject: 'Física',
    university: 'UP',
    year: 2022,
    difficulty: 'Médio',
    questionText: 'De acordo com a Primeira Lei de Ohm, se duplicarmos a tensão elétrica (U) aplicada a um resistor de resistência constante (R), o que acontece com a intensidade da corrente (I)?',
    options: [
      'Mantém-se constante',
      'Duplica',
      'Reduz-se a metade',
      'Quadruplica'
    ],
    correctAnswerIndex: 1,
    explanation: 'A Primeira Lei de Ohm estabelece que U = R · I, ou I = U / R. Como a resistência R é constante, a intensidade da corrente I é diretamente proporcional à tensão elétrica U. Se duplicarmos a tensão U para 2U, a corrente será I\' = 2U / R = 2I, ou seja, também duplica.',
    hint: 'Se I = U/R e R não muda, a relação entre I e U é linear e direta.'
  },

  // FÍSICA - UEM
  {
    id: 'fis_uem_1',
    subject: 'Física',
    university: 'UEM',
    year: 2024,
    difficulty: 'Difícil',
    questionText: 'Um bloco de massa m = 2 kg é puxado verticalmente para cima com uma aceleração constante de 3 m/s². Considerando a aceleração da gravidade g = 10 m/s², qual é a intensidade da força de tração T exercida sobre o bloco?',
    options: ['6 N', '14 N', '20 N', '26 N'],
    correctAnswerIndex: 3,
    explanation: 'Pela Segunda Lei de Newton (F_resultante = m · a), acting verticalmente temos a força de tração T para cima e o peso P = m · g para baixo. Assim: T - P = m · a => T - m · g = m · a => T = m(g + a). Substituindo os valores: T = 2 kg · (10 m/s² + 3 m/s²) = 2 · 13 = 26 N.',
    hint: 'Desenhe as forças que atuam no bloco (tração para cima, peso para baixo) e aplique a segunda lei de Newton: F_res = T - P = m·a.'
  },

  // QUÍMICA - UNI_ROVUMA
  {
    id: 'qui_rov_1',
    subject: 'Química',
    university: 'UniRovuma',
    year: 2023,
    difficulty: 'Fácil',
    questionText: 'Qual é o nome correto da fórmula IUPAC do álcool comum de cadeia linear com dois átomos de carbono (CH₃-CH₂-OH)?',
    options: ['Metanol', 'Etanol', 'Propanol', 'Butanol'],
    correctAnswerIndex: 1,
    explanation: 'O composto tem dois átomos de carbono (prefixo "et-"), ligações simples entre carbonos ("-an-") e o grupo funcional hidroxila (-OH) de álcool (sufixo "-ol"). Portanto, o nome oficial IUPAC é Etanol.',
    hint: 'Lembre-se dos prefixos para número de carbonos: 1 = met, 2 = et, 3 = prop, 4 = but.'
  },
  {
    id: 'qui_rov_2',
    subject: 'Química',
    university: 'UniRovuma',
    year: 2024,
    difficulty: 'Médio',
    questionText: 'Dada a reação equilibrada de síntese da amônia: N₂ (g) + 3H₂ (g) ⇌ 2NH₃ (g). Se aumentarmos a pressão do sistema a temperatura constante, segundo o princípio de Le Chatelier, o equilíbrio desloca-se em que direção?',
    options: [
      'No sentido direto (formação de amônia)',
      'No sentido inverso (consumo de amônia)',
      'Não se desloca',
      'Desloca-se de forma intermitente'
    ],
    correctAnswerIndex: 0,
    explanation: 'Segundo o Princípio de Le Chatelier, o aumento da pressão força o equilíbrio a se deslocar para o lado com menor número de moles de gás. Do lado dos reagentes temos 1 + 3 = 4 moles de gás; do lado dos produtos temos apenas 2 moles. Logo, o equilíbrio desloca-se para a direita (sentido direto, produção de NH₃) para aliviar a pressão.',
    hint: 'O aumento de pressão desloca o equilíbrio para o lado com menor volume gasoso (menor coeficiente estequiométrico).'
  },
  {
    id: 'qui_uem_1',
    subject: 'Química',
    university: 'UEM',
    year: 2023,
    difficulty: 'Difícil',
    questionText: 'Qual é o valor do pH de uma solução aquosa de ácido clorídrico (HCl) com concentração 0,001 M (10⁻³ mol/L) que se dissocia completamente?',
    options: ['1', '2', '3', '7'],
    correctAnswerIndex: 2,
    explanation: 'O HCl é um ácido forte e dissocia-se completamente: HCl → H⁺ + Cl⁻. Portanto, a concentração [H⁺] é igual à concentração do ácido, que é 10⁻³ M. O pH é calculado por pH = -log[H⁺] = -log(10⁻³) = 3.',
    hint: 'Como o ácido é forte, dissocia-se 100%. Calcule o cologaritmo da concentração de íons H⁺: pH = -log[H⁺].'
  },

  // PORTUGUÊS - UEM
  {
    id: 'por_uem_1',
    subject: 'Português',
    university: 'UEM',
    year: 2022,
    difficulty: 'Fácil',
    questionText: 'Qual dos seguintes autores de Moçambique escreveu o aclamado romance "Terra Sonâmbula", considerado um dos melhores livros africanos do século XX?',
    options: ['José Craveirinha', 'Mia Couto', 'Paulina Chiziane', 'Noémia de Sousa'],
    correctAnswerIndex: 1,
    explanation: 'O livro de realismo mágico "Terra Sonâmbula" (1992), ambientado na guerra civil moçambicana, é obra de Mia Couto. Paulina Chiziane escreveu "Niketche", José Craveirinha foi um grande poeta e Noémia de Sousa escreveu poesia de protesto.',
    hint: 'Este autor moçambicano ganhou o Prémio Camões em 2013 e é conhecido pelo seu estilo poético que recria a língua portuguesa.'
  },
  {
    id: 'por_uem_2',
    subject: 'Português',
    university: 'UEM',
    year: 2023,
    difficulty: 'Médio',
    questionText: 'Na oração subordinada integrante do enunciado "Disseram-nos que os testes de admissão seriam rigorosos", que função sintática desempenha a oração iniciada pela conjunção "que"?',
    options: [
      'Sujeito',
      'Complemento Direto',
      'Complemento Indireto',
      'Complemento Agente da Passiva'
    ],
    correctAnswerIndex: 1,
    explanation: 'A oração "que os testes de admissão seriam rigorosos" funciona como o objeto direto do verbo transitivo direto/indireto "dizer" (Quem diz, diz alguma coisa a alguém. Disseram [isso] a nós [nos]). Trata-se de uma oração subordinada substantiva objetiva direta, desempenhando a função de Complemento Direto.',
    hint: 'Substitua a oração inteira por "isto": "Disseram-nos isto". Identifique o papel sintático que "isto" desempenha em relação a dicker (disseram).'
  },

  // INGLÊS - GERAL/UP/ROVUMA
  {
    id: 'ing_up_1',
    subject: 'Inglês',
    university: 'UP',
    year: 2023,
    difficulty: 'Fácil',
    questionText: 'Choose the correct preposition to complete the sentence: "Alice is very good _______ solving complex mathematical equations."',
    options: ['at', 'in', 'on', 'for'],
    correctAnswerIndex: 0,
    explanation: 'The adjective phrase "good" is followed by the preposition "at" when referring to a skill or talent (e.g., good at sports, good at English, good at solving problems).',
    hint: 'Use the standard adjective-preposition collocation for describing levels of ability.'
  },
  {
    id: 'ing_uem_1',
    subject: 'Inglês',
    university: 'UEM',
    year: 2024,
    difficulty: 'Médio',
    questionText: 'Complete the sentence with the correct verb form: "Before they arrived at Eduardo Mondlane University, the student _______ all the application procedures."',
    options: [
      'has completed',
      'had completed',
      'complements',
      'will complete'
    ],
    correctAnswerIndex: 1,
    explanation: 'We use the Past Perfect tense (had + past participle) to describe an action that happened and was completed before another past action (expressed in Past Simple: "arrived"). Thus, "had completed" is the correct choice.',
    hint: 'Look at the time sequencer: one event happened in the past ("arrived"), and the other event occurred even earlier in the past.'
  }
];

export function getQuestionsByFilter(subject: Discipline, university: University): Question[] {
  // If university is 'Geral', match general questions, or return UEM/UP/Rovuma matching tests
  let filtered = QUESTIONS_BANK.filter(q => q.subject === subject);
  
  if (university !== 'Geral') {
    const uniMatch = filtered.filter(q => q.university === university);
    if (uniMatch.length > 0) {
      return uniMatch;
    }
  }
  
  // Return any fitting questions if specific university lacks questions
  return filtered;
}
