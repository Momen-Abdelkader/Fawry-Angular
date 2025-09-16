import { Component, Output, EventEmitter, ViewChild } from '@angular/core';
import { SearchComponent } from '../search/search.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-header',
  imports: [SearchComponent, ButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() search = new EventEmitter<string>();
  @ViewChild(SearchComponent) searchComponent!: SearchComponent;

  triggerSearch(): void {
    this.search.emit(this.searchComponent.searchText);
  }
  
}
