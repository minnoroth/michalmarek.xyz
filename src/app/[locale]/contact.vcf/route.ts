import { readFile } from "node:fs/promises";
import path from "node:path";
import { LANGUAGES, type Language } from "@/config/languages";
import { SITE_URL } from "@/config/site";
import { getDictionary } from "@/dictionaries";

// Built once per language; nothing in the contact depends on the request.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
	return LANGUAGES.map((locale) => ({ locale }));
}

const MAX_LINE_OCTETS = 75;

/** vCard 3.0 limits a line to 75 octets; the rest continues after a space. */
function foldAscii(line: string) {
	const chunks = [line.slice(0, MAX_LINE_OCTETS)];
	for (let i = MAX_LINE_OCTETS; i < line.length; i += MAX_LINE_OCTETS - 1) {
		chunks.push(` ${line.slice(i, i + MAX_LINE_OCTETS - 1)}`);
	}
	return chunks.join("\r\n");
}

export async function GET(
	_request: Request,
	{ params: { locale } }: { params: { locale: Language } },
) {
	const { card } = getDictionary(locale);
	const [firstName, lastName] = card.name.split(" ");
	const [city] = card.location.split(",");
	const photo = await readFile(
		path.join(process.cwd(), "public/images/avatar.jpg"),
		"base64",
	);

	const vcard = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		`N:${lastName};${firstName};;;`,
		`FN:${card.name}`,
		`TITLE:${card.profession}`,
		`TEL;TYPE=CELL:${card.phone.replaceAll(" ", "")}`,
		`EMAIL;TYPE=INTERNET:${card.email}`,
		`ADR;TYPE=HOME:;;;${city};;;`,
		`URL:${SITE_URL}`,
		`X-SOCIALPROFILE;TYPE=linkedin:${card.linkedin.url}`,
		foldAscii(`PHOTO;ENCODING=b;TYPE=JPEG:${photo}`),
		"END:VCARD",
		"",
	].join("\r\n");

	return new Response(vcard, {
		headers: {
			"Content-Type": "text/vcard; charset=utf-8",
			"Content-Disposition": 'inline; filename="michal-marek.vcf"',
		},
	});
}
