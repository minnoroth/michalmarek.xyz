import { useCallback, useEffect, useRef, useState } from "react";

const CONFIRMATION_MS = 2000;

export type ConfirmationStatus = "idle" | "done" | "failed";

/** Holds the result of an action for a moment, then returns to idle. */
export function useConfirmation() {
	const [status, setStatus] = useState<ConfirmationStatus>("idle");
	const resetTimer = useRef<number>();

	useEffect(() => () => window.clearTimeout(resetTimer.current), []);

	const confirm = useCallback((result: "done" | "failed") => {
		setStatus(result);
		window.clearTimeout(resetTimer.current);
		resetTimer.current = window.setTimeout(
			() => setStatus("idle"),
			CONFIRMATION_MS,
		);
	}, []);

	return { status, confirm };
}
