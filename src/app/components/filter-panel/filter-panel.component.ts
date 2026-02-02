import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FilterFormValue {
  vegeterian: boolean;
  noNuts: boolean;
  spiciness: number | null;
}

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.scss'
})
export class FilterPanelComponent implements OnChanges {
  @Input() value: FilterFormValue = { vegeterian: false, noNuts: false, spiciness: null };
  @Output() apply = new EventEmitter<FilterFormValue>();
  @Output() reset = new EventEmitter<void>();

  localValue: FilterFormValue = { vegeterian: false, noNuts: false, spiciness: null };

  ngOnChanges(changes: SimpleChanges) {
    if (changes['value']) {
      this.localValue = { ...this.value };
    }
  }

  applyFilters() {
    const payload = { ...this.localValue };
    Promise.resolve().then(() => this.apply.emit(payload));
  }

  resetFilters() {
    this.reset.emit();
  }
}
