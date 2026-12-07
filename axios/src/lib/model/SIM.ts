

// SIM entity represents a physical SIM (Subscriber Identity Module) card used in an IoT device to access the internet via a cellular provider
export class SIM {

	// Unique SIM Identity (ICCID or IMSI or MSISDN or IP in this order) 
	public id: string;

	// The ip 
	public ip: string;

	// The unique serial number, integrated circuit card identification 
	public iccid: string;

	// The international mobile subscriber identity number 
	public imsi: string;

	// Mobile Subscriber ISDN Number (the actual phone number with the country prefix) 
	public msisdn: string;

    constructor(id?: string, ip?: string, iccid?: string, imsi?: string, msisdn?: string) { 
        if (id !== undefined) { this.id = id; }
        if (ip !== undefined) { this.ip = ip; }
        if (iccid !== undefined) { this.iccid = iccid; }
        if (imsi !== undefined) { this.imsi = imsi; }
        if (msisdn !== undefined) { this.msisdn = msisdn; }
    }

}

// New empty instance
export function NewSIM() : SIM {
	let result : SIM = new SIM();
	result.id = '';
	result.ip = '';
	result.iccid = '';
	result.imsi = '';
	result.msisdn = '';
	return result;
}


