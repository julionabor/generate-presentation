import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PresentationStore } from '../../store/presentation-store';

@Component({
  standalone: true,
  selector: 'ppt-generator',
  imports: [FormsModule],
  styleUrls: ['./generator.css'],
  templateUrl: './generator.html',
})
export class GeneratorComponent {

  prompt = '';

  private readonly store = inject(PresentationStore);
  status = this.store.status;
  isLoading = this.store.isLoading;
  errorMessage = this.store.errorMessage;
  downloadUrl = this.store.downloadUrl;


  async submit() {
    await this.store.generate(this.prompt);
  }

  reset() {
    this.prompt = '';
    this.store.reset();
  }
}
