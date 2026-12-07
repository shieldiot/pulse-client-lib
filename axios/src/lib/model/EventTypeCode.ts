
import { Tuple } from '.';


// EventTypeCode represents the list of event types: UNDEFINED | OTHER | DEVICE_TAKEOVER
export enum EventTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Other (Unknown Event) [1] 
    OTHER = 1,

    // Device Takeover [2] 
    DEVICE_TAKEOVER = 2,

    // DDoS [3] 
    DDOS = 3,

    // Unknown Malware [4] 
    UNKNOWN_MALWARE = 4,

    // Man-in-the-Middle [5] 
    MAN_IN_THE_MIDDLE = 5,

    // Data Theft [6] 
    DATA_THEFT = 6,

    // Port Scanning [7] 
    PORT_SCANNING = 7,

    // Abnormal Download [8] 
    ABNORMAL_DOWNLOAD = 8,

    // Abnormal Incoming Connection [9] 
    ABNORMAL_INCOMING_CONNECTION = 9,

    // Unsuccessful Connection Attempts [10] 
    UNSUCCESSFUL_CONNECTION_ATTEMPTS = 10,

    // High Volume Transmit [11] 
    HIGH_VOLUME_TRANSIT = 11,

    // Device Level Attack [12] 
    DEVICE_LEVEL_ATTACK = 12,

    // Replay Attack [13] 
    REPLAY_ATTACK = 13,

    // Attempted Device Takeover [14] 
    DEVICE_TAKEOVER_ATTEMPT = 14,

    // Unknown Operation' [15] 
    UNKNOWN_OPERATION = 15,

    // Crypto Mining [16] 
    CRYPTO_MINING = 16,

    // Suspicious IP [17] 
    SUSPICIOUS_IP = 17,

    // Abnormal number of outbound ports [18] 
    ABNORMAL_OUTBOUND_PORTS = 18,

    // Abnormal number of outbound endpoints (destinations) [19] 
    ABNORMAL_OUTBOUND_ENDPOINTS = 19,

    // Sim Switch [20] 
    SIM_SWITCH = 20,

    // SIM misusage [21] 
    SIM_MISUSAGE = 21,

    // Device disconnect [22] 
    DEVICE_DISCONNECTION = 22,

    // Anomaly detected [23] 
    ANOMALY_DETECTED = 23,

    // CASE-MUTATED DNS Query [24] 
    CASE_MUTATED_DNS_QUERY = 24,

    // DGA DNS Query [25] 
    DGA_DNS_QUERY = 25,

    // CASE_EMPTY_STRING [26] 
    CASE_EMPTY_STRING = 26,

    // Suspicious IP OUT [27] 
    SUSPICIOUS_IP_OUT = 27,

    // DNS request for known IP/MAC lookup service  [28] 
    IP_LOOKUP_DNS_REQUEST = 28,

    // Excessive conn attempts non-standard DNS port [29] 
    EXCESSIVE_NONSTD_DNS_ATTEMPTS = 29,

    // Conn attempt to non-trusted endpoint over exploited port [30] 
    IOT_MALWARE_PORT_CONN = 30,

    // IoT outbound connection to Windows worm/exploit port [31] 
    IOT_OUTBOUND_WIN_WORM_PORT = 31,

    // IoT outbound connection to email/spam-related port [32] 
    IOT_OUTBOUND_EMAIL_SPAM_PORT = 32,

    // IoT outbound connection to notorious/misused service port [33] 
    IOT_OUTBOUND_NOTORIOUS_PORT = 33,

    // IoT outbound long-lived conn to alt-SSH [34] 
    IOT_OUTBOUND_LONG_CONN_ALT_SSH = 34,

    // Fast connect/disconnect burst (no data) from local endpoint [35] 
    IOT_OUTBOUND_FAST_CONNECT_BURST = 35,

    // Fast connect/disconnect burst (no data) between local endpoints [36] 
    IOT_LOCAL_FAST_CONNECT_BURST = 36,

    // DNS query to high-risk TLD [37] 
    IOT_HIGH_RISK_TLD_QUERY = 37,

    // DNS query of type TXT from IoT device to public resolver [38] 
    IOT_DNS_TXT_PUBLIC_RESOLVER = 38,

    // FTP credentials sent in cleartext (USER/PASS over TCP/21) [39] 
    IOT_FTP_PLAINTEXT_CREDS = 39,

}

