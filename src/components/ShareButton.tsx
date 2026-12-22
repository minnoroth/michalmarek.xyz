"use client";

import { Check, Share } from "lucide-react";
import type { Language } from "@/config/languages";
import { SITE_URL } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { useConfirmation } from "@/hooks/useConfirmation";
import { IconFlip } from "./IconFlip";

type ShareButtonProps = {
	dictionary: Dictionary;
	locale: Language;
};

/** Opens the system share sheet, or copies the link where there is none. */
export function ShareButton({ dictionary, locale }: ShareButtonProps) {
	const { status, confirm } = useConfirmation();
	const { actions, card } = dictionary;

	const handleShare = async () => {
		const url = `${SITE_URL}/${locale}`;
		try {
			if (navigator.share) {
				await navigator.share({ title: card.name, url });
				return;
			}
			await navigator.clipboard.writeText(url);
			confirm("done");
		} catch (error) {
			const wasDismissed =
				error instanceof DOMException && error.name === "AbortError";
			if (!wasDismissed) {
				confirm("failed");
			}
		}
	};

	return (
		<>
			<button type="button" onClick={handleShare} className="text-button -ml-3 sm:ml-0">
				<IconFlip
					flipped={status === "done"}
					front={<Share className="h-3.5 w-3.5" />}
					back={<Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />}
				/>
				{actions.share}
			</button>
			<span role="status" className="sr-only">
				{status === "done" && actions.linkCopied}
				{status === "failed" && actions.shareFailed}
			</span>
		</>
	);
}
