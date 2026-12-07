import type { DecisionTable, TruthValue } from '../types/decisionTable';
import type { Expression, LogicalModel } from '../types/logical';

type Level = Uppercase<TruthValue>;

interface Example {
  conditionId: number;
  levels: Level[];
  outcome: 'T' | 'F';
}

interface Rule {
  node: string;
  expression: Expression;
  factors: string[];
  examples: Example[];
}

function collectFactors(expression: Expression, factors: Set<string>) {
  switch (expression.type) {
    case 'ref':
      factors.add(expression.name);
      break;
    case 'not':
      collectFactors(expression.operand, factors);
      break;
    case 'and':
    case 'or':
      for (const operand of expression.operands) collectFactors(operand, factors);
      break;
  }
}

export function buildExampleMap(model: LogicalModel, table: DecisionTable): Rule[] {
  const conditions = table.conditions.filter((condition) => !condition.excluded);
  return [...table.intermediateIds, ...table.effectIds].flatMap((node) => {
    const expression = model.nodes.get(node)?.expression;
    if (!expression) return [];

    const references = new Set<string>();
    collectFactors(expression, references);
    const factors = [...references];
    const seen = new Set<string>();
    const examples: Example[] = [];
    for (const condition of conditions) {
      const outcome = condition.values.get(node)?.toUpperCase();
      if (outcome !== 'T' && outcome !== 'F') continue;

      const levels = factors.map((factor) => condition.values.get(factor));
      if (!levels.every((level): level is TruthValue => level !== undefined)) continue;
      const normalized = levels.map((level) => level.toUpperCase() as Level);
      const key = JSON.stringify([normalized, outcome]);
      if (seen.has(key)) continue;
      seen.add(key);
      examples.push({ conditionId: condition.id, levels: normalized, outcome });
    }
    const contrastingExamples = examples.filter(({ levels, outcome }) => {
      const oppositeOutcome = outcome === 'T' ? 'F' : 'T';
      return levels.some((level, index) => {
        if (level !== 'T' && level !== 'F') return false;
        const compared = [...levels];
        compared[index] = level === 'T' ? 'F' : 'T';
        return seen.has(JSON.stringify([compared, oppositeOutcome]));
      });
    });
    return [{ node, expression, factors, examples: contrastingExamples }];
  });
}
