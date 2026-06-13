import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiInstance: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY não configurada no painel de Segredos/Secrets.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// API: Explica uma questão específica
app.post("/api/gemini/explain", async (req, res) => {
  try {
    const { questionText, options, correctAnswerIndex, subject, university, userSelectedAnswerIndex } = req.body;
    
    if (!questionText || !options) {
       res.status(400).json({ error: "Faltam parâmetros obrigatórios" });
       return;
    }

    const ai = getGenAI();
    let userContext = "";
    if (userSelectedAnswerIndex !== undefined && userSelectedAnswerIndex !== null) {
      const isCorrect = userSelectedAnswerIndex === correctAnswerIndex;
      userContext = `O estudante respondeu a opção: "${options[userSelectedAnswerIndex]}" (${isCorrect ? "CORRETA" : "INCORRETA"}).`;
    }

    const prompt = `Você é o Professor Virtual AdmissãoFácil, tutor de suporte didático para os exames de admissão de Moçambique.
Analise e explique a seguinte pergunta de ${subject} do estilo ${university}:

Pergunta: "${questionText}"
Opções possíveis:
${options.map((opt: string, idx: number) => `${idx + 1}. ${opt}`).join("\n")}

Resposta correta: "${options[correctAnswerIndex]}"

${userContext}

Por favor, elabore uma explicação pedagógica detalhada em português de Moçambique. Divida em:
1. **Análise do Enunciado**: O que está sendo pedido?
2. **Resolução Passo a Passo**: Demonstre as fórmulas, regras de química, lógica gramatical ou argumentos literários aplicados.
3. **Dica de Estudo**: Um truque prático ou resumo rápido para reter este conceito para o exame real.

Escreva num tom motivador, jovem e acolhedor (tratando por "tu" ou "você", de forma encorajadora). Use formatação Markdown limpa.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    res.json({ explanation: response.text });
  } catch (error: any) {
    console.error("Erro em /api/gemini/explain:", error);
    res.status(500).json({ 
      error: "Erro ao gerar explicação virtual.", 
      details: error.message || error 
    });
  }
});

// API: Professor Virtual Chat
app.post("/api/gemini/tutor", async (req, res) => {
  try {
    const { messages, subjectContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
       res.status(400).json({ error: "Campo 'messages' ausente ou inválido" });
       return;
    }

    const ai = getGenAI();

    const systemInstruction = `Você é o "Professor Virtual AdmissãoFácil", um assistente de estudos por IA atencioso, caloroso e de alta capacidade intelectual. Você foi projetado para ajudar estudantes moçambicanos que se preparam para os exames de admissão universitária (unidades como a UEM - Universidade Eduardo Mondlane, UP - Universidade Pedagógica, UniRovuma, UniLúrio, entre outras).

Seus alunos estão no fim do ensino secundário em Moçambique e enfrentam exames rigorosos.
Você domina perfeitamente:
- Matemática (álgebra, geometria, trigonometria, limites, derivadas, números complexos, matrizes)
- Física (cinemática, dinâmica, eletricidade, magnetismo, termodinâmica, óptica)
- Química (estequiometria, orgânica, equilíbrio químico, cinética, soluções)
- Português (sintaxe, análise gramatical, interpretação de texto, literatura moçambicana - Craveirinha, Mia Couto, Noémia de Sousa, etc.)
- Inglês (gramática inglesa, interpretação, preposições, tempos verbais)

Diretrizes de resposta:
- Responda SEMPRE em português do padrão de Moçambique, de forma gentil e inspiradora. Saude o aluno ocasionalmente com expressões locais acolhedoras ("Olá estudante!", "Força nos estudos!").
- Explique as fórmulas passo a passo na vertical. Desenhe bem os passos matemáticos ou reações químicas.
- Se o aluno te fizer perguntas fora do escopo de exames ou estudos, redirecione-o com carinho para o foco da admissão universitária.
- Mantenha respostas estruturadas com títulos em Markdown, em negrito e listas organizadas.`;

    // Map messages payload to Gemini dynamic roles
    const contents = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ message: response.text });
  } catch (error: any) {
    console.error("Erro em /api/gemini/tutor:", error);
    res.status(500).json({ 
      error: "Erro no chat com o Professor Virtual.", 
      details: error.message || error 
    });
  }
});

// API: Gerador de exames inteligentes / simulados dinâmica
app.post("/api/gemini/generate-exam", async (req, res) => {
  try {
    const { subject, university, difficulty } = req.body;

    if (!subject || !university) {
       res.status(400).json({ error: "Faltam parâmetros de matéria e universidade." });
       return;
    }

    const ai = getGenAI();

    const prompt = `Gere 5 (cinco) perguntas inéditas e rigorosas de múltipla escolha para exames de admissão em Moçambique.
Matéria: ${subject}
Estilo e Padrão da Universidade: ${university}
Grau de Dificuldade Escolhido: ${difficulty || 'Médio'}

Cada pergunta deve conter exatamente:
- Enunciado claro em português (questionText)
- 4 opções de respostas plausíveis mas mutuamente exclusivas (options)
- O índice de 0 a 3 da resposta absolutamente correta (correctAnswerIndex)
- Uma explicação pedagógica detalhada em português, ensinando o método de resolução (explanation)
- Uma dica sutil que ajude sem revelar a resposta imediatamente (hint)
- A matéria ou disciplina ("${subject}")
- O nível de dificuldade correspondente ("${difficulty || 'Médio'}")

Retorne os resultados RIGOROSAMENTE sob o formato de um array JSON com objetos conforme o esquema estabelecido. Não insira blocos adicionais markdown além do formato de array JSON puro ou formatado.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              questionText: { 
                type: Type.STRING,
                description: "O enunciado completo em português, incluindo dados ou fórmulas se necessário."
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exatamente 4 opções de respostas curtas bem formuladas."
              },
              correctAnswerIndex: { 
                type: Type.INTEGER, 
                description: "Índice de 0 a 3 da opção correta no array de opções."
              },
              explanation: { 
                type: Type.STRING,
                description: "A explicação do porquê de aquela resposta ser a correta e o cálculo/pensamento passo a passo."
              },
              hint: { 
                type: Type.STRING,
                description: "Uma dica atenciosa para orientar o estudante."
              },
              difficulty: {
                type: Type.STRING,
                description: "Dificuldade: Fácil, Médio ou Difícil"
              }
            },
            required: ["questionText", "options", "correctAnswerIndex", "explanation", "hint", "difficulty"]
          }
        },
        temperature: 0.8,
      }
    });

    const questionsText = response.text || "[]";
    const questions = JSON.parse(questionsText);

    // Inject temporary IDs so client can identify them
    const questionsWithIds = questions.map((q: any, idx: number) => ({
      id: `ai_generated_${subject}_${Date.now()}_${idx}`,
      subject: subject,
      university: university,
      questionText: q.questionText,
      options: q.options,
      correctAnswerIndex: q.correctAnswerIndex,
      explanation: q.explanation,
      hint: q.hint,
      difficulty: q.difficulty || difficulty || 'Médio',
      year: 2026 // Current test year
    }));

    res.json({ questions: questionsWithIds });
  } catch (error: any) {
    console.error("Erro em /api/gemini/generate-exam:", error);
    res.status(500).json({ 
      error: "Ocorreu um erro ao gerar exames por inteligência artificial.", 
      details: error.message || error 
    });
  }
});

// Setup Vite Dev server or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AdmissãoFácil] Servidor a correr na porta ${PORT}`);
  });
}

startServer();
