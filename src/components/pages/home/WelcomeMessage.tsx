import { useEffect, useState } from "react";

const WelcomeMessages = [
  "Loading...",
  "Hi",
  "Hello",
  "Welcome",
  "Bonjour",
  "Hola",
  "Aloha",
  "Whats' up",
];

const url = `http://localhost:5000/random?min=1&max=${WelcomeMessages.length - 1}`;

export default function WelcomeMessage() {
  const [randomMessageIndex, setRandomMessageIndex] = useState(0);
  useEffect(() => {
    const getTransferCourses = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          console.error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        setRandomMessageIndex(data?.result || 0);
      } catch (err) {
        console.error(err instanceof Error ? err.message : String(err));
      }
    };
    getTransferCourses();
  }, []);

  return (
    <div className="w-100 bg-beaver-orange h-15 text-center font-exo-2 text-white text-4xl pl-3 flex items-center justify-center rounded-2xl drop-shadow-md">
      <p>{WelcomeMessages[randomMessageIndex]} Beavers!</p>{" "}
    </div>
  );
}
