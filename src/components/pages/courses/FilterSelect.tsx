interface FilterSelectProps {
  minCode: string;
  setMinCode: React.Dispatch<React.SetStateAction<string>>;
  maxCode: string;
  setMaxCode: React.Dispatch<React.SetStateAction<string>>;
  onlyCommunity: boolean;
  setOnlyCommunity: React.Dispatch<React.SetStateAction<boolean>>;
}

const codeOptions = [
  "000",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
];

export default function FilterSelect({
  minCode,
  setMinCode,
  maxCode,
  setMaxCode,
  onlyCommunity,
  setOnlyCommunity,
}: FilterSelectProps) {
  return (
    <div className="w-40 left-3 h-100 overflow-hidden bg-neutral-100  absolute top-58 rounded-2xl drop-shadow-md text-center text-lg p-5">
      <div className="border-b-2 border-beaver-orange">
        <p className="font-bold text-2xl font-exo-2">Filters</p>
        <p className="font-light text-sm  pb-2  border-beaver-orange">
          (for results)
        </p>
      </div>

      <div className=" font-medium  *:border-black *:py-3 flex flex-col *:items-center  ">
        <label>
          <p>Minimum course code #</p>
          <select
            className={"border-2 rounded-md bg-white font-normal text-center"}
            id="max-code"
            value={minCode}
            onChange={(e) => setMinCode(e.target.value)}
          >
            <option value={""}>No Min Code</option>
            {codeOptions.map((option, idx) => (
              <option key={`${option}-${idx}`} value={option}>
                {" "}
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className=" border-y-2">
          <p>Maximum course code #</p>
          <select
            className={"border-2 rounded-md bg-white font-normal text-center"}
            id="max-code"
            value={maxCode}
            onChange={(e) => setMaxCode(e.target.value)}
          >
            <option value={""}>No Max Code</option>
            {codeOptions.map((option, idx) => (
              <option key={`${option}-${idx}`} value={option}>
                {" "}
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="flex">
          <span className="max-w-28 leading-tight text-left">
            Only Community College
          </span>
          <input
            type="checkbox"
            checked={onlyCommunity}
            onChange={(e) => setOnlyCommunity(e.target.checked)}
          />
        </label>
      </div>
    </div>
  );
}
