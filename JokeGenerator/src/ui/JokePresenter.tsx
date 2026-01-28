import "../api/HumorService";
import type Joke from "../api/HumorService";
import { useState } from "react";
import ActionButton from "./ActionButton";
import PunchlineViewer from "./PunchlineViewer";
interface JokeDisplayProps {
  humor: Joke;
}

function JokePresenter({ humor }: JokeDisplayProps) {
  const [showPunch, setShowPunch] = useState<boolean | null>(null);

  function revealPunch() {
    setShowPunch(true);
  }

  return (
    <>
      <p>{humor.setup}</p>
      <ActionButton label="SHOW PUNCHLINE" action={() => revealPunch()} />
      {showPunch && <PunchlineViewer text={humor.punchline} />}
    </>
  );
}

export default JokePresenter;
