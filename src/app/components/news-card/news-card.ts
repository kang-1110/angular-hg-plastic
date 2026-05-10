import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-card.html',
  styleUrl: './news-card.css',
})
export class NewsCard {
  @Input() imageUrl: string = '';
  @Input() title: string = '';
  @Input() summary: string = '';
  @Input() link: string = '#';
  @Input() date: string = '';
  @Input() tag: string = 'Tin tức';
}
