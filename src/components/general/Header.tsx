import { useState } from "react";
import Sidebar from "./Sidebar";
import SearchBar from "./SearchBar";

export default function Header() {
  const [showSideBar, setShowSideBar] = useState(false);

  const toggleSidebar = () => {
    setShowSideBar((show) => !show);
  };

  return (
    <header
      className="Header relative h-32 bg-neutral-100 justify-center flex flex-col z-10 
  "
    >
      <img
        src={"/svgs/menu.svg"}
        alt="Menu"
        width={50}
        height={50}
        className="ml-5 my-11"
        onClick={toggleSidebar}
      />
      <div>{showSideBar && <Sidebar />}</div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <SearchBar />
      </div>
    </header>
  );
}
