export interface SiteConfig {
	name: string;
	title: string;
	tagline: string;
	copyright: string;
	address: string;
	locationChina: string;
	locationPakistan: string;
	phone: string;
	phoneFormatted: string;
	whatsapp: string;
	wechat: string;
	email: string;
	linkedin: string;
	university: string;
	specialty: string;
	nav: {
		main: Array<{
			url: string;
			text: string;
		}>;
		quickLinks: Array<{
			url: string;
			text: string;
		}>;
		services: Array<{
			url: string;
			text: string;
		}>;
		legal: Array<{
			url: string;
			text: string;
		}>;
	};
}

const siteConfig: SiteConfig = {
	name: "Dr. Mehroz RK",
	title: "Director - CCAR Global | General Surgery Scholar",
	tagline: "MBBS Graduate · Master of Surgery (MS General Surgery) Candidate at Jilin University · USMLE Candidate · Director of CCAR Global & TEFL Jobs China",
	copyright: `© ${new Date().getFullYear()} Dr. Mehroz RK. All rights reserved.`,
	address: "Jilin University, Changchun, Jilin Province, China & Islamabad, Pakistan",
	locationChina: "Changchun, Jilin Province, China (Jilin University Medical Campus)",
	locationPakistan: "Islamabad, Pakistan",
	phone: "+923149294949",
	phoneFormatted: "+92 314 9294949",
	whatsapp: "https://wa.me/923149294949",
	wechat: "860167561",
	email: "contact@ccar-global.com",
	linkedin: "https://www.linkedin.com/in/dr-mehroz-rk-director-ccar-tesol-tefl-jobschina-58774543/",
	university: "Jilin University, School of Medicine, China",
	specialty: "General Surgery & International Education Advisory",
	nav: {
		main: [
			{ text: "Home", url: "/" },
			{ text: "About", url: "/about" },
			{ text: "Medical & Surgery", url: "/medical" },
			{ text: "CCAR Admissions", url: "/ccar" },
			{ text: "TESOL / TEFL China", url: "/tesol-tefl" },
			{ text: "Endorsements", url: "/endorsements" },
			{ text: "Contact", url: "/contact" },
		],
		quickLinks: [
			{ text: "Executive Bio", url: "/about" },
			{ text: "Surgical Training", url: "/medical" },
			{ text: "China University Admissions", url: "/ccar" },
			{ text: "Teacher Placement (TESOL/TEFL)", url: "/tesol-tefl" },
			{ text: "Peer Endorsements", url: "/endorsements" },
		],
		services: [
			{ text: "General Surgery Clinical Practice", url: "/medical" },
			{ text: "USMLE Mentorship & Guidance", url: "/medical#usmle" },
			{ text: "MBBS & Master's Admissions in China", url: "/ccar" },
			{ text: "TESOL / TEFL Foreign Teacher Hiring", url: "/tesol-tefl" },
			{ text: "Direct Consultation Booking", url: "/contact" },
		],
		legal: [
			{ text: "Medical Disclaimer", url: "/about#disclaimer" },
			{ text: "Terms of Advisory", url: "/contact" },
			{ text: "Verified Credentials", url: "/endorsements" },
		],
	},
};

export default siteConfig;
