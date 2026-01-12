import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * A tiny, strongly-typed API client so you inject ONE service
 * and specify types per call: api.get<T>(), api.post<In, Out>(), etc.
 *
 * Usage:
 *   constructor(private api: ApiClient) {}
 *   getFormations(f: Formation) {
 *     return this.api.post<Formation, Formation[]>('/api/formations/search', f);
 *   }
 */
@Injectable({ providedIn: 'root' })
export class ApiClient {
  constructor(private http: HttpClient) {}

  get<T>(url: string, options?: {
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
  }): Observable<T> {
    return this.http.get<T>(url, options);
  }

  post<TIn, TOut>(url: string, body: TIn, options?: {
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
  }): Observable<TOut> {
    return this.http.post<TOut>(url, body, options);
  }

  put<TIn, TOut>(url: string, body: TIn, options?: {
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
  }): Observable<TOut> {
    return this.http.put<TOut>(url, body, options);
  }

  patch<TIn, TOut>(url: string, body: TIn, options?: {
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
  }): Observable<TOut> {
    return this.http.patch<TOut>(url, body, options);
  }

  delete<TOut>(url: string, options?: {
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
  }): Observable<TOut> {
    return this.http.delete<TOut>(url, options);
  }

  /** Full control when you need it */
  request<TOut>(method: string, url: string, options?: {
    body?: unknown;
    params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> };
    headers?: HttpHeaders | { [header: string]: string | string[] };
    reportProgress?: boolean;
    withCredentials?: boolean;
    responseType?: 'json';
  }): Observable<TOut> {
    return this.http.request<TOut>(method, url, options);
  }
}
