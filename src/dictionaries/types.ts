type Dictionary = {
	meta: {
		title: string;
		description: string;
	};
	card: {
		name: string;
		profession: string;
		location: string;
		phone: string;
		email: string;
		about: string;
		linkedin: {
			url: string;
			text: string;
		};
	};
	actions: {
		showSkills: string;
		showContact: string;
		switchLanguage: string;
		toggleTheme: string;
		copyPhone: string;
		copyEmail: string;
		copied: string;
		copyFailed: string;
		saveContact: string;
		share: string;
		linkCopied: string;
		shareFailed: string;
	};
	sections: {
		tech: {
			title: string;
			categories: {
				frontend: string;
				data: string;
				tools: string;
				ownProducts: string;
			};
			qrLabel: string;
			qrCaption: string;
		};
		soft: {
			title: string;
			personalTraits: string;
			teamwork: {
				name: string;
				description: string;
			};
			communication: {
				name: string;
				description: string;
			};
			quickLearner: {
				name: string;
				description: string;
			};
			attentionToDetail: {
				name: string;
				description: string;
			};
			foreignLanguages: {
				name: string;
				description: string;
				languages: {
					czech: {
						name: string;
						level: string;
						description: string;
					};
					english: {
						name: string;
						level: string;
						description: string;
					};
					german: {
						name: string;
						level: string;
						description: string;
					};
				};
			};
		};
	};
};

export type { Dictionary };
