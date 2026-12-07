

// NotificationMessageStats returns statistics about notifications for a user
export class NotificationMessageStats {

	// 
	public unreadCount: number;

	// 
	public totalCount: number;

    constructor(unreadCount?: number, totalCount?: number) { 
        if (unreadCount !== undefined) { this.unreadCount = unreadCount; }
        if (totalCount !== undefined) { this.totalCount = totalCount; }
    }

}

// New empty instance
export function NewNotificationMessageStats() : NotificationMessageStats {
	let result : NotificationMessageStats = new NotificationMessageStats();
	result.unreadCount = 0;
	result.totalCount = 0;
	return result;
}


