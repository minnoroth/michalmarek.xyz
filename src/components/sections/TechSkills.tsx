import { QrCode } from "@/components/QrCode";
import type { Dictionary } from "@/dictionaries/types";

type TechSkillsProps = {
	dictionary: Dictionary;
};

type Category = keyof Dictionary["sections"]["tech"]["categories"];

const TECHNOLOGIES: { category: Category; items: string[] }[] = [
	{ category: "frontend", items: ["React", "TypeScript", "MUI", "Vite"] },
	{ category: "data", items: ["GraphQL / Apollo", "REST API", "Playwright", "Vitest"] },
	{
		category: "tools",
		items: ["Docker", "Kubernetes", "Bitbucket Pipelines", "Claude Code"],
	},
	{
		category: "ownProducts",
		items: ["Tailwind CSS", "Effect", "Cloudflare Workers", "Astro"],
	},
];

export function TechSkills({ dictionary }: TechSkillsProps) {
	const { title, categories, qrLabel, qrCaption } = dictionary.sections.tech;

	return (
		<>
			<h2 className="text-lg font-semibold tracking-wide">{title}</h2>

			<div className="mt-3 flex flex-1 flex-col items-center justify-between gap-4 sm:flex-row sm:items-start sm:gap-6">
				<div className="grid w-full grid-cols-2 gap-x-4 gap-y-3 text-[13px] leading-5">
					{TECHNOLOGIES.map(({ category, items }) => (
						<div key={category}>
							<h3 className="font-semibold text-primary">
								{categories[category]}
							</h3>
							<ul className="text-muted-foreground">
								{items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<figure className="flex-shrink-0 text-center">
					<QrCode label={qrLabel} className="qr-code" />
					<figcaption className="mt-1.5 text-xs text-muted-foreground">
						{qrCaption}
					</figcaption>
				</figure>
			</div>
		</>
	);
}
