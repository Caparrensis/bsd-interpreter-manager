import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-delete-dialog',
  standalone: true,
  imports: [MatButtonModule, MatDialogModule, MatIconModule, CommonModule],
  template: `
    <div class="confirm-dialog">
      <mat-icon color="warn" style="font-size: 40px;">warning</mat-icon>
      <h2>Confirm Deletion</h2>
      <p>Deletion of {{ data.type }} cannot be undone.</p>
      <div class="dialog-actions">
        <button mat-raised-button color="warn" (click)="confirm()">Confirm Deletion</button>
        <button mat-button (click)="cancel()">Cancel</button>
      </div>
    </div>
  `,
  styles: [`
    .confirm-dialog { text-align: center; padding: 24px; }
    .dialog-actions { display: flex; justify-content: center; gap: 16px; margin-top: 24px; }
    h2 { margin-bottom: 8px; color: #d32f2f; }
    p { margin-bottom: 16px; }
  `]
})
export class ConfirmDeleteDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDeleteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { type: string }
  ) {}

  confirm() {
    this.dialogRef.close(true);
  }
  cancel() {
    this.dialogRef.close(false);
  }
}
