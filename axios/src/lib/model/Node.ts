
import { Tuple } from './Tuple';
import { DeviceTypeCode } from './DeviceTypeCode';

// Node represents a vertex in a network map
export class Node {

	// Node Id (system id for inner map calculation) 
	public id: string;

	// Node graph Id (can be device id or ip based on node type 
	public nodeId: string;

	// Device name 
	public name: string;

	// Device IP address (IPv4 or IPv6) 
	public ip: string;

	// Device type: UNDEFINED | CONTROLLER | METER | SENSOR ... 
	public type: DeviceTypeCode;

	// Device current security score 
	public score: number;

	// List of device tags 
	public tags: string[];

	// List of attributes (key-value pairs) 
	public labels: Tuple<string, string>[];

	// Number of total events for the time period (calculated field) 
	public eventCount: number;

	// Is aggregated node 
	public isGroup: boolean;

	// 
	public deviceCount: number;

    constructor(id?: string, nodeId?: string, name?: string, ip?: string, type?: DeviceTypeCode, score?: number, tags?: string[], labels?: Tuple<string, string>[], eventCount?: number, isGroup?: boolean, deviceCount?: number) { 
        if (id !== undefined) { this.id = id; }
        if (nodeId !== undefined) { this.nodeId = nodeId; }
        if (name !== undefined) { this.name = name; }
        if (ip !== undefined) { this.ip = ip; }
        if (type !== undefined) { this.type = type; }
        if (score !== undefined) { this.score = score; }
        if (tags !== undefined) { this.tags = tags; }
        if (labels !== undefined) { this.labels = labels; }
        if (eventCount !== undefined) { this.eventCount = eventCount; }
        if (isGroup !== undefined) { this.isGroup = isGroup; }
        if (deviceCount !== undefined) { this.deviceCount = deviceCount; }
    }

}

// New empty instance
export function NewNode() : Node {
	let result : Node = new Node();
	result.id = '';
	result.nodeId = '';
	result.name = '';
	result.ip = '';
	result.type = 0;
	result.score = 0;
	result.tags = [];
	result.labels = [];
	result.eventCount = 0;
	result.isGroup = false;
	result.deviceCount = 0;
	return result;
}


