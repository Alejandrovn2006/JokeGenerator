export default interface Humor {
  type: string;
  setup: string;
  punchline: string;
  id: number;
}

export async function fetchRandomHumor(): Promise<Humor> {
  const response = await fetch(
    "https://official-joke-api.appspot.com/random_joke"
  );
  const humor: Humor = await response.json();
  console.log(humor);
  return humor;
}
