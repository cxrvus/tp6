// @ts-ignore
const input = process.argv[2]

const GLYPHS = ["ap", "ens", "ijm", "okt", "uw", "l"]
const ALL_WORDS = [ "a", "akesi", "ala", "alasa", "ale", "ali", "anpa", "ante", "anu", "apeja", "awen", "e", "en", "epiku", "esun", "ijo", "ike", "ilo", "insa", "isipin", "jaki", "jami", "jan", "jasima", "jelo", "jo", "kala", "kalama", "kama", "kamalawala", "kapesi", "kasi", "ken", "kepeken", "kijetesantakalu", "kiki", "kili", "kin", "kipisi", "kiwen", "ko", "kokosila", "kon", "konwe", "ku", "kule", "kulijo", "kulupu", "kute", "la", "lanpan", "lape", "laso", "lawa", "leko", "len", "lete", "li", "lili", "linja", "linluwi", "lipu", "loje", "lon", "luka", "lukin", "lupa", "ma", "majuna", "mama", "mani", "meli", "melome", "meso", "mi", "mije", "mijomi", "misa", "misikeke", "moku", "moli", "monsi", "monsuta", "mu", "mun", "musi", "mute", "n", "namako", "nanpa", "nasa", "nasin", "nena", "ni", "nimi", "nimisin", "nja", "noka", "o", "ojuta", "oke", "oko", "olin", "omekapo", "ona", "open", "owe", "pakala", "pake", "pali", "palisa", "pan", "pana", "penpo", "pi", "pika", "pilin", "pimeja", "pini", "pipi", "po", "poka", "poki", "pona", "powe", "pu", "puwa", "sama", "san", "seli", "selo", "seme", "sewi", "sijelo", "sike", "sin", "sina", "sinpin", "sitelen", "soko", "sona", "soto", "soweli", "su", "suli", "suno", "supa", "sutopatikuna", "suwi", "taki", "tan", "taso", "tawa", "te", "teje", "telo", "tenpo", "to", "toki", "tomo", "tonsi", "tu", "unpa", "unu", "usawi", "uta", "utala", "wa", "walo", "wan", "waso", "wasoweli", "wawa", "weka", "wekama", "wile", "wuwojiti", ]
const CONFLICT_WORDS = ["n", "oke", "soto", "to", "ku"]
const WORDS = ALL_WORDS.filter(word => !CONFLICT_WORDS.includes(word))

/** @type {Record<string, string>} */
const SYMBOLS = {
	"": "",
	"71": ".",
	"717": "!",
	"72": ":",
	"73": "\n",
	"74": "\\[",
	"747": "(",
	"75": ", ",
	"76": "\\]",
	"767": ")",
	"77": "zz",
}

/** @type {Record<string, string>} */
const dict = { }

for(let word of WORDS) {
	let indecies = [...word].map(c => GLYPHS.findIndex(str => str.includes(c)))

	if (indecies.includes(-1)) {
		console.error(`invalid character found in word: '${word}'`)
		continue
	}

	const key = indecies.map(x => x + 1).join("")

	if (dict[key]) {
		console.error(`conflict found for word '${word}' and '${dict[key]}'`)
		continue
	}

	dict[key] = word
}

/** @param {string} key */
const decodeWord = key => dict[key] ? ' ' + dict[key] : (SYMBOLS[key] || ` <<${key}>>`)

/** @param {string} text */
const decodeText = text => text.trim().split('0')
	.filter(key => key)
	.map(key => decodeWord(key))
	.join('').trim()

const result = decodeText(input)
console.log(result)
