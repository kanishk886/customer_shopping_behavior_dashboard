import fs from 'fs';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SQLQuery {
  id: number;
  question: string;
  sql: string;
  complexity: 'Basic' | 'Intermediate' | 'Advanced';
}

// ─── Complexity classifier ─────────────────────────────────────────────────────

function classifyComplexity(sql: string): SQLQuery['complexity'] {
  const upper = sql.toUpperCase();
  if (upper.includes('WITH ') || upper.includes('ROW_NUMBER') || upper.includes('PARTITION BY')) {
    return 'Advanced';
  }
  if (
    upper.includes('CASE') ||
    upper.includes('HAVING') ||
    upper.includes('SUBQUERY') ||
    upper.includes('SELECT AVG') ||
    /SELECT\s+[^;]+\(\s*SELECT/.test(upper)
  ) {
    return 'Intermediate';
  }
  return 'Basic';
}

// ─── SQL File Parser ──────────────────────────────────────────────────────────

const SQL_FILE_PATH =
  'E:\\Projects\\Customer Shopping Behavior (Analytics Project #1)\\Customer_Shopping_Behavior_Dashboard\\postgre database.sql';

export function parseSQLQueries(): SQLQuery[] {
  const content = fs.readFileSync(SQL_FILE_PATH, 'utf-8');
  const lines = content.replace(/\r\n/g, '\n').split('\n');

  const queries: SQLQuery[] = [];
  let currentId = 0;
  let currentQuestion = '';
  let currentSQL: string[] = [];
  let inQuery = false;

  const flush = () => {
    const sql = currentSQL.join('\n').trim();
    if (inQuery && sql.length > 0) {
      queries.push({
        id: currentId,
        question: currentQuestion.trim(),
        sql,
        complexity: classifyComplexity(sql),
      });
    }
    currentSQL = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Detect question header: --Q1. ...
    const headerMatch = trimmed.match(/^--Q(\d+)\.\s*(.+)/);
    if (headerMatch) {
      flush(); // save previous block
      currentId = parseInt(headerMatch[1], 10);
      currentQuestion = headerMatch[2];
      inQuery = true;
      continue;
    }

    // Sub-comment inside a question block (e.g. --show count of each segment)
    if (inQuery && trimmed.startsWith('--')) {
      // Append sub-comment text to the question
      const subText = trimmed.replace(/^--\s*/, '');
      if (subText.length > 0) {
        currentQuestion += ' — ' + subText;
      }
      continue;
    }

    // SQL lines
    if (inQuery) {
      currentSQL.push(line);
    }
  }

  flush(); // flush last block

  return queries;
}
