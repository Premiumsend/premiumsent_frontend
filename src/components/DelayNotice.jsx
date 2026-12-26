import { useTranslation } from "../context/LanguageContext";
import { ClockIcon } from "../ui/Brand";
import useDelayNotice from "../utils/useDelayNotice";
import { delayTime } from "../utils/delayTime";
import "./DelayNotice.css";

/**
 * "Buyurtmalar N soatgacha kechikishi mumkin" — admin switchi yoqilganda.
 * @param {'inline'|'compact'} variant
 *   inline  — xarid sahifasi (Stars/Premium), hero ostida
 *   compact — to'lovni tasdiqlash oynasi (Confirm) ichida
 */
export default function DelayNotice({ variant = "inline", className = "" }) {
  const { t, language } = useTranslation();
  const hours = useDelayNotice();
  if (!hours) return null;

  const compact = variant === "compact";
  return (
    <div className={`pn-delay pn-delay--${variant} ${className}`.trim()} role="status">
      <span className="pn-delay__ic"><ClockIcon size={compact ? 16 : 20} /></span>
      <span className="pn-delay__text">
        {!compact && <b>{t("ui.delayTitle")}</b>}
        <span>{t(compact ? "ui.delayShort" : "ui.delayText").replace("{time}", delayTime(language, hours))}</span>
      </span>
    </div>
  );
}
