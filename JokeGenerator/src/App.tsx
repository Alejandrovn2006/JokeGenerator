import AppTitle from "./ui/AppTitle";
import "./App.css";
import ActionButton from "./ui/ActionButton";
import { useState } from "react";
import type Humor from "./api/HumorService";
import { fetchRandomHumor } from "./api/HumorService";
import JokePresenter from "./ui/JokePresenter";



function App() {
  const [humor, setHumor] = useState<Humor | null>(null);
  async function handleGenerateHumor() {
    setHumor(null);
    const humor = await fetchRandomHumor();
    setHumor(humor); }

  return (
    <div className="app">
      <AppTitle />
      <ActionButton action={() => handleGenerateHumor()}>GENERATE JOKE</ActionButton>
      {humor && <JokePresenter humor={humor} />}
    </div>
  );
}

export default App;
