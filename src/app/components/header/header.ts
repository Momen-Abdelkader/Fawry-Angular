import { Component, Output, EventEmitter, ViewChild } from '@angular/core';
import { SearchComponent } from '../search/search';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'app-header',
  imports: [SearchComponent, ButtonComponent],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  @Output() search = new EventEmitter<string>();
  @ViewChild(SearchComponent) searchComponent!: SearchComponent;

  triggerSearch(): void {
    this.search.emit(this.searchComponent.searchText);
  }
  
}
