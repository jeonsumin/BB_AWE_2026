export type StampMethod = {
	labelKey: string;
	descriptionKey: string;
	sessionData?: Array<{ titleKey: string; timeKey: string }>;
};

export type ZoneConfigType = {
	id: string;
	titleKey: string;
	descriptionKey: string;
	headerImage: string;
	hasStampSection?: boolean;
	stampImage?: string;
	stampMethods?: StampMethod[];
	qrKey?: string;
};

export const ZONE_CONFIGS: Record<string, ZoneConfigType> = {
	// Attraction
	"1": {
		id: "1",
		titleKey: "zone1_001",
		descriptionKey: "zone1_002",
		headerImage: "/assets/images/step1.png",
		hasStampSection: false,
	},

	// LG ThinQ AI
	"2": {
		id: "2",
		titleKey: "zone2_001",
		descriptionKey: "zone2_002",
		headerImage: "/assets/images/LG_ThinQ_AI.png",
		hasStampSection: false,
	},

	// Conducting Art of Care
	"3": {
		id: "3",
		titleKey: "zone3_001",
		descriptionKey: "zone3_002",
		headerImage: "/assets/images/step3.png",
		hasStampSection: true,
		stampImage: "/assets/images/stamp_zone.png",
		stampMethods: [
			{
				labelKey: "",
				descriptionKey: "zone3_003",
			},
		],
		qrKey: "conducting",
	},

	// LG Fit&Max
	"4": {
		id: "4",
		titleKey: "zone4_001",
		descriptionKey: "zone4_002",
		headerImage: "/assets/images/lg_fit_max.png",
		hasStampSection: true,
		stampImage: "/assets/images/stamp_zone.png",
		stampMethods: [
			{
				labelKey: "",
				descriptionKey: "zone4_003",
			},
		],
		qrKey: "lgFitMax",
	},

	// Orchestrating Culinary Harmony
	"5": {
		id: "5",
		titleKey: "zone5_001",
		descriptionKey: "zone5_002",
		headerImage: "/assets/images/orchestrating.png",
		hasStampSection: true,
		stampImage: "/assets/images/stamp_zone.png",
		stampMethods: [
			{
				labelKey: "",
				descriptionKey: "zone5_003",
			},
		],
		qrKey: "orchestrating",
	},

	// Curating the Essence of Living
	"6": {
		id: "6",
		titleKey: "zone6_001",
		descriptionKey: "zone6_002",
		headerImage: "/assets/images/curating.png",
		hasStampSection: true,
		stampImage: "/assets/images/stamp_zone1.png",
		stampMethods: [
			{
				labelKey: "comm_005",
				descriptionKey: "zone6_003",
			},
			{
				labelKey: "comm_006",
				descriptionKey: "zone6_004",
			},
		],
		qrKey: "curating",
	},

	// Accompanying Your Future
	"7": {
		id: "7",
		titleKey: "zone7_001",
		descriptionKey: "zone7_002",
		headerImage: "/assets/images/accompanying.png",
		hasStampSection: true,
		stampImage: "/assets/images/stamp_zone1.png",
		stampMethods: [
			{
				labelKey: "comm_005",
				descriptionKey: "zone7_003",
				sessionData: [
					{ titleKey: "zone7_005", timeKey: "zone7_011" },
					{ titleKey: "zone7_006", timeKey: "zone7_012" },
					{ titleKey: "zone7_007", timeKey: "zone7_013" },
					{ titleKey: "zone7_008", timeKey: "zone7_014" },
					{ titleKey: "zone7_009", timeKey: "zone7_015" },
					{ titleKey: "zone7_010", timeKey: "zone7_016" },
				],
			},
			{
				labelKey: "comm_006",
				descriptionKey: "zone7_004",
			},
		],
		qrKey: "accompanying",
	},
};
