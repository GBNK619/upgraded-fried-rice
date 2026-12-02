import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Fried Rice, Upgraded

Heat 1 tbsp oil in a wok on high until smoking. Scramble 2 eggs for 30 seconds, then set aside. Fry 3 sliced garlic cloves for 30 seconds until golden. Add 2 cups day-old cold jasmine rice, break up the clumps, and toss for 1 minute. Pour in 2 tbsp soy sauce and 1 tsp sesame oil, then toss on high heat for 3 minutes until the grains dance and smell smoky. Fold the eggs back in with 1 sliced spring onion and a pinch of chilli flakes. Finish with a spoonful of crispy chilli oil for crunch.

Variations: prawn, add 8 peeled prawns with the garlic and cook 2 minutes; vegetarian tofu, fry 100 g cubed firm tofu until crisp before the eggs.

Tips: rice must be a day old and cold so the grains stay separate; keep the wok smoking hot for real wok hei; never crowd the pan, cook in batches if needed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== recipe) {
  throw new Error("Read-back validation failed: entry.txt differs from the recipe text");
}
if (readBack.length < 1 || readBack.length > 1000) {
  throw new Error(`Read-back validation failed: entry.txt is ${readBack.length} characters, outside the 1-1000 gate`);
}
console.log(`Wrote ${recipe.length} characters to ${outPath}`);
console.log("Read-back validation passed: entry.txt is byte-identical to the recipe text");
