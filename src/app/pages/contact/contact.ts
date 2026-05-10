import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCard } from '../../components/user-card/user-card';

interface Staff {
  name: string;
  gender: string;
  position: string;
  phone: string;
  email: string;
  avatarUrl: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, UserCard],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  isLoading: boolean = true;

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 1000);
  }

  staffList: Staff[] = [
    {
      name: 'Hồ Văn Quý',
      gender: 'Nam',
      position: 'Giám đốc',
      phone: '0932 003 009',
      email: 'hovanquy003009@gmail.com',
      avatarUrl: '',
    },
    {
      name: 'Bùi Đức Trung',
      gender: 'Nam',
      position: 'Nhân viên bán hàng',
      phone: '0967 650 195',
      email: 'hgplastic20@gmail.com',
      avatarUrl: '',
    },
    {
      name: 'Nguyễn Hải Sơn',
      gender: 'Nam',
      position: 'Nhân viên bán hàng',
      phone: '000 0000 000',
      email: 'https://www.facebook.com/sonnguyen339',
      avatarUrl: '',
    },
  ];
}
