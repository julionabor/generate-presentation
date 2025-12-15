import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GenerateRequest, GenerateResponse, StatusResponse } from '../interfaces/generate';

@Injectable({
  providedIn: 'root',
})
export class PresentationApi {
  private base = 'https://api.presenton.ai/api/v1/ppt/presentation/generate';
  private apiKey = 'sk-presenton-5c2e4f30e57f37838b6f162110dfafc03cdfac48178706be25289961c71b2876c0767776f1580d73846d6a01c11da9095c12cb509865ea37fda38b8392db9264';

  constructor(private http: HttpClient) {}
  generate(req: GenerateRequest): Promise<GenerateResponse>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.apiKey}`
    });
    return firstValueFrom(this.http.post<GenerateResponse>(`${this.base}`, req, { headers }));
  }
  checkStatus(jobId: string): Promise<StatusResponse>{
    return firstValueFrom(this.http.get<StatusResponse>(`${this.base}/status/jobId=${jobId}`));
  }
}

