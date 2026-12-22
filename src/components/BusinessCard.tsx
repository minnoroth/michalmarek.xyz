"use client";

import { RotateCw, UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import type { Language } from "@/config/languages";
import type { CardSection } from "@/config/sections";
import type { Dictionary } from "@/dictionaries/types";
import { useCardTilt } from "@/hooks/useCardTilt";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";
import { CardInfo } from "./sections/CardInfo";
import { TechSkills } from "./sections/TechSkills";
import { ShareButton } from "./ShareButton";
import { ThemeSwitch } from "./ThemeSwitch";

const SECTION_PARAM = "section";
const BACK_SECTION: CardSection = "tech";

type CardFaceProps = {
	side: "front" | "back";
	isHidden: boolean;
	flipLabel: string;
	flipRef: RefObject<HTMLButtonElement>;
	onFlip: () => void;
	dictionary: Dictionary;
	locale: Language;
	/** Extra controls next to the flip button. */
	controls?: ReactNode;
	children: ReactNode;
};

function CardFace({
	side,
	isHidden,
	flipLabel,
	flipRef,
	onFlip,
	dictionary,
	locale,
	controls,
	children,
}: CardFaceProps) {
	// The types allow a boolean `inert`, but React 18 only renders it as a string.
	const hiddenAttributes: object = isHidden ? { inert: "" } : {};

	return (
		<div
			className={cn(
				"card-face paper-texture",
				side === "front" ? "card-front" : "card-back",
				"bg-card text-card-foreground",
				"rounded-lg border border-border/30",
			)}
			{...hiddenAttributes}
		>
			<div className="absolute top-3 right-3 z-10 flex gap-1">
				<LanguageSwitch
					currentLocale={locale}
					label={dictionary.actions.switchLanguage}
				/>
				<ThemeSwitch label={dictionary.actions.toggleTheme} />
			</div>

			<div className="flex h-full flex-col p-5 min-[360px]:p-6">
				{children}

				<div className="mt-auto flex flex-wrap items-center gap-2 pt-3 sm:absolute sm:inset-x-6 sm:bottom-6 sm:pt-0">
					{controls}
					<button
						ref={flipRef}
						type="button"
						onClick={onFlip}
						className="text-button flip-button -mr-3 ml-auto"
					>
						{flipLabel}
						<RotateCw
							className="flip-button-icon h-3.5 w-3.5"
							aria-hidden="true"
						/>
					</button>
				</div>
			</div>
		</div>
	);
}

export function BusinessCard({
	dictionary,
	locale,
}: {
	dictionary: Dictionary;
	locale: Language;
}) {
	const searchParams = useSearchParams();
	const isFlipped = searchParams.get(SECTION_PARAM) === BACK_SECTION;

	const tiltRef = useCardTilt();
	const frontFlipRef = useRef<HTMLButtonElement>(null);
	const backFlipRef = useRef<HTMLButtonElement>(null);
	const shouldMoveFocus = useRef(false);

	// The pressed button ends up on the inert face, so hand focus to its twin.
	useEffect(() => {
		if (!shouldMoveFocus.current) {
			return;
		}
		shouldMoveFocus.current = false;
		const flipRef = isFlipped ? backFlipRef : frontFlipRef;
		flipRef.current?.focus({ preventScroll: true });
	}, [isFlipped]);

	const flip = () => {
		const params = new URLSearchParams(searchParams.toString());
		if (isFlipped) {
			params.delete(SECTION_PARAM);
		} else {
			params.set(SECTION_PARAM, BACK_SECTION);
		}

		// Keeps the side shareable without a server round trip or a history entry.
		const query = params.toString();
		window.history.replaceState(
			null,
			"",
			`/${locale}${query ? `?${query}` : ""}`,
		);
	};

	const handleFlipButton = () => {
		shouldMoveFocus.current = true;
		flip();
	};

	const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement;
		if (!target.closest("button, a")) {
			flip();
		}
	};

	return (
		<div className="card-3d-wrapper">
			<div ref={tiltRef} className="card-tilt">
				<div
					className={cn("card-3d cursor-pointer", isFlipped && "flipped")}
					onClick={handleCardClick}
				>
					<CardFace
						side="front"
						isHidden={isFlipped}
						flipLabel={dictionary.actions.showSkills}
						flipRef={frontFlipRef}
						onFlip={handleFlipButton}
						dictionary={dictionary}
						locale={locale}
						controls={
							<>
								<a
									href={`/${locale}/contact.vcf`}
									className="save-button w-full sm:w-auto"
								>
									<UserPlus className="h-4 w-4" aria-hidden="true" />
									{dictionary.actions.saveContact}
								</a>
								<ShareButton dictionary={dictionary} locale={locale} />
							</>
						}
					>
						<CardInfo dictionary={dictionary} />
					</CardFace>

					<CardFace
						side="back"
						isHidden={!isFlipped}
						flipLabel={dictionary.actions.showContact}
						flipRef={backFlipRef}
						onFlip={handleFlipButton}
						dictionary={dictionary}
						locale={locale}
					>
						<TechSkills dictionary={dictionary} />
					</CardFace>
				</div>
			</div>
		</div>
	);
}