// Return list of EventTypeCode values and their display names
export function GetEventTypeCodes() : Tuple<EventTypeCode, string>[] {
	let result : Tuple<EventTypeCode, string>[] = [];
    
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.OTHER, 'EventTypeCode.OTHER'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DEVICE_TAKEOVER, 'EventTypeCode.DEVICE_TAKEOVER'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DDOS, 'EventTypeCode.DDOS'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.UNKNOWN_MALWARE, 'EventTypeCode.UNKNOWN_MALWARE'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.MAN_IN_THE_MIDDLE, 'EventTypeCode.MAN_IN_THE_MIDDLE'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DATA_THEFT, 'EventTypeCode.DATA_THEFT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.PORT_SCANNING, 'EventTypeCode.PORT_SCANNING'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.ABNORMAL_DOWNLOAD, 'EventTypeCode.ABNORMAL_DOWNLOAD'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.ABNORMAL_INCOMING_CONNECTION, 'EventTypeCode.ABNORMAL_INCOMING_CONNECTION'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.UNSUCCESSFUL_CONNECTION_ATTEMPTS, 'EventTypeCode.UNSUCCESSFUL_CONNECTION_ATTEMPTS'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.HIGH_VOLUME_TRANSIT, 'EventTypeCode.HIGH_VOLUME_TRANSIT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DEVICE_LEVEL_ATTACK, 'EventTypeCode.DEVICE_LEVEL_ATTACK'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.REPLAY_ATTACK, 'EventTypeCode.REPLAY_ATTACK'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DEVICE_TAKEOVER_ATTEMPT, 'EventTypeCode.DEVICE_TAKEOVER_ATTEMPT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.UNKNOWN_OPERATION, 'EventTypeCode.UNKNOWN_OPERATION'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.CRYPTO_MINING, 'EventTypeCode.CRYPTO_MINING'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.SUSPICIOUS_IP, 'EventTypeCode.SUSPICIOUS_IP'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.ABNORMAL_OUTBOUND_PORTS, 'EventTypeCode.ABNORMAL_OUTBOUND_PORTS'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.ABNORMAL_OUTBOUND_ENDPOINTS, 'EventTypeCode.ABNORMAL_OUTBOUND_ENDPOINTS'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.SIM_SWITCH, 'EventTypeCode.SIM_SWITCH'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.SIM_MISUSAGE, 'EventTypeCode.SIM_MISUSAGE'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DEVICE_DISCONNECTION, 'EventTypeCode.DEVICE_DISCONNECTION'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.ANOMALY_DETECTED, 'EventTypeCode.ANOMALY_DETECTED'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.CASE_MUTATED_DNS_QUERY, 'EventTypeCode.CASE_MUTATED_DNS_QUERY'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.DGA_DNS_QUERY, 'EventTypeCode.DGA_DNS_QUERY'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.CASE_EMPTY_STRING, 'EventTypeCode.CASE_EMPTY_STRING'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.SUSPICIOUS_IP_OUT, 'EventTypeCode.SUSPICIOUS_IP_OUT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IP_LOOKUP_DNS_REQUEST, 'EventTypeCode.IP_LOOKUP_DNS_REQUEST'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.EXCESSIVE_NONSTD_DNS_ATTEMPTS, 'EventTypeCode.EXCESSIVE_NONSTD_DNS_ATTEMPTS'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_MALWARE_PORT_CONN, 'EventTypeCode.IOT_MALWARE_PORT_CONN'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_OUTBOUND_WIN_WORM_PORT, 'EventTypeCode.IOT_OUTBOUND_WIN_WORM_PORT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_OUTBOUND_EMAIL_SPAM_PORT, 'EventTypeCode.IOT_OUTBOUND_EMAIL_SPAM_PORT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_OUTBOUND_NOTORIOUS_PORT, 'EventTypeCode.IOT_OUTBOUND_NOTORIOUS_PORT'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_OUTBOUND_LONG_CONN_ALT_SSH, 'EventTypeCode.IOT_OUTBOUND_LONG_CONN_ALT_SSH'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_OUTBOUND_FAST_CONNECT_BURST, 'EventTypeCode.IOT_OUTBOUND_FAST_CONNECT_BURST'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_LOCAL_FAST_CONNECT_BURST, 'EventTypeCode.IOT_LOCAL_FAST_CONNECT_BURST'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_HIGH_RISK_TLD_QUERY, 'EventTypeCode.IOT_HIGH_RISK_TLD_QUERY'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_DNS_TXT_PUBLIC_RESOLVER, 'EventTypeCode.IOT_DNS_TXT_PUBLIC_RESOLVER'))
	result.push(new Tuple<EventTypeCode, string>(EventTypeCode.IOT_FTP_PLAINTEXT_CREDS, 'EventTypeCode.IOT_FTP_PLAINTEXT_CREDS'))
	
    return result;
}

