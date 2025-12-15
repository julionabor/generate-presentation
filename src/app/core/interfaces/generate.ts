export interface GenerateRequest {
  content: string;
  n_slides?: number;
  language?: string;
  template?: string;
  export_as?: 'pptx' | 'pdf';
}

export interface GenerateResponse {
  presentation_id: string;
  path: string;        // URL direto para download
  edit_path: string;
  credits_consumed?: number;
}
export interface StatusResponse {
  downloadUrl?: string;
  status: string;
}