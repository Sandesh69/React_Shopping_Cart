interface Props {
  dark: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<Props> = ({ dark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full border border-slate-400/70 bg-white/80 dark:bg-slate-900/70 dark:border-slate-600 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm"
    >
      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
        {dark ? "Dark" : "Light"} mode
      </span>
      {/* Switch */}
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
          dark ? "bg-sky-500" : "bg-slate-300"
        }`}
      >
        {/* Thumb */}
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            dark ? "translate-x-4" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
};
