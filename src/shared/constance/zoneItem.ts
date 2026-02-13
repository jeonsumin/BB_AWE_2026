export type TypeZone = {
	id: string;
	src: string;
	title: string;
	description: string;
};

export const getZones = (t: (key: string) => string): TypeZone[] => [
	{
		id: "0",
		src: "/assets/images/dashboard_id_0.png",
		title: "",
		description: "",
	},
	{
		id: "1",
		src: "/assets/images/dashboard_id_1.png",
		title: "공간 중문 제목",
		description: t("zone1_001"),
	},
	{
		id: "2",
		src: "/assets/images/dashboard_id_2.png",
		title: "공간 중문 제목",
		description: t("zone2_001"),
	},
	{
		id: "3",
		src: "/assets/images/dashboard_id_3.png",
		title: "공간 중문 제목",
		description: t("zone3_001"),
	},
	{
		id: "4",
		src: "/assets/images/dashboard_id_4.png",
		title: "공간 중문 제목",
		description: t("zone4_001"),
	},
	{
		id: "5",
		src: "/assets/images/dashboard_id_5.png",
		title: "공간 중문 제목",
		description: t("zone5_001"),
	},
	{
		id: "6",
		src: "/assets/images/dashboard_id_6.png",
		title: "공간 중문 제목",
		description: t("zone6_001"),
	},
	{
		id: "7",
		src: "/assets/images/dashboard_id_7.png",
		title: "공간 중문 제목",
		description: t("zone7_001"),
	},
];
