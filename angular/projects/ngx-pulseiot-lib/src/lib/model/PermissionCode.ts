
import { Tuple } from '.';


// PermissionCode represents the bitmask of the list of permissions: READ | CREATE | UPDATE | DELETE ...
export enum PermissionCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Read permission [1] 
    READ = 1,

    // Create permission [2] 
    CREATE = 2,

    // Update permission [4] 
    UPDATE = 4,

    // Delete permission [8] 
    DELETE = 8,

    // Action permission [16] 
    ACTION = 16,

}

// Return list of PermissionCode values and their display names
export function GetPermissionCodes() : Tuple<PermissionCode, string>[] {
	let result : Tuple<PermissionCode, string>[] = [];
    
	result.push(new Tuple<PermissionCode, string>(PermissionCode.READ, 'PermissionCode.READ'))
	result.push(new Tuple<PermissionCode, string>(PermissionCode.CREATE, 'PermissionCode.CREATE'))
	result.push(new Tuple<PermissionCode, string>(PermissionCode.UPDATE, 'PermissionCode.UPDATE'))
	result.push(new Tuple<PermissionCode, string>(PermissionCode.DELETE, 'PermissionCode.DELETE'))
	result.push(new Tuple<PermissionCode, string>(PermissionCode.ACTION, 'PermissionCode.ACTION'))
	
    return result;
}

// Return map of PermissionCode values and their display names
export function MapPermissionCodes() : Map<PermissionCode, string> {
    let result = new Map<PermissionCode, string>();
    result.set(PermissionCode.UNDEFINED, 'Undefined');
	result.set(PermissionCode.READ, 'Read');
	result.set(PermissionCode.CREATE, 'Create');
	result.set(PermissionCode.UPDATE, 'Update');
	result.set(PermissionCode.DELETE, 'Delete');
	result.set(PermissionCode.ACTION, 'Action');
	
    return result;
}
