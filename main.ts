import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The last honest minute: one minute at 2:14 a.m. when the words were true,
// then morning took the courage and the message stayed unsent.
// Four stanzas, free verse, 14 lines, plain text.
const ENTRY = `There was one minute, once, when I was honest —
2:14 a.m., the screen the only light in the room,
your name at the top like a held door,
my thumb over the words I meant.

I wrote that I was wrong. I wrote that I was scared.
I wrote that the silence since has been a room
I walk through every day, touching the walls,
looking for the light switch I threw away.

Then morning came, as morning does,
and took the courage with the dark.
I deleted nothing. I sent nothing.
The minute passed. The message stayed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
