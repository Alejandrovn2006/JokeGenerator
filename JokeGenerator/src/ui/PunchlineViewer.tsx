import { useState } from "react";

interface PunchlineProps {
  text: string;
}

function PunchlineViewer({ text }: PunchlineProps) {
  const [randomIndex] = useState(() => Math.floor(Math.random() * 5) + 1);

  return (
    <>
      <p>{text}</p>
      <img src={`./img/lol${randomIndex}.gif`} alt="Funny GIF" />
    </>
  );
}

export default PunchlineViewer;
