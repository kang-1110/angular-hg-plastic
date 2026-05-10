import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  @Input() avatarUrl: string = '';
  @Input() name: string = 'Nguyễn Văn A';
  @Input() gender: string = 'Nam';
  @Input() position: string = 'Nhân viên';
  @Input() phone: string = '';
  @Input() email: string = '';

  get initials(): string {
    return this.name
      .split(' ')
      .map(w => w[0])
      .slice(-2)
      .join('')
      .toUpperCase();
  }
}
