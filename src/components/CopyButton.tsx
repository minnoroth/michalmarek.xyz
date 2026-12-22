"use client";

import { Check, Copy } from "lucide-react";
import type { RefObject } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { useConfirmation } from "@/hooks/useConfirmation";
import { IconFlip } from "./IconFlip";

type CopyButtonProps = {
	value: string;
	label: string;
	messages: Pick<Dictionary["actions"], "copied" | "copyFailed">;
	/** Selected when the clipboard is unavailable, so the value can be copied by hand. */
	valueRef: RefObject<HTMLElement>;
};

export function CopyButton({
	value,
	label,
	messages,
	valueRef,
}: CopyButtonProps) {
	const { status, confirm } = useConfirmation();

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(value);
			confirm("done");
		} catch {
			if (valueRef.current) {
				window.getSelection()?.selectAllChildren(valueRef.current);
			}
			confirm("failed");
		}
	};

	return (
		<>
			<button
				type="button"
				onClick={handleCopy}
				className="icon-button copy-button"
				aria-label={label}
			>
				<IconFlip
					flipped={status === "done"}
					front={<Copy className="h-3.5 w-3.5" />}
					back={<Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />}
				/>
			</button>
			<span role="status" className="sr-only">
				{status === "done" && messages.copied}
				{status === "failed" && messages.copyFailed}
			</span>
		</>
	);
}
