import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  searchText: string = '';

  constructor(private router: Router) {}

  onSearch(event: KeyboardEvent) {
    if (event.key === 'Enter' && this.searchText.trim()) {
      this.router.navigate(['/san-pham'], {
        queryParams: { q: this.searchText.trim() }
      });
      this.searchText = '';
    }
  }
}
