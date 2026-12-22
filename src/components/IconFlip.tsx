import type { ReactNode } from "react";

type IconFlipProps = {
	front: ReactNode;
	back: ReactNode;
	/** `"dark"` lets CSS follow the theme class, so the icon is right before hydration. */
	flipped: boolean | "dark";
};

/** Turns one icon over to reveal another, echoing the flip of the card itself. */
export function IconFlip({ front, back, flipped }: IconFlipProps) {
	return (
		<span className="icon-flip" data-flipped={flipped} aria-hidden="true">
			<span className="icon-flip-face">{front}</span>
			<span className="icon-flip-face icon-flip-back">{back}</span>
		</span>
	);
}
