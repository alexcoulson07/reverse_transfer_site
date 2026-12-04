import { useSearchParams } from "react-router-dom";

import CourseResult from "../courses/CourseResult";
import HomeButton from "../../general/HomeButton";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const subject = searchParams.get("subj");
  const code = searchParams.get("code");
  const title = searchParams.get("title");

  if (!subject || !code || !title)
    return (
      <div className="flex flex-col items-center">
        <p>Loading...</p>
        <p>(or you entered a bad url)</p>
        <HomeButton />
      </div>
    );

  return (
    <div className="flex flex-col items-center">
      <CourseResult
        corseInfo={{ course_code: code, title: title }}
        subject={subject}
        maxCode={"9999"}
        minCode={"-1"}
        onlyCommunity={false}
        rerender={0}
      />
      <HomeButton />
    </div>
  );
}
