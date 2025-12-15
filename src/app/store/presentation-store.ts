import { Injectable, signal, computed } from '@angular/core';
import { PresentationApi } from '../core/services/presentation-api';

export type GenerationStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error';

@Injectable({ providedIn: 'root' })
export class PresentationStore {

  private readonly MIN_PROMPT_LENGTH = 10;

  status = signal<GenerationStatus>('idle');
  errorMessage = signal<string | null>(null);
  downloadUrl = signal<string | null>(null);

  isLoading = computed(() => this.status() === 'loading');
  hasError = computed(() => this.status() === 'error');
  isSuccess = computed(() => this.status() === 'success');

  constructor(private api: PresentationApi) {}

  async generate(prompt: string) {
    // Validação de domínio (antes da API)
    if (!prompt || prompt.trim().length < this.MIN_PROMPT_LENGTH) {
      this.fail(
        `Descreva melhor o tema (mínimo ${this.MIN_PROMPT_LENGTH} caracteres).`
      );
      return;
    }

    this.status.set('loading');
    this.errorMessage.set(null);
    this.downloadUrl.set(null);

    try {
      const result = await this.api.generate({
        content: prompt,
        n_slides: 8,
        language: 'Portuguese',
        template: 'general',
        export_as: 'pptx'
      });

      if (!result?.path) {
        this.fail('A apresentação foi gerada, mas o ficheiro não está disponível.');
        return;
      }

      this.downloadUrl.set(result.path);
      this.status.set('success');

    } catch (err: any) {
      this.handleApiError(err);
    }
  }

  reset() {
    this.status.set('idle');
    this.errorMessage.set(null);
    this.downloadUrl.set(null);
  }

  // --- Helpers privados ---

  private fail(message: string) {
    this.status.set('error');
    this.errorMessage.set(message);
  }

  private handleApiError(error: any) {
    if (error?.status === 400) {
      this.fail('O conteúdo enviado não pôde ser processado.');
      return;
    }

    if (error?.status === 401) {
      this.fail('Erro de autenticação com o serviço.');
      return;
    }

    if (error?.status === 429) {
      this.fail('Limite de requisições atingido. Tente novamente mais tarde.');
      return;
    }

    this.fail('Erro inesperado ao gerar a apresentação.');
  }
}