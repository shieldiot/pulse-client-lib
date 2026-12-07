
import { AxiosInstance } from 'axios';
import { Observable, defer, map } from 'rxjs';

// Utility class for all REST services with common functions
export class RestUtils {

  axiosInstance: AxiosInstance

  // Constructor with injected authentication service
  constructor(axiosInst: AxiosInstance) {
    this.axiosInstance = axiosInst;
  }

  // Upload is HTTP POST action but the body is File object
  upload<T>(file: File, url: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    const formData = new FormData();
    formData.append('fileKey', file, file.name);
    return defer(() => this.axiosInstance.post<T>(resourceUrl, formData))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // Download is an HTTP action whose response is a blob. For POST-style file exports the single
  // argument is the serialized JSON request body (the connection list is too large for a query
  // string), not query params; detect that case (a lone param starting with '{' or '[') and issue a
  // POST-with-body blob request instead. Query-param callers (k=v strings) keep the GET behavior
  // (SHIEL-7328 Case 3, Path B — lives in the hand-maintained rest-utils so it survives regen).
  download(fileName: string, url: string, ...params: (string | undefined)[]): Observable<Blob> {
    const definedParams = params.filter((p): p is string => p !== undefined);

    // POST-with-body export: a single JSON object/array param is the request body, not a query param.
    if (definedParams.length === 1 && /^\s*[{[]/.test(definedParams[0])) {
      return defer(() => this.axiosInstance.post(url, definedParams[0], {
        responseType: 'blob',
        headers: { 'Content-Type': 'application/json' },
      })).pipe(map((result: { data: any; }) => result.data));
    }

    const resourceUrl = this.buildUrl(url, ...definedParams);
    return defer(() => this.axiosInstance.get(resourceUrl, { responseType: 'blob' }))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // HTTP GET action
  get<T>(url: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    return defer(()=> this.axiosInstance.get<T>(resourceUrl))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // HTTP POST action
  post<T>(url: string, body?: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    return defer(()=> this.axiosInstance.post<T>(resourceUrl, body))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // HTTP PUT action
  put<T>(url: string, body?: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    return defer(()=> this.axiosInstance.put<T>(resourceUrl, body))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // HTTP PATCH action
  patch<T>(url: string, body?: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    return defer(()=> this.axiosInstance.patch<T>(resourceUrl, body))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // HTTP DELETE action
  delete<T>(url: string, ...params: string[]): Observable<T> {
    const resourceUrl = this.buildUrl(url, ...params);
    return defer(() => this.axiosInstance.delete(resourceUrl))
        .pipe(map((result: { data: any; }) => result.data));
  }

  // Construct URL with parameters
  private buildUrl(url: string, ...params: string[]) {
    return (params.length === 0) ? url : `${url}${params && params.length > 0 ? '?'+params.join('&') : ''}`;
  }

  // Return MIME type based on file extension
  private getMimeType(fileName: string): string {
    // Set content type for: json / csv / xml / pdf /xslx
    let contentType = 'application/json';
    if (fileName.toLowerCase().endsWith('csv')) {
      contentType = 'text/csv';
    } else if (fileName.toLowerCase().endsWith('xml')) {
      contentType = 'text/xml';
    } else if (fileName.toLowerCase().endsWith('pdf')) {
      contentType = 'application/pdf';
    } else if (fileName.toLowerCase().endsWith('xlsx')) {
      contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    }
    return contentType
  }
}
