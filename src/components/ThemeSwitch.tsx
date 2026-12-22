"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { IconFlip } from "./IconFlip";

type ThemeSwitchProps = {
	label: string;
};

export function ThemeSwitch({ label }: ThemeSwitchProps) {
	const { resolvedTheme, setTheme } = useTheme();

	return (
		<button
			type="button"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
			className="icon-button"
			aria-label={label}
		>
			<IconFlip
				flipped="dark"
				front={<Moon className="h-4 w-4" />}
				back={<Sun className="h-4 w-4" />}
			/>
		</button>
	);
}
