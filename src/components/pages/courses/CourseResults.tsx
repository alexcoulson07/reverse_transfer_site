import type { CourseData } from "./CourseResult";
import CourseResult from "./CourseResult";
import { memo } from "react";

interface CourseResultsProps {
  courseDatas: CourseData[];
  updateResults: number;
  minCode: string;
  maxCode: string;
  onlyCommunity: boolean;
}

function CourseResults({
  courseDatas,
  updateResults,
  maxCode,
  minCode,
  onlyCommunity,
}: CourseResultsProps) {
  return (
    <div>
      {courseDatas.map((data) => (
        <CourseResult
          key={data.subject}
          subject={data.subject}
          corseInfo={data.corseInfo}
          maxCode={maxCode}
          minCode={minCode}
          onlyCommunity={onlyCommunity}
          rerender={updateResults}
        />
      ))}
    </div>
  );
}

export default memo(
  CourseResults,
  (prev, next) => prev.updateResults === next.updateResults,
);
