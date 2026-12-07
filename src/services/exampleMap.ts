import type { DecisionTable, TruthValue } from '../types/decisionTable';
import type { Expression, LogicalModel } from '../types/logical';

type Level = Uppercase<TruthValue>;

interface Example {
  conditionId: number;
  levels: Level[];
  outcome: 'T' | 'F';
}

interface Rule {
  effect: string;
  expression: Expression;
  factors: string[];
  examples: Example[];
}

function collectCauses(model: LogicalModel, expression: Expression, visited: Set<string>, causes: Set<string>) {
  switch (expression.type) {
    case 'not':
      collectCauses(model, expression.operand, visited, causes);
      break;
    case 'and':
    case 'or':
      for (const operand of expression.operands) {
        collectCauses(model, operand, visited, causes);
      }
      break;
    case 'ref': {
      if (visited.has(expression.name)) return;
      visited.add(expression.name);
      const node = model.nodes.get(expression.name);
      if (!node) return;
      if (node.expression) {
        collectCauses(model, node.expression, visited, causes);
      } else {
        causes.add(node.name);
      }
      break;
    }
  }
}

export function buildExampleMap(model: LogicalModel, table: DecisionTable): Rule[] {
  const conditions = table.conditions.filter((condition) => !condition.excluded);
  return table.effectIds.flatMap((effect) => {
    const expression = model.nodes.get(effect)?.expression;
    if (!expression) return [];

    const causes = new Set<string>();
    collectCauses(model, expression, new Set([effect]), causes);
    const factors = table.causeIds.filter((cause) => causes.has(cause));
    const seen = new Set<string>();
    const examples: Example[] = [];
    for (const condition of conditions) {
      const outcome = condition.values.get(effect)?.toUpperCase();
      if (outcome !== 'T' && outcome !== 'F') continue;

      const levels = factors.map((cause) => condition.values.get(cause));
      if (!levels.every((level): level is TruthValue => level !== undefined)) continue;
      const normalized = levels.map((level) => level.toUpperCase() as Level);
      const key = JSON.stringify([normalized, outcome]);
      if (seen.has(key)) continue;
      seen.add(key);
      examples.push({ conditionId: condition.id, levels: normalized, outcome });
    }
    return [{ effect, expression, factors, examples }];
  });
}
