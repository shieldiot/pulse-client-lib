
import { HomePageViewCode } from './HomePageViewCode';

// AccountSettings is a set of account attributes
export class AccountSettings {

	// Default home page view 
	public defaultHomePageView: HomePageViewCode;

	// Account logo URL for dark backgrounds 
	public logo: string;

	// Account logo URL for light backgrounds 
	public logoDark: string;

	// Browser tab title 
	public tabTitle: string;

	// Browser tab icon URL 
	public tabIcon: string;

	// Footer text or HTML 
	public footer: string;

	// Brand primary color (hex, e.g. #da291c), all shades are derived from it 
	public brandPrimary: string;

	// Sidebar gradient start color (hex) 
	public brandSidebarFrom: string;

	// Sidebar gradient end color (hex) 
	public brandSidebarTo: string;

	// Sidebar sheen color (hex, may carry alpha e.g. #ffffff14) 
	public brandSidebarWash: string;

    constructor(defaultHomePageView?: HomePageViewCode, logo?: string, logoDark?: string, tabTitle?: string, tabIcon?: string, footer?: string, brandPrimary?: string, brandSidebarFrom?: string, brandSidebarTo?: string, brandSidebarWash?: string) { 
        if (defaultHomePageView !== undefined) { this.defaultHomePageView = defaultHomePageView; }
        if (logo !== undefined) { this.logo = logo; }
        if (logoDark !== undefined) { this.logoDark = logoDark; }
        if (tabTitle !== undefined) { this.tabTitle = tabTitle; }
        if (tabIcon !== undefined) { this.tabIcon = tabIcon; }
        if (footer !== undefined) { this.footer = footer; }
        if (brandPrimary !== undefined) { this.brandPrimary = brandPrimary; }
        if (brandSidebarFrom !== undefined) { this.brandSidebarFrom = brandSidebarFrom; }
        if (brandSidebarTo !== undefined) { this.brandSidebarTo = brandSidebarTo; }
        if (brandSidebarWash !== undefined) { this.brandSidebarWash = brandSidebarWash; }
    }

}

// New empty instance
export function NewAccountSettings() : AccountSettings {
	let result : AccountSettings = new AccountSettings();
	result.defaultHomePageView = 0;
	result.logo = '';
	result.logoDark = '';
	result.tabTitle = '';
	result.tabIcon = '';
	result.footer = '';
	result.brandPrimary = '';
	result.brandSidebarFrom = '';
	result.brandSidebarTo = '';
	result.brandSidebarWash = '';
	return result;
}


