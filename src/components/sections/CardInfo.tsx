"use client";

import { Linkedin, Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Dictionary } from "@/dictionaries/types";

type CardInfoProps = {
	dictionary: Dictionary;
};

export function CardInfo({ dictionary }: CardInfoProps) {
	const phoneRef = useRef<HTMLAnchorElement>(null);
	const emailRef = useRef<HTMLAnchorElement>(null);
	const { card, actions } = dictionary;

	return (
		<>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
				<Avatar className="h-20 w-20 border-2 border-border/50 shadow-sm">
					<AvatarImage
						src="/images/avatar.jpg"
						alt=""
						className="object-cover"
					/>
					<AvatarFallback className="text-lg">MM</AvatarFallback>
				</Avatar>
				<div>
					<h1 className="text-2xl font-semibold tracking-wide sm:text-xl">
						{card.name}
					</h1>
					<p className="text-sm">{card.profession}</p>
					<p className="text-sm text-muted-foreground">{card.location}</p>
				</div>
			</div>

			<p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
				{card.about}
			</p>

			<ul className="mt-4 space-y-2 text-[13px] text-muted-foreground min-[360px]:text-sm">
				<li className="flex items-center gap-2">
					<Phone className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
					<a
						ref={phoneRef}
						href={`tel:${card.phone.replaceAll(" ", "")}`}
						className="contact-link"
					>
						{card.phone}
					</a>
					<CopyButton
						value={card.phone}
						label={actions.copyPhone}
						messages={actions}
						valueRef={phoneRef}
					/>
				</li>
				<li className="flex items-center gap-2">
					<Mail className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
					<a
						ref={emailRef}
						href={`mailto:${card.email}`}
						className="contact-link truncate"
					>
						{card.email}
					</a>
					<CopyButton
						value={card.email}
						label={actions.copyEmail}
						messages={actions}
						valueRef={emailRef}
					/>
				</li>
				<li>
					<a
						href={card.linkedin.url}
						target="_blank"
						rel="noopener noreferrer"
						className="contact-link flex w-fit items-center gap-2"
					>
						<Linkedin className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
						{card.linkedin.text}
					</a>
				</li>
			</ul>
		</>
	);
}
