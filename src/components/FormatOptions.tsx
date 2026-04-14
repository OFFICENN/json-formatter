import type { IndentType } from "../hooks/useJsonFormatter";

interface FormatOptionsProps {
  indentType: IndentType;
  sortKeys: boolean;
  onIndentChange: (type: IndentType) => void;
  onSortKeysChange: (sort: boolean) => void;
}

const indentOptions: { value: IndentType; label: string }[] = [
  { value: "2", label: "2スペース" },
  { value: "4", label: "4スペース" },
  { value: "tab", label: "タブ" },
];

export function FormatOptions({
  indentType,
  sortKeys,
  onIndentChange,
  onSortKeysChange,
}: FormatOptionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          インデント:
        </span>
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
          {indentOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onIndentChange(opt.value)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                indentType === opt.value
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={sortKeys}
          onChange={(e) => onSortKeysChange(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          キーをソート
        </span>
      </label>
    </div>
  );
}
