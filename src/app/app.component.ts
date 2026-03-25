import {
  ChangeDetectionStrategy,
  Component,
  inject,
  type TemplateRef,
  ViewChild,
} from '@angular/core';
import { TuiButton, type TuiDialogContext } from '@taiga-ui/core';
import { TuiPreview, TuiPreviewDialogService } from '@taiga-ui/kit';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  selector: 'app',
  standalone: true,
  imports: [TuiButton, TuiPreview, PdfViewerModule],
  templateUrl: './app.template.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly previewService = inject(TuiPreviewDialogService);

  @ViewChild('preview')
  protected readonly preview?: TemplateRef<TuiDialogContext>;

  protected pdfSrc =
    'https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf';

  protected show(): void {
    this.previewService.open(this.preview || '').subscribe();
  }
}
