import { useMemo, useState } from 'react';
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
  onStoryChange: (story: string) => void;
}

const levels = { T: '真 / True', F: '偽 / False', M: 'マスク / Masked', I: '不定 / Indeterminate' };

export default function ExampleMapPanel({ model, table, labels, story, onStoryChange }: Props) {
  const [examplesFirst, setExamplesFirst] = useState(false);
  const rules = useMemo(() => model ? buildExampleMap(model, table) : [], [model, table]);
  const label = (name: string) => labels.get(name) ?? name;

  return (
    <section className="example-map" aria-label="Example Map">
      <label className="example-map-story">
        ストーリー（下書き） / Story (draft)
        <textarea value={story} onChange={(event) => onStoryChange(event.target.value)} rows={2} />
      </label>
      <div className="example-map-modes" role="group" aria-label="読み方 / Reading order">
        <button type="button" aria-pressed={!examplesFirst} onClick={() => setExamplesFirst(false)}>
          ルールから読む / Rules first
        </button>
        <button type="button" aria-pressed={examplesFirst} onClick={() => setExamplesFirst(true)}>
          実例から読む / Examples first
        </button>
      </div>
      {rules.length === 0 && <p>表示できる結果がありません。 / No effects to display.</p>}
      <div className="example-map-columns">
        {rules.map(({ effect, expression, factors, examples }, index) => {
          const rule = <div className="example-map-rule">
            <strong>{label(effect)}</strong>
            <div>{getExpressionDisplayText(expression)}</div>
          </div>;
          return (
            <section className="example-map-column" key={effect}
              aria-label={`ルール ${index + 1} / Rule ${index + 1}`}>
              {!examplesFirst && rule}
              {examples.length === 0 && <p>表示できる実例がありません。 / No examples to display.</p>}
              {examples.map(({ conditionId, levels: values, outcome }) => (
                <article className="example-map-example" key={conditionId}>
                  <dl>
                    {factors.map((factor, factorIndex) => (
                      <div key={factor}>
                        <dt>{label(factor)}</dt><dd>{levels[values[factorIndex]]}</dd>
                      </div>
                    ))}
                    <div className="example-map-outcome">
                      <dt>{label(effect)}</dt>
                      <dd>{levels[outcome]}</dd>
                    </div>
                  </dl>
                </article>
              ))}
              {examplesFirst && (
                <details className="example-map-rule">
                  <summary>ルールを確認する / Reveal rule</summary>
                  {rule}
                </details>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
