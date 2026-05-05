import type { Lang } from "../types/portfolio";

type LanguageSwitchProps = {
  label: string;
  value: Lang;
  onChange: (lang: Lang) => void;
};

function LanguageSwitch({ label, value, onChange }: LanguageSwitchProps) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <button type="button" className={value === "pt" ? "active" : ""} onClick={() => onChange("pt")}>
        PT
      </button>
      <button type="button" className={value === "en" ? "active" : ""} onClick={() => onChange("en")}>
        EN
      </button>
    </div>
  );
}

export default LanguageSwitch;
