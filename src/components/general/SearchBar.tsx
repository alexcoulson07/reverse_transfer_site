import { useEffect, useState, useRef, type ChangeEvent } from "react";
import { Link } from "react-router-dom";

const url = "http://localhost:4002/api/search?page=1&resultsPerPage=5&search=";

interface searchResult {
  course_code: string;
  title: string;
  subj_code: string;
}

type searchResults = searchResult[];

interface SearchResponse {
  course_results?: searchResults;
}

export default function SearchBar() {
  const searchBarRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<searchResults | []>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setShowSearchResults(true);
  };

  // handle user clicking off of searchbar
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (!searchBarRef.current?.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  // when search changes update the search results
  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (search === "") {
        setSearchResults([]);
      } else {
        const response = await fetch(url + search);
        if (!response.ok) {
          console.error(`HTTP error ${response.status}`);
        }
        const data = (await response.json()) as SearchResponse;
        if (data?.course_results) {
          setSearchResults(data?.course_results);
        }
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <div
      ref={searchBarRef}
      className="absolut w-100 bg-white rounded-2xl h-10 flex items-center justify-center"
    >
      {/* search bar */}
      <div className="w-full justify-around flex">
        <span>🔍︎</span>
        <input
          className="w-80 focus:outline-none  "
          type="text"
          placeholder="Search for a course..."
          onFocus={() => setShowSearchResults(true)}
          onChange={handleSearchChange}
        ></input>
      </div>
      {/* search results */}
      <div
        className={`${showSearchResults && searchResults?.length ? "" : "hidden"} absolute top-10 w-full rounded-2xl border border-white/10 bg-white/70 p-1`}
      >
        {searchResults &&
          searchResults.map((result) => (
            <Link
              key={result.course_code + result.subj_code}
              className="block"
              to={{
                pathname: "/searchPage",
                search: `?${new URLSearchParams({
                  subj: result.subj_code,
                  code: result.course_code,
                  title: result.title,
                })}`,
              }}
            >
              <div className="b-1 flex h-8 items-center  rounded-md border border-neutral-500/50 bg-neutral-100/50  hover:bg-neutral-300/80 my-1">
                <p className="text-left">
                  {result.subj_code} {result.course_code}
                </p>

                <p className="ml-auto text-right">{result.title}</p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}
