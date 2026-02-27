export type TypeZone = {
	id: string;
	title: string;
	src: string;
	titleImgSrc?: string;
};

export const ZONE: Record<string, TypeZone> = {
	"1": {
		id: "1",
		title: "亮点区",
		src: "/assets/images/dashboard_id_1",
	},
	"2": {
		id: "2",
		title: "智能体验区",
		src: "/assets/images/dashboard_id_2",
		titleImgSrc: "/assets/images/title_lg_thinQ.svg",
	},

	"Conducting Art of Care": {
		id: "3",
		title: "智慧关爱演绎区",
		src: "/assets/images/dashboard_id_3",
		titleImgSrc: "/assets/images/title_lg_ai.svg",
	},

	FitMax: {
		id: "4",
		title: "薄而有容。",
		src: "/assets/images/dashboard_id_4",
		titleImgSrc: "/assets/images/title_lg.svg",
	},

	"Orchestrating Culinary Harmony": {
		id: "5",
		title: "智慧烹饪协同区",
		src: "/assets/images/dashboard_id_5",
		titleImgSrc: "/assets/images/title_lg_ai.svg",
	},

	"Curating the Essence of Living": {
		id: "6",
		title: "生活美学甄选区",
		src: "/assets/images/dashboard_id_6",
		titleImgSrc: "/assets/images/title_lg_ai.svg",
	},

	"Accompanying Your Future": {
		id: "7",
		title: "未来生活共创区",
		src: "/assets/images/dashboard_id_7",
		titleImgSrc: "/assets/images/title_lg_ai.svg",
	},
};
