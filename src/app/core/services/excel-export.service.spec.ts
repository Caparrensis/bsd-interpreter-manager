import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { ExcelExportService } from './excel-export.service';

// Mock the XLSX module
vi.mock('xlsx', () => ({
  utils: {
    json_to_sheet: vi.fn(() => ({})),
    book_new: vi.fn(() => ({ SheetNames: [], Sheets: {} })),
    book_append_sheet: vi.fn(),
  },
  writeFile: vi.fn(),
}));

describe('ExcelExportService', () => {
  let service: ExcelExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ExcelExportService],
    });
    service = TestBed.inject(ExcelExportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('exportToExcel', () => {
    it('should export data to Excel with default sheet name', async () => {
      // Arrange
      const testData = [
        { name: 'John Doe', email: 'john@example.com' },
        { name: 'Jane Smith', email: 'jane@example.com' },
      ];
      const fileName = 'test-export';

      // Import XLSX to get the mocked version
      const XLSX = await import('xlsx');

      // Act
      service.exportToExcel(testData, fileName);

      // Assert
      expect(XLSX.utils.json_to_sheet).toHaveBeenCalledWith(testData);
      expect(XLSX.utils.book_new).toHaveBeenCalled();
      expect(XLSX.utils.book_append_sheet).toHaveBeenCalled();
      expect(XLSX.writeFile).toHaveBeenCalledWith(expect.any(Object), 'test-export.xlsx');
    });

    it('should export data to Excel with custom sheet name', async () => {
      // Arrange
      const testData = [{ id: 1, value: 'test' }];
      const fileName = 'custom-export';
      const sheetName = 'CustomSheet';

      const XLSX = await import('xlsx');

      // Act
      service.exportToExcel(testData, fileName, sheetName);

      // Assert
      expect(XLSX.utils.book_append_sheet).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        sheetName
      );
      expect(XLSX.writeFile).toHaveBeenCalledWith(expect.any(Object), 'custom-export.xlsx');
    });

    it('should handle empty data array', async () => {
      // Arrange
      const emptyData: any[] = [];
      const fileName = 'empty-export';

      const XLSX = await import('xlsx');

      // Act
      service.exportToExcel(emptyData, fileName);

      // Assert
      expect(XLSX.utils.json_to_sheet).toHaveBeenCalledWith(emptyData);
      expect(XLSX.writeFile).toHaveBeenCalled();
    });
  });
});
