import { Tooltip } from "@medusajs/ui";
import { useTranslation } from "react-i18next";
import { PlaceholderCell } from "./placeholder-cell";

function formatDate(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-GB", options).format(date);
}

type DateCellProps = {
  date?: Date | string | null;
};

export const DateCell = ({ date }: DateCellProps) => {
  if (!date) {
    return <PlaceholderCell />;
  }

  const value = new Date(date);
  value.setMinutes(value.getMinutes() - value.getTimezoneOffset());

  const shortDate = formatDate(value, { day: "2-digit", month: "short", year: "numeric" });
  const fullTimestamp = formatDate(value, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex h-full w-full items-center overflow-hidden">
      <Tooltip
        className="z-10"
        content={<span className="text-pretty">{fullTimestamp}</span>}
      >
        <span className="truncate">{shortDate}</span>
      </Tooltip>
    </div>
  );
};

export const DateHeader = () => {
  const { t } = useTranslation();

  return (
    <div className="flex h-full w-full items-center">
      <span className="truncate">{t("fields.date")}</span>
    </div>
  );
};
