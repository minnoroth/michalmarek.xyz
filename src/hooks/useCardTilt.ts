import { useEffect, useRef } from "react";

const MAX_TILT_DEG = 9;

/**
 * Turns the card to face the mouse anywhere on the page. The card sits in the
 * centre of the viewport, so the pointer's offset from that centre is the angle.
 * The easing lives in CSS (`.card-tilt`): each move retargets the running
 * transition instead of restarting it.
 */
export function useCardTilt() {
	const tiltRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const root = document.documentElement;

		const setTilt = (transform: string) => {
			if (tiltRef.current) {
				tiltRef.current.style.transform = transform;
			}
		};

		const handlePointerMove = (event: PointerEvent) => {
			if (event.pointerType !== "mouse" || reducedMotion.matches) {
				return;
			}
			const x = (event.clientX / window.innerWidth) * 2 - 1;
			const y = (event.clientY / window.innerHeight) * 2 - 1;
			setTilt(
				`rotateX(${-y * MAX_TILT_DEG}deg) rotateY(${x * MAX_TILT_DEG}deg)`,
			);
		};

		const handlePointerLeave = () => setTilt("");

		window.addEventListener("pointermove", handlePointerMove);
		root.addEventListener("pointerleave", handlePointerLeave);

		return () => {
			window.removeEventListener("pointermove", handlePointerMove);
			root.removeEventListener("pointerleave", handlePointerLeave);
		};
	}, []);

	return tiltRef;
}
