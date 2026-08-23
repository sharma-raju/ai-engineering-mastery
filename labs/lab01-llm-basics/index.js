/**
 * ====================================================================
 * LAB 01: LLM Fundamentals & Structured Output Generation
 * ====================================================================
 * Goal: Understand how AI models process system personas, generate
 * structured JSON data, and produce deterministic agent action plans.
 * 
 * Inspired by Andrew Ng's AI Engineering Fundamentals.
 */

console.log('----------------------------------------------------');
console.log('🤖 LAB 01: LLM Fundamentals & Agent Action Planning');
console.log('----------------------------------------------------\n');

// 1. Define System Persona & Rules
const systemPrompt = `
You are an Autonomous AI Task Planner.
Rules:
1. Analyze user goals carefully.
2. Deconstruct the goal into 3 executable sub-tasks.
3. Return output strictly in valid JSON.
`;

// 2. Sample User Goal
const userGoal = "Parse a 50-page enterprise tender document and output key compliance requirements.";

console.log(`📌 User Goal: "${userGoal}"\n`);
console.log('⏳ Running Agent Processing Loop...\n');

// 3. Simulated Agent Execution Output (Structured JSON Plan)
const simulatedLlmOutput = {
  goal: userGoal,
  confidenceScore: 0.98,
  agentStrategy: "Spec-Driven Extraction",
  steps: [
    {
      step: 1,
      name: "Document Parsing",
      action: "Extract text from PDF pages and split into 1,000-token chunks.",
      tool: "pdf_parser_tool"
    },
    {
      step: 2,
      name: "Compliance Extraction",
      action: "Run domain RAG search for mandatory technical criteria.",
      tool: "vector_search_rag"
    },
    {
      step: 3,
      name: "Human Verification Gate",
      action: "Flag 3 high-risk clauses for human specialist review.",
      tool: "human_in_loop_verifier"
    }
  ],
  humanInLoopRequired: true,
  summary: "Parsed tender spec into 3 structured action steps with human governance."
};

// 4. Display Results
console.log('✅ Structured JSON Output Received:\n');
console.log(JSON.stringify(simulatedLlmOutput, null, 2));

console.log('\n----------------------------------------------------');
console.log('🎉 LAB 01 LESSON SUMMARY:');
console.log('1. System Prompts set the persona, guardrails, and rules.');
console.log('2. Structured JSON enables LLMs to communicate with code.');
console.log('3. Human-in-the-Loop gates ensure zero-hallucination safety.');
console.log('----------------------------------------------------\n');
