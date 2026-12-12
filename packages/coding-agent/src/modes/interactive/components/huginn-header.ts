/**
 * The Huginn startup banner: braille raven with the HUGINN block wordmark beside it.
 * Art is the established Huginn mark (kept in sync with the Huginn presentation profile).
 */

// Braille conversion of a user-supplied reference, selected by Lucas.
// Source: Shutterstock image 2285354879; no original-artwork/licence claim.

const HEADER_LETTERS: Record<string, string[]> = {
	H: ["█ █", "█▀█", "█ █"],
	U: ["█ █", "█ █", "▀▀▀"],
	G: ["█▀▀", "█ ▄", "▀▀▀"],
	I: ["▀█▀", " █ ", "▄█▄"],
	N: ["█▀█", "█ █", "█ █"],
};

const RAVEN = [
	"                    ⣀⣤⣶⣤⣄⣀",
	"                  ⢀⣼⣿⣿⣿⣿⣿⠿⠛⠛⠂",
	"                ⢀⣴⣿⣿⣿⣿⣿⣿⠁",
	"              ⢀⣴⣿⣿⣿⣿⣿⣿⣿⣯",
	"            ⢀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⡏",
	"           ⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⣹⠃",
	"        ⢀⠴⣻⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠁⠁",
	"       ⣠⣴⠿⣛⣵⣾⣿⣿⣿⣿⣿⡿⠋",
	"     ⠴⢚⣩⣴⣿⣿⣿⠿⠿⣿⡿⣿⡏",
	"   ⢀⠤⢖⣫⣵⣿⠟⠉   ⠹⣇⠹⣄",
	"  ⢀⡴⢺⠟⠹⠿⠃      ⠈⠦⠈⠶⠄",
	"  ⠁⠔⠁",
];

const WORDMARK_COLUMN = 33;

function wordmarkRows(word: string): string[] {
	return [0, 1, 2].map((row) => [...word].map((letter) => HEADER_LETTERS[letter][row]).join(" "));
}

/** The raven with the HUGINN wordmark beside rows 5-7. */
export function huginnHeaderRows(): string[] {
	const wordmark = wordmarkRows("HUGINN");
	return RAVEN.map((row, i) => (i >= 5 && i <= 7 ? row.padEnd(WORDMARK_COLUMN) + wordmark[i - 5] : row));
}

/** Compact fallback for terminals that cannot render the banner: the block wordmark only. */
export function huginnWordmarkLine(): string {
	return wordmarkRows("HUGINN")[0];
}