// Return map of EventTypeCode values and their display names
export function MapEventTypeCodes() : Map<EventTypeCode, string> {
    let result = new Map<EventTypeCode, string>();
    result.set(EventTypeCode.UNDEFINED, 'Undefined');
	result.set(EventTypeCode.OTHER, 'Other');
	result.set(EventTypeCode.DEVICE_TAKEOVER, 'Device Takeover');
	result.set(EventTypeCode.DDOS, 'Ddos');
	result.set(EventTypeCode.UNKNOWN_MALWARE, 'Unknown Malware');
	result.set(EventTypeCode.MAN_IN_THE_MIDDLE, 'Man In The Middle');
	result.set(EventTypeCode.DATA_THEFT, 'Data Theft');
	result.set(EventTypeCode.PORT_SCANNING, 'Port Scanning');
	result.set(EventTypeCode.ABNORMAL_DOWNLOAD, 'Abnormal Download');
	result.set(EventTypeCode.ABNORMAL_INCOMING_CONNECTION, 'Abnormal Incoming Connection');
	result.set(EventTypeCode.UNSUCCESSFUL_CONNECTION_ATTEMPTS, 'Unsuccessful Connection Attempts');
	result.set(EventTypeCode.HIGH_VOLUME_TRANSIT, 'High Volume Transit');
	result.set(EventTypeCode.DEVICE_LEVEL_ATTACK, 'Device Level Attack');
	result.set(EventTypeCode.REPLAY_ATTACK, 'Replay Attack');
	result.set(EventTypeCode.DEVICE_TAKEOVER_ATTEMPT, 'Device Takeover Attempt');
	result.set(EventTypeCode.UNKNOWN_OPERATION, 'Unknown Operation');
	result.set(EventTypeCode.CRYPTO_MINING, 'Crypto Mining');
	result.set(EventTypeCode.SUSPICIOUS_IP, 'Suspicious Ip');
	result.set(EventTypeCode.ABNORMAL_OUTBOUND_PORTS, 'Abnormal Outbound Ports');
	result.set(EventTypeCode.ABNORMAL_OUTBOUND_ENDPOINTS, 'Abnormal Outbound Endpoints');
	result.set(EventTypeCode.SIM_SWITCH, 'Sim Switch');
	result.set(EventTypeCode.SIM_MISUSAGE, 'Sim Misusage');
	result.set(EventTypeCode.DEVICE_DISCONNECTION, 'Device Disconnection');
	result.set(EventTypeCode.ANOMALY_DETECTED, 'Anomaly Detected');
	result.set(EventTypeCode.CASE_MUTATED_DNS_QUERY, 'Case Mutated Dns Query');
	result.set(EventTypeCode.DGA_DNS_QUERY, 'Dga Dns Query');
	result.set(EventTypeCode.CASE_EMPTY_STRING, 'Case Empty String');
	result.set(EventTypeCode.SUSPICIOUS_IP_OUT, 'Suspicious Ip Out');
	result.set(EventTypeCode.IP_LOOKUP_DNS_REQUEST, 'Ip Lookup Dns Request');
	result.set(EventTypeCode.EXCESSIVE_NONSTD_DNS_ATTEMPTS, 'Excessive Nonstd Dns Attempts');
	result.set(EventTypeCode.IOT_MALWARE_PORT_CONN, 'Iot Malware Port Conn');
	result.set(EventTypeCode.IOT_OUTBOUND_WIN_WORM_PORT, 'Iot Outbound Win Worm Port');
	result.set(EventTypeCode.IOT_OUTBOUND_EMAIL_SPAM_PORT, 'Iot Outbound Email Spam Port');
	result.set(EventTypeCode.IOT_OUTBOUND_NOTORIOUS_PORT, 'Iot Outbound Notorious Port');
	result.set(EventTypeCode.IOT_OUTBOUND_LONG_CONN_ALT_SSH, 'Iot Outbound Long Conn Alt Ssh');
	result.set(EventTypeCode.IOT_OUTBOUND_FAST_CONNECT_BURST, 'Iot Outbound Fast Connect Burst');
	result.set(EventTypeCode.IOT_LOCAL_FAST_CONNECT_BURST, 'Iot Local Fast Connect Burst');
	result.set(EventTypeCode.IOT_HIGH_RISK_TLD_QUERY, 'Iot High Risk Tld Query');
	result.set(EventTypeCode.IOT_DNS_TXT_PUBLIC_RESOLVER, 'Iot Dns Txt Public Resolver');
	result.set(EventTypeCode.IOT_FTP_PLAINTEXT_CREDS, 'Iot Ftp Plaintext Creds');
	
    return result;
}
