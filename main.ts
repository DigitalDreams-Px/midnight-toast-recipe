// Midnight Toast Recipe Contest entry — a late-night cinnamon-sugar treat.
// Best eaten warm, over the sink, while the kitchen is still dark.
// Midnight Cinnamon-Sugar Crunch Toast — writes the recipe to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Midnight Cinnamon-Sugar Crunch Toast",
  "",
  "One thick slice of white bread. Butter it generously, edge to edge, with salted butter.",
  "Shower over a spoonful of brown sugar and a good pinch of cinnamon, then a whisper of flaky sea salt.",
  "Slide it under a hot grill for one minute, until the sugar bubbles and the edges turn golden and crisp.",
  "Let it stand for thirty seconds so the caramel sets into a crackly shell.",
  "Eat it warm, over the sink, while the kitchen is still dark.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
