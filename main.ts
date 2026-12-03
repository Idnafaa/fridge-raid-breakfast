// Fridge Raid Breakfast entry (program/v1): writes the recipe text to
// $MAKEFUN_OUTPUT_DIR/entry.txt (/output/entry.txt in the grader's container).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry = `Speedy Savoury Egg-Oat Scramble Bowl (10 min, ~$2.10)

Ingredients (1 serving):
- 2 eggs
- 40g rolled oats (about 1/2 cup)
- 100g frozen mixed veg
- 1 tsp oil or butter
- 1 tbsp soy sauce or pinch of salt
- Optional: chilli flakes, 1 slice cheese

Steps:
1. Microwave frozen veg in a bowl with 2 tbsp water for 2 minutes; drain.
2. Heat oil in one pan on medium. Add oats and veg; stir-fry 2 minutes until oats toast lightly.
3. Beat eggs with soy sauce, pour over oats and veg. Stir gently for 2-3 minutes until just set and creamy.
4. Rest 1 minute, top with cheese or chilli if using, eat straight from the bowl.

Protein: ~24g per serving. Filling, savoury and ready before your first lecture.`;

// Gate guard: the sealed scorer only accepts 1-1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-1000 gate`);
}

mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'entry.txt'), entry, 'utf8');
