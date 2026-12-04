import { useState, useEffect } from "react";
import type { Course } from "./CourseSelect";
import TransferCourse from "./TransferCourse";

interface urlParams {
  subject: string;
  number: string;
  maxCode: string;
  minCode: string;
  onlyCommunity: boolean;
}

const url = ({
  subject,
  number,
  maxCode,
  minCode,
  onlyCommunity,
}: urlParams) => {
  let base = `http://localhost:4001/api/transferCourses?subject=${subject}&code=${number}`;
  if (minCode.length) {
    base += `&minCode=${minCode}`;
  }
  if (maxCode.length) {
    base += `&maxCode=${maxCode}`;
  }
  if (onlyCommunity) {
    base += `&schoolType=community_college`;
  }
  return base;
};

interface CourseResultProps {
  corseInfo: Course;
  subject: string;
  maxCode: string;
  minCode: string;
  onlyCommunity: boolean;
  rerender: number;
}

export interface CourseData {
  corseInfo: Course;
  subject: string;
}

export interface transferCourse {
  course_code: string;
  title: string;
  sgbi_code: string;
  subj_code: string;
  school: string;
}

export default function CourseResult({
  corseInfo,
  maxCode,
  minCode,
  onlyCommunity,
  subject,
  rerender,
}: CourseResultProps) {
  const [transferCourses, setTransferCourses] = useState<transferCourse[]>([]);

  useEffect(() => {
    const getTransferCourses = async () => {
      try {
        const response = await fetch(
          url({
            subject,
            number: corseInfo.course_code,
            maxCode,
            minCode,
            onlyCommunity,
          }),
        );
        if (!response.ok) {
          console.error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        setTransferCourses(data?.transfer_courses);
      } catch (err) {
        console.error(err instanceof Error ? err.message : String(err));
      }
    };
    getTransferCourses();
  }, [
    corseInfo.course_code,
    maxCode,
    minCode,
    onlyCommunity,
    rerender,
    subject,
  ]);

  return (
    <div className="flex h-125 flex-col overflow-hidden">
      <div className="text-xl text-center *:my-5">
        <p>Showing results for</p>
        <p className="font-bold font-exo-2">{`${subject} ${corseInfo.course_code} — ${corseInfo.title}`}</p>
      </div>
      {transferCourses.length ? (
        <div className="mx-30 overflow-y-auto overflow-x-hidden">
          {transferCourses.map((course, index) => (
            <TransferCourse
              key={`${course?.sgbi_code}-${index}`}
              data={course}
            />
          ))}
        </div>
      ) : (
        <p className="text-center">No results :(</p>
      )}
    </div>
  );
}
