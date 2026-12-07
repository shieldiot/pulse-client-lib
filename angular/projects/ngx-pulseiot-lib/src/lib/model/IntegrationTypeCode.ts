
import { Tuple } from '.';


// IntegrationTypeCode represents integration types: HTTP | SMTP | EMAIL | SMS | STIX_TAXII
export enum IntegrationTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // General HTTP(S) based integration [1] 
    HTTP = 1,

    // General SMTP based integration [2] 
    SMTP = 2,

    // Internal email service integration [3] 
    EMAIL = 3,

    // Internal SMS service integration  [4] 
    SMS = 4,

    // STIX 2.1 / TAXII 2.1 pull-based threat-intel feed [5] 
    STIX_TAXII = 5,

}

// Return list of IntegrationTypeCode values and their display names
export function GetIntegrationTypeCodes() : Tuple<IntegrationTypeCode, string>[] {
	let result : Tuple<IntegrationTypeCode, string>[] = [];
    
	result.push(new Tuple<IntegrationTypeCode, string>(IntegrationTypeCode.HTTP, 'IntegrationTypeCode.HTTP'))
	result.push(new Tuple<IntegrationTypeCode, string>(IntegrationTypeCode.SMTP, 'IntegrationTypeCode.SMTP'))
	result.push(new Tuple<IntegrationTypeCode, string>(IntegrationTypeCode.EMAIL, 'IntegrationTypeCode.EMAIL'))
	result.push(new Tuple<IntegrationTypeCode, string>(IntegrationTypeCode.SMS, 'IntegrationTypeCode.SMS'))
	result.push(new Tuple<IntegrationTypeCode, string>(IntegrationTypeCode.STIX_TAXII, 'IntegrationTypeCode.STIX_TAXII'))
	
    return result;
}

// Return map of IntegrationTypeCode values and their display names
export function MapIntegrationTypeCodes() : Map<IntegrationTypeCode, string> {
    let result = new Map<IntegrationTypeCode, string>();
    result.set(IntegrationTypeCode.UNDEFINED, 'Undefined');
	result.set(IntegrationTypeCode.HTTP, 'Http');
	result.set(IntegrationTypeCode.SMTP, 'Smtp');
	result.set(IntegrationTypeCode.EMAIL, 'Email');
	result.set(IntegrationTypeCode.SMS, 'Sms');
	result.set(IntegrationTypeCode.STIX_TAXII, 'Stix Taxii');
	
    return result;
}
