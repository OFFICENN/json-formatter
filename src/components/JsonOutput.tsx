import { useMemo } from "react";

interface JsonOutputProps {
  value: string;
  isValid: boolean | null;
}

function highlightJson(json: string): string {
  return json.replace(
    /("(?:\\.|[^"\\])*")\s*(:)?|(\b(?:true|false)\b)|(\bnull\b)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([{}[\],])/g,
    (match, str: string | undefined, colon: string | undefined, bool: string | undefined, nul: string | undefined, num: string | undefined, bracket: string | undefined) => {
      if (str) {
        if (colon) {
          return `<span class="json-key">${str}</span>${colon}`;
        }
        return `<span class="json-string">${str}</span>`;
      }
      if (bool) return `<span class="json-boolean">${bool}</span>`;
      if (nul) return `<span class="json-null">${nul}</span>`;
      if (num) return `<span class="json-number">${num}</span>`;
      if (bracket) return `<span class="json-bracket">${bracket}</span>`;
      return match;
    }
  );
}

export function JsonOutput({ value, isValid }: JsonOutputProps) {
  const highlighted = useMemo(() => {
    if (!value) return "";
    return highlightJson(value);
  }, [value]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          出力（整形結果）
        </label>
        {isValid === true && (
          <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            有効なJSON
          </span>
        )}
      </div>
      <div
        className="w-full h-64 sm:h-80 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50 overflow-auto"
      >
        {highlighted ? (
          <pre
            className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-all"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        ) : (
          <p className="text-sm text-gray-400 dark:text-gray-500">
            「整形」ボタンを押すと結果が表示されます
          </p>
        )}
      </div>
    </div>
  );
}
