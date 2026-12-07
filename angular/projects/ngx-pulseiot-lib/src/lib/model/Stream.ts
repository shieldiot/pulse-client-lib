
import { Tuple } from './Tuple';
import { StreamConfig } from './StreamConfig';
import { BaseEntity } from './BaseEntity';

import { NewStreamConfig } from '.';

// Stream represents data stream configuration for group of identical IoT devices service the same purpose and sharing the same attributes (e.g. water meter, point-of-sale, ATM IP camera etc)
export class Stream extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream name 
	public name: string;

	// Stream description 
	public description: string;

	// The APN name in the connectivity provider's mobile code 
	public providerAPN: string;

	// Flag to indicate if stream is enabled (to be processed) 
	public enabled: boolean;

	// List of custom attributes (key-value pairs) for user defined data 
	public labels: Tuple<string, string>[];

	// Stream configuration 
	public config: StreamConfig;

}

// New empty instance
export function NewStream() : Stream {
	let result : Stream = new Stream();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.name = '';
	result.description = '';
	result.providerAPN = '';
	result.enabled = false;
	result.labels = [];
	result.config = NewStreamConfig();
	return result;
}


