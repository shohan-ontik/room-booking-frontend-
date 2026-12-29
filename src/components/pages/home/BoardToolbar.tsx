import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { addDays } from "@/lib/time";
import { field, ghostButton, outlineButton } from "@/lib/ui";

const SIZES = [
  { label: "Any size", value: 0 },
  { label: "4+", value: 4 },
  { label: "8+", value: 8 },
  { label: "12+", value: 12 },
];

type BoardToolbarProps = {
  date: string;
  firstDate: string;
  firstDateLabel: string;
  onDateChange: (date: string) => void;
  minCapacity: number;
  onMinCapacityChange: (capacity: number) => void;
  freeNowOnly: boolean;
  onFreeNowOnlyChange: (value: boolean) => void;
  showFreeNow: boolean;
};

export function BoardToolbar({
  date,
  firstDate,
  firstDateLabel,
  onDateChange,
  minCapacity,
  onMinCapacityChange,
  freeNowOnly,
  onFreeNowOnlyChange,
  showFreeNow,
}: BoardToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous day"
          className={ghostButton}
          disabled={date === firstDate}
          onClick={() => onDateChange(addDays(date, -1))}
        >
          <ChevronLeftIcon />
        </button>
        <input
          type="date"
          aria-label="Date"
          className={`${field} w-auto`}
          value={date}
          min={firstDate}
          onChange={(event) => event.target.value && onDateChange(event.target.value)}
        />
        <button
          type="button"
          aria-label="Next day"
          className={ghostButton}
          onClick={() => onDateChange(addDays(date, 1))}
        >
          <ChevronRightIcon />
        </button>
        {date !== firstDate && (
          <button type="button" className={outlineButton} onClick={() => onDateChange(firstDate)}>
            {firstDateLabel}
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {showFreeNow && (
          <label className="flex cursor-pointer items-center gap-2 text-sm text-body">
            <input
              type="checkbox"
              className="h-4 w-4 accent-indigo-600"
              checked={freeNowOnly}
              onChange={(event) => onFreeNowOnlyChange(event.target.checked)}
            />
            Free now
          </label>
        )}
        <fieldset className="flex rounded-lg bg-muted p-1">
          <legend className="sr-only">Number of people</legend>
          {SIZES.map(({ label, value }) => (
            <label
              key={value}
              className="cursor-pointer rounded-md px-3 py-1 text-sm font-medium text-helper transition-colors hover:text-heading has-checked:bg-card has-checked:text-heading has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-indigo-500"
            >
              <input
                type="radio"
                name="capacity"
                className="sr-only"
                checked={minCapacity === value}
                onChange={() => onMinCapacityChange(value)}
              />
              {label}
              {value > 0 && <span className="sr-only"> people</span>}
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
