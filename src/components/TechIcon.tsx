import { Network } from 'lucide-react';

interface TechIconProps {
  name: string;
}

/**
 * Renders a crisp inline SVG brand mark, monogram badge, or conceptual icon
 * for each technology or core concept without external network dependencies.
 */
export function TechIcon({ name }: TechIconProps) {
  switch (name) {
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M8.5 16.5C6.5 17.2 9.5 18.4 13.5 18C15.5 17.8 16.5 17.2 16.5 17.2"
            stroke="#3A75B0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7.5 13.5C6 14.1 9.5 15.1 13.5 14.7C15 14.5 16 14.1 16 14.1"
            stroke="#3A75B0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12.3 4.5C13.3 6.2 10.6 7.5 11.4 9.7C11.8 10.7 13 11.2 12.6 12.3"
            stroke="#EA2D2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.7 5.8C15.5 7.2 13.4 8.3 14.1 10.1"
            stroke="#EA2D2E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M7 20C10.5 21 15 20.8 17.5 19.6"
            stroke="#3A75B0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M11.9 3.5C8.9 3.5 9.1 4.8 9.1 4.8V6.8H12.1V7.5H7.3C7.3 7.5 4.8 7.2 4.8 10.6C4.8 14 7 13.8 7 13.8H8.4V12C8.4 12 8.3 9.8 10.6 9.8H14.2C14.2 9.8 16.2 9.8 16.2 7.8V5.1C16.2 5.1 16.5 3.5 11.9 3.5Z"
            fill="#3776AB"
          />
          <circle cx="10.4" cy="5.4" r="0.7" fill="#FFFFFF" />
          <path
            d="M12.1 20.5C15.1 20.5 14.9 19.2 14.9 19.2V17.2H11.9V16.5H16.7C16.7 16.5 19.2 16.8 19.2 13.4C19.2 10 17 10.2 17 10.2H15.6V12C15.6 12 15.7 14.2 13.4 14.2H9.8C9.8 14.2 7.8 14.2 7.8 16.2V18.9C7.8 18.9 7.5 20.5 12.1 20.5Z"
            fill="#FFD43B"
          />
          <circle cx="13.6" cy="18.6" r="0.7" fill="#FFFFFF" />
        </svg>
      );

    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <polygon points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25" fill="#00599C" />
          <path
            d="M12.8 15.1C11.2 15.9 9.1 15.2 8.4 13.6C7.6 11.9 8.3 9.9 10 9.1C11.1 8.6 12.4 8.8 13.2 9.6"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M15.4 11V13.4M14.2 12.2H16.6M18.3 11V13.4M17.1 12.2H19.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'PyTorch':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M15.9 8.1A5.8 5.8 0 1 1 8.1 8.1L12 4.2V7.2"
            stroke="#EE4C2C"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.9" cy="6.6" r="1.2" fill="#EE4C2C" />
        </svg>
      );

    case 'TensorFlow':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 3.5L4.5 7.8V11.8L9.5 8.9V20.5L12 19V3.5Z" fill="#FF6F00" />
          <path d="M12 3.5L19.5 7.8V11.8L14.5 8.9V12.1L17.3 13.7V16.8L14.5 15.2V19L12 20.5V3.5Z" fill="#FFA000" />
        </svg>
      );

    case 'Scikit-learn':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="9.2" cy="14" r="4.6" fill="#F7931E" fillOpacity="0.9" />
          <circle cx="15.2" cy="10.5" r="3.8" fill="#3499CD" fillOpacity="0.88" />
        </svg>
      );

    case 'XGBoost':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 min-w-4 items-center justify-center rounded-[3px] bg-[#2B73B9] px-1 text-[8px] font-bold tracking-tight text-white"
        >
          XG
        </span>
      );

    case 'CatBoost':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 min-w-4 items-center justify-center rounded-[3px] bg-[#FFCC00] px-1 text-[8px] font-bold tracking-tight text-[#242824]"
        >
          CB
        </span>
      );

    case 'LightGBM':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 min-w-4 items-center justify-center rounded-[3px] bg-[#4C9A70] px-1 text-[8px] font-bold tracking-tight text-white"
        >
          LG
        </span>
      );

    case 'RAG':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 items-center justify-center rounded-[4px] bg-[#6E8B74] px-1.5 text-[8px] font-bold tracking-wide text-white"
        >
          RAG
        </span>
      );

    case 'LLM Integration':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 items-center justify-center rounded-[4px] bg-[#3E5847] px-1.5 text-[8px] font-bold tracking-wide text-white"
        >
          LLM
        </span>
      );

    case 'NumPy':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <polygon points="12,3 20,7.5 12,12 4,7.5" fill="#4DABCF" />
          <polygon points="4,8.5 11.5,12.8 11.5,21 4,16.7" fill="#2A6EA6" />
          <polygon points="20,8.5 12.5,12.8 12.5,21 20,16.7" fill="#4D77CF" />
        </svg>
      );

    case 'Pandas':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="6" y="4" width="2.4" height="6.5" rx="0.6" fill="#150458" />
          <rect x="6" y="13.5" width="2.4" height="6.5" rx="0.6" fill="#150458" />
          <rect x="6" y="11" width="2.4" height="2" rx="0.4" fill="#FFCA00" />
          <rect x="10.8" y="7" width="2.4" height="10" rx="0.6" fill="#150458" />
          <rect x="15.6" y="4" width="2.4" height="6.5" rx="0.6" fill="#150458" />
          <rect x="15.6" y="13.5" width="2.4" height="6.5" rx="0.6" fill="#150458" />
          <rect x="15.6" y="11" width="2.4" height="2" rx="0.4" fill="#E70488" />
        </svg>
      );

    case 'Matplotlib':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" fill="#FFFFFF" stroke="#8C99A6" strokeWidth="1.2" />
          <path d="M12 12L12 4.5A7.5 7.5 0 0 1 18.5 8.5Z" fill="#E07A5F" />
          <path d="M12 12L18.5 8.5A7.5 7.5 0 0 1 16 18.2Z" fill="#81B29A" />
          <path d="M12 12L7 17.5A7.5 7.5 0 0 1 8.5 5.5Z" fill="#457B9D" />
          <circle cx="12" cy="12" r="1.4" fill="#242824" />
        </svg>
      );

    case 'Seaborn':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" fill="#4C72B0" fillOpacity="0.16" stroke="#4C72B0" strokeWidth="1.3" />
          <path d="M5.5 14C7.5 10.5 10 10.5 12 12.5C14 14.5 16.5 13 18.5 9.5" stroke="#4C72B0" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 16.5C8.5 14 11 14.5 13.2 16C15.4 17.3 17.2 15.5 18.5 13.5" stroke="#55A868" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Plotly':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#3F4F75" />
          <circle cx="8.5" cy="9" r="1.3" fill="#FFFFFF" />
          <circle cx="12" cy="8.5" r="1.3" fill="#FFFFFF" />
          <circle cx="15.5" cy="10.5" r="1.3" fill="#FFFFFF" />
          <rect x="7.5" y="13" width="2" height="4" rx="0.5" fill="#70B5FF" />
          <rect x="11" y="11.5" width="2" height="5.5" rx="0.5" fill="#70B5FF" />
          <rect x="14.5" y="13.5" width="2" height="3.5" rx="0.5" fill="#70B5FF" />
        </svg>
      );

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
        </svg>
      );

    case 'Bootstrap':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#7952B3] text-[10px] font-bold text-white"
        >
          B
        </span>
      );

    case 'Material UI':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M3.5 6.5V15L6.2 16.5V10.5L10.5 13V10L3.5 6.5Z" fill="#007FFF" />
          <path d="M10.5 10V13L14.8 10.5V16.5L17.5 15V6.5L10.5 10Z" fill="#0059B2" />
          <path d="M14.8 16.5L19.5 19.2V13.8L17.5 15L14.8 16.5Z" fill="#007FFF" />
        </svg>
      );

    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="#6DB33F" />
          <path d="M9 14.5C9.5 11.5 12.2 9.2 15.8 9C15.5 12.5 13.2 15.2 9 14.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#05998B" />
          <path d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M9.5 4.5H14.5M10.5 4.5V9L6.2 17.2C5.7 18.1 6.3 19.2 7.4 19.2H16.6C17.7 19.2 18.3 18.1 17.8 17.2L13.5 9V4.5"
            stroke="#242824"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.8 14.5H16.2" stroke="#242824" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'REST APIs':
      return <Network className="h-4 w-4 shrink-0 text-[#5C745F]" aria-hidden="true" />;

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M5.5 15.5C7 10.5 10.5 6.8 15.8 6.8C17.2 6.8 18.5 7.4 19 8.4C17.5 8.5 16.4 9.2 15.9 10.3C17.3 11 18.3 12.2 18.5 14C16.2 13.6 14.2 14 12.6 15.4C11.4 16.5 10.2 17.2 8.2 17.2"
            stroke="#00758F"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.2" cy="8.7" r="0.8" fill="#F29111" />
        </svg>
      );

    case 'SQLite':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="5" y="4" width="14" height="16" rx="2.5" fill="#0F80CC" />
          <path d="M9 17.5C11.5 12 14.5 8 18 6" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M11 17.5C12.8 13.5 15 10.5 18 8.8" stroke="#90D5FF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    default:
      return <span className="h-2 w-2 rounded-full bg-[#849C87]" aria-hidden="true" />;
  }
}
