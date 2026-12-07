
import { BaseEntity } from './BaseEntity';

// ServiceStatus represents applicative status of a pulse service with a set of metrics
export class ServiceStatus extends BaseEntity {

	// Service name 
	public serviceName: string;

	// Host (machine) name 
	public hostName: string;

	// The starting time of the service 
	public startTime: number;

	// Account id (if applicable) 
	public accountId: string;

	// List of application metrics 
	public metrics: Record<string,any>;

}

// New empty instance
export function NewServiceStatus() : ServiceStatus {
	let result : ServiceStatus = new ServiceStatus();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.serviceName = '';
	result.hostName = '';
	result.startTime = 0;
	result.accountId = '';
	return result;
}


