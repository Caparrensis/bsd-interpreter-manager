import { Component } from '@angular/core';
import { HotTableModule } from '@handsontable/angular';

@Component({
  selector: 'app-test-handsontable',
  standalone: true,
  imports: [HotTableModule],
  template: `
    <hot-table
      [settings]="{
        data: [
          { id: 1, name: 'Alice' },
          { id: 2, name: 'Bob' }
        ],
        colHeaders: ['ID', 'Name'],
        columns: [
          { data: 'id', type: 'numeric' },
          { data: 'name', type: 'text' }
        ],
        rowHeaders: true,
        stretchH: 'all',
        contextMenu: true,
        licenseKey: 'non-commercial-and-evaluation'
      }"
    ></hot-table>
  `
})
export class TestHandsontableComponent {}
