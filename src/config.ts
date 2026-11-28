import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "彼方",
	subtitle: "人类是一株会思考的芦苇",
	lang: "zh_CN", // Language code: 'zh_CN', 'en', 'ja', etc.
	themeColor: {
		hue: 250, // Default theme hue (0-360), visitors can still adjust it if fixed is false
		fixed: false,
	},
	banner: {
		enable: true,
		src: "assets/images/demo-banner.png", // Relative to /src; use '/...' for /public
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/gggoe",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.png", // Replace with your own avatar anytime
	name: "gggoe",
	bio: "人类是一株会思考的芦苇",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/gggoe",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
