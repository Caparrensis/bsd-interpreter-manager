import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  isDestructive?: boolean;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="confirm-dialog-container">
      <div class="confirm-dialog-title">
        <mat-icon class="confirm-dialog-icon" *ngIf="data.isDestructive">warning</mat-icon>
        <span>{{ data.title }}</span>
      </div>
      <div class="confirm-dialog-message">
        <span>{{ data.message }}</span>
      </div>
      <div class="confirm-dialog-actions">
        <button mat-raised-button color="primary" (click)="onConfirm()">{{ data.confirmText }}</button>
        <button mat-button (click)="onCancel()">{{ data.cancelText }}</button>
      </div>
    </div>
  `,
  styles: [`
    .confirm-dialog-container {
      padding: 24px 24px 20px 24px;
      border-radius: 16px;
      background: #fff;
      min-width: 280px;
      max-width: 340px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .confirm-dialog-title {
      color: #d32f2f;
      font-size: 1.25rem;
      font-weight: 600;
      text-align: center;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .confirm-dialog-icon {
      color: #d32f2f;
      font-size: 2rem;
      vertical-align: middle;
    }
    .confirm-dialog-message {
      font-size: 1rem;
      color: #333;
      text-align: center;
      margin-bottom: 24px;
    }
    .confirm-dialog-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      width: 100%;
    }
    .confirm-dialog-actions button:first-child {
      min-width: 140px;
      font-weight: 500;
    }
    .confirm-dialog-actions button:last-child {
      min-width: 80px;
    }
  `]
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
