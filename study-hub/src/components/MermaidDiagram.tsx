import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
  dark: boolean;
}

export function MermaidDiagram({ chart, dark }: MermaidDiagramProps) {
  const reactId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    mermaid.initialize({
      startOnLoad: false,
      theme: dark ? 'dark' : 'neutral',
      securityLevel: 'loose',
      fontFamily: 'Be Vietnam Pro, sans-serif',
    });

    mermaid
      .render(`mermaid_${reactId}_${dark ? 'd' : 'l'}`, chart)
      .then((res) => {
        if (active) {
          setSvg(res.svg);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Không thể render sơ đồ');
        }
      });

    return () => {
      active = false;
    };
  }, [chart, dark, reactId]);

  if (error) {
    return (
      <pre className="text-xs bg-neutral-900 text-amber-300 p-4 rounded-xl overflow-x-auto">
        {chart}
      </pre>
    );
  }

  return (
    <div
      className="my-5 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-x-auto flex justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
