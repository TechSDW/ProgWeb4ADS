interface DetailButtonProps {
  onClick: () => void;
  label?: string;
}

export function DetailButton({ onClick, label = 'Ver detalhes' }: DetailButtonProps) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg bg-purple-600/40 p-2 text-purple-100 transition-all duration-200 hover:bg-purple-600/60 hover:text-white"
      aria-label={label}
      title={label}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </button>
  );
}
