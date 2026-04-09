import { useState, useCallback } from "react";

export type IndentType = "2" | "4" | "tab";

interface JsonState {
  input: string;
  output: string;
  error: string | null;
  isValid: boolean | null;
}

function getIndent(type: IndentType): string | number {
  if (type === "tab") return "\t";
  return Number(type);
}

export function useJsonFormatter() {
  const [state, setState] = useState<JsonState>({
    input: "",
    output: "",
    error: null,
    isValid: null,
  });
  const [indentType, setIndentType] = useState<IndentType>("2");
  const [sortKeys, setSortKeys] = useState(false);

  const sortObject = useCallback(
    (obj: unknown): unknown => {
      if (Array.isArray(obj)) return obj.map(sortObject);
      if (obj !== null && typeof obj === "object") {
        return Object.keys(obj as Record<string, unknown>)
          .sort()
          .reduce<Record<string, unknown>>((sorted, key) => {
            sorted[key] = sortObject((obj as Record<string, unknown>)[key]);
            return sorted;
          }, {});
      }
      return obj;
    },
    []
  );

  const format = useCallback(() => {
    if (!state.input.trim()) {
      setState((s) => ({ ...s, output: "", error: null, isValid: null }));
      return;
    }
    try {
      let parsed = JSON.parse(state.input);
      if (sortKeys) parsed = sortObject(parsed);
      const formatted = JSON.stringify(parsed, null, getIndent(indentType));
      setState((s) => ({
        ...s,
        output: formatted,
        error: null,
        isValid: true,
      }));
    } catch (e) {
      const message = e instanceof Error ? e.message : "不明なエラー";
      setState((s) => ({ ...s, output: "", error: message, isValid: false }));
    }
  }, [state.input, indentType, sortKeys, sortObject]);

  const minify = useCallback(() => {
    if (!state.input.trim()) {
      setState((s) => ({ ...s, output: "", error: null, isValid: null }));
      return;
    }
    try {
      const parsed = JSON.parse(state.input);
      const minified = JSON.stringify(parsed);
      setState((s) => ({
        ...s,
        output: minified,
        error: null,
        isValid: true,
      }));
    } catch (e) {
      const message = e instanceof Error ? e.message : "不明なエラー";
      setState((s) => ({ ...s, output: "", error: message, isValid: false }));
    }
  }, [state.input]);

  const setInput = useCallback((input: string) => {
    setState((s) => ({ ...s, input, error: null, isValid: null }));
  }, []);

  const clear = useCallback(() => {
    setState({ input: "", output: "", error: null, isValid: null });
  }, []);

  const loadSample = useCallback(() => {
    const sample = JSON.stringify(
      {
        name: "田中太郎",
        age: 30,
        email: "tanaka@example.com",
        address: {
          city: "東京",
          zip: "100-0001",
        },
        hobbies: ["読書", "プログラミング", "料理"],
        active: true,
        score: null,
      },
      null,
      2
    );
    setState({ input: sample, output: "", error: null, isValid: null });
  }, []);

  return {
    input: state.input,
    output: state.output,
    error: state.error,
    isValid: state.isValid,
    indentType,
    sortKeys,
    setInput,
    setIndentType,
    setSortKeys,
    format,
    minify,
    clear,
    loadSample,
  };
}
