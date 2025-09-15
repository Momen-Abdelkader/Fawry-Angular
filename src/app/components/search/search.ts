import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class SearchComponent {
  @Output() searchTextChange = new EventEmitter<string>();

  searchText = '';

  onSearchTextChange() {
    this.searchTextChange.emit(this.searchText);
  }
}
