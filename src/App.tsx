import { useState, useCallback } from "react";
import { Header } from "./components/Header";
import { DarkModeToggle } from "./components/DarkModeToggle";
import { JsonInput } from "./components/JsonInput";
import { JsonOutput } from "./components/JsonOutput";
import { FormatOptions } from "./components/FormatOptions";
import { ActionButtons } from "./components/ActionButtons";
import { Toast } from "./components/Toast";
import { NameSettingModal } from "./components/NameSettingModal";
import { useJsonFormatter } from "./hooks/useJsonFormatter";
import { useUserName } from "./hooks/useUserName";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNameModal, setShowNameModal] = useState(false);

  const {
    input,
    output,
    error,
    isValid,
    indentType,
    sortKeys,
    setInput,
    setIndentType,
    setSortKeys,
    format,
    minify,
    clear,
    loadSample,
  } = useJsonFormatter();

  const { userName, updateUserName, isLocked } = useUserName();
  const { isDark, toggleDarkMode } = useDarkMode();

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(null);
    requestAnimationFrame(() => setToastMessage(message));
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      handleShowToast("コピーしました");
    } catch {
      handleShowToast("コピーに失敗しました");
    }
  }, [output, handleShowToast]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <DarkModeToggle isDark={isDark} onToggle={toggleDarkMode} />

      <div className="max-w-5xl mx-auto px-4 pb-12">
        <Header
          userName={userName}
          isLocked={isLocked}
          onOpenSettings={() => setShowNameModal(true)}
        />

        <div className="space-y-5">
          <FormatOptions
            indentType={indentType}
            sortKeys={sortKeys}
            onIndentChange={setIndentType}
            onSortKeysChange={setSortKeys}
          />

          <ActionButtons
            hasInput={!!input.trim()}
            hasOutput={!!output}
            onFormat={format}
            onMinify={minify}
            onCopy={handleCopy}
            onClear={clear}
            onLoadSample={loadSample}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <JsonInput value={input} onChange={setInput} error={error} />
            <JsonOutput value={output} isValid={isValid} />
          </div>
        </div>

        <footer className="mt-10 text-center text-xs text-gray-400 dark:text-gray-500">
          {!isLocked && (
            <button
              onClick={() => setShowNameModal(true)}
              className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              名前を設定する
            </button>
          )}
          <p className="mt-2">&copy; OFFICENN</p>
        </footer>
      </div>

      {showNameModal && !isLocked && (
        <NameSettingModal
          currentName={userName}
          onSave={updateUserName}
          onClose={() => setShowNameModal(false)}
        />
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
