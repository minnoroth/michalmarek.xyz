"use client";

import { Globe } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Language } from "@/config/languages";

type LanguageSwitchProps = {
	currentLocale: Language;
	label: string;
};

export function LanguageSwitch({ currentLocale, label }: LanguageSwitchProps) {
	const router = useRouter();
	const searchParams = useSearchParams();

	const switchLanguage = () => {
		const newLocale = currentLocale === "cs" ? "en" : "cs";
		const params = new URLSearchParams(searchParams.toString());
		const newPathname = `/${newLocale}?${params.toString()}`;
		router.push(newPathname);
	};

	return (
		<button
			type="button"
			onClick={switchLanguage}
			className="icon-button"
			aria-label={label}
		>
			<Globe className="h-4 w-4" aria-hidden="true" />
		</button>
	);
}
