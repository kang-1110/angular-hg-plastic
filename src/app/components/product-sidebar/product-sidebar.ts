import { Component, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-product-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-sidebar.html',
  styleUrl: './product-sidebar.css',
})
export class ProductSidebar implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<string>();

  searchText: string = '';
  selectedTypes: Set<string> = new Set();
  selectedVolumes: Set<string> = new Set();

  private searchSubject = new Subject<string>();
  private subscription: Subscription = new Subscription();

  ngOnInit() {
    this.subscription = this.searchSubject.pipe(
      debounceTime(1000), // Chờ 1 giây sau khi ngừng gõ/chọn
      distinctUntilChanged() // Chỉ gọi nếu giá trị thay đổi
    ).subscribe(query => {
      this.filterChange.emit(query);
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onSearchText(event: Event) {
    this.searchText = (event.target as HTMLInputElement).value;
    this.triggerSearch();
  }

  toggleType(type: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) this.selectedTypes.add(type);
    else this.selectedTypes.delete(type);
    this.triggerSearch();
  }

  toggleVolume(volume: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) this.selectedVolumes.add(volume);
    else this.selectedVolumes.delete(volume);
    this.triggerSearch();
  }

  hasType(type: string) {
    return this.selectedTypes.has(type);
  }

  hasVolume(volume: string) {
    return this.selectedVolumes.has(volume);
  }

  clearFilters() {
    this.searchText = '';
    this.selectedTypes.clear();
    this.selectedVolumes.clear();
    this.triggerSearch();
  }

  private triggerSearch() {
    const queryParts = [
      this.searchText,
      ...Array.from(this.selectedTypes),
      ...Array.from(this.selectedVolumes)
    ];
    // Nối tất cả các từ khóa lại thành 1 chuỗi dài
    const query = queryParts.filter(p => p.trim() !== '').join(' ');
    this.searchSubject.next(query);
  }
}
