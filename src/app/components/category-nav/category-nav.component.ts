import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';
import { Category } from '../../models/category';

@Component({
  selector: 'app-category-nav',
  standalone: true,
  imports: [NgFor],
  templateUrl: './category-nav.component.html',
  styleUrl: './category-nav.component.scss'
})
export class CategoryNavComponent {
  @Input() categories: Category[] = [];
  @Input() selectedId: number | null = null;
  @Output() selected = new EventEmitter<number | null>();

  selectCategory(id: number | null) {
    this.selected.emit(id);
  }
}
