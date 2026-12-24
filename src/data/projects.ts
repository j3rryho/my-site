export const projects = [
  {
    slug: 'tripcare',
    name: 'TripCare 旅遊保險助手',
    meta: '多人團隊專題 · 2026/10–12 · 我負責理賠事件釐清 Agent',
    summary:
      '出事時用自己的話描述經過，Agent 一路追問到能依保單條款下結論，再列出理賠待辦。流程、結論與數字由程式決定，LLM 只負責聽懂和說清楚。',
    tags: ['LangGraph', 'RAG', 'FastAPI', 'pgvector', 'Azure OpenAI'],
  },
  {
    slug: 'coach-log',
    name: 'Coach Log 跑步訓練紀錄',
    meta: '個人專題 · 2026/10–11 · 獨立開發',
    summary:
      '把 Garmin 課表、實際跑步紀錄與 InBody 身體組成放在同一個網站。AI 解說的每一句都要附依據，建置程式逐筆核對來源數值。',
    tags: ['Python', 'Claude API', 'MCP', '資料管線'],
  },
];
