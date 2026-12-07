
import { Tuple } from '.';


// NotificationTypeCode represents the list of notification types: ONBOARDING | IS_READY | REPORTS_COUNT_TO_SEND | AI_EXPLAIN | ACCOUNT_STATUS_CHANGE
export enum NotificationTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Onboarding has started [1] 
    ACCOUNT_ONBOARDING = 1,

    // Account is ready [2] 
    ACCOUNT_IS_READY = 2,

    // Reports count to send [3] 
    REPORTS_COUNT_TO_SEND = 3,

    // Report [4] 
    REPORT = 4,

    // SYSTEM  [5] 
    SYSTEM = 5,

    // DEVICE  [6] 
    DEVICE = 6,

    // AI_EXPLAIN [7] 
    AI_EXPLAIN = 7,

    // Account status change report (suspended/deleted) [8] 
    ACCOUNT_STATUS_CHANGE = 8,

}

// Return list of NotificationTypeCode values and their display names
export function GetNotificationTypeCodes() : Tuple<NotificationTypeCode, string>[] {
	let result : Tuple<NotificationTypeCode, string>[] = [];
    
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.ACCOUNT_ONBOARDING, 'NotificationTypeCode.ACCOUNT_ONBOARDING'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.ACCOUNT_IS_READY, 'NotificationTypeCode.ACCOUNT_IS_READY'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.REPORTS_COUNT_TO_SEND, 'NotificationTypeCode.REPORTS_COUNT_TO_SEND'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.REPORT, 'NotificationTypeCode.REPORT'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.SYSTEM, 'NotificationTypeCode.SYSTEM'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.DEVICE, 'NotificationTypeCode.DEVICE'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.AI_EXPLAIN, 'NotificationTypeCode.AI_EXPLAIN'))
	result.push(new Tuple<NotificationTypeCode, string>(NotificationTypeCode.ACCOUNT_STATUS_CHANGE, 'NotificationTypeCode.ACCOUNT_STATUS_CHANGE'))
	
    return result;
}

// Return map of NotificationTypeCode values and their display names
export function MapNotificationTypeCodes() : Map<NotificationTypeCode, string> {
    let result = new Map<NotificationTypeCode, string>();
    result.set(NotificationTypeCode.UNDEFINED, 'Undefined');
	result.set(NotificationTypeCode.ACCOUNT_ONBOARDING, 'Account Onboarding');
	result.set(NotificationTypeCode.ACCOUNT_IS_READY, 'Account Is Ready');
	result.set(NotificationTypeCode.REPORTS_COUNT_TO_SEND, 'Reports Count To Send');
	result.set(NotificationTypeCode.REPORT, 'Report');
	result.set(NotificationTypeCode.SYSTEM, 'System');
	result.set(NotificationTypeCode.DEVICE, 'Device');
	result.set(NotificationTypeCode.AI_EXPLAIN, 'Ai Explain');
	result.set(NotificationTypeCode.ACCOUNT_STATUS_CHANGE, 'Account Status Change');
	
    return result;
}
