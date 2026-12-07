import { useMemo } from 'react';
import { buildExampleMap } from '../services/exampleMap';
import type { DecisionTable } from '../types/decisionTable';
import type { LogicalModel } from '../types/logical';
import { getExpressionDisplayText } from '../utils/nodeDisplay';
import './ExampleMapPanel.css';

interface Props {
  model: LogicalModel | null;
  table: DecisionTable;
  labels: ReadonlyMap<string, string>;
  story: string;
}

const levels = { T: '真 / True', F: '偽 / False', M: 'マスク / Masked', I: '不定 / Indeterminate' };

export default function ExampleMapPanel({ model, table, labels, story }: Props) {
  const rules = useMemo(() => model ? buildExampleMap(model, table) : [], [model, table]);
  const label = (name: string) => labels.get(name) ?? name;

  return (
    <section className="example-map" aria-label="Example Map">
      <header className="example-map-story">
        <strong>{story || 'ストーリー未設定 / No story provided'}</strong>
      </header>
      {rules.length === 0 && <p>表示できるルールがありません。 / No rules to display.</p>}
      <div className="example-map-columns">
        {rules.map(({ node, expression, factors, examples }, index) => {
          const rule = <div className="example-map-rule">
            <strong>{label(node)}</strong>
            <div>{getExpressionDisplayText(expression)}</div>
          </div>;
          return (
            <section className="example-map-column" key={node}
              aria-label={`ルール ${index + 1} / Rule ${index + 1}`}>
              {rule}
              {examples.length === 0 && <p>既存のテスト条件に、一つの因子で結果が変わる実例の対がありません。 / Existing test conditions have no pair with a one-factor outcome change.</p>}
              {examples.map(({ conditionId, levels: values, outcome }) => (
                <article className="example-map-example" key={conditionId}>
                  <dl>
                    {factors.map((factor, factorIndex) => (
                      <div key={factor}>
                        <dt>{label(factor)}</dt><dd>{levels[values[factorIndex]]}</dd>
                      </div>
                    ))}
                    <div className="example-map-outcome">
                      <dt>{label(node)}</dt>
                      <dd>{levels[outcome]}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </section>
          );
        })}
      </div>
    </section>
  );
}
