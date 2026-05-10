import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsCard } from '../../components/news-card/news-card';

interface NewsItem {
  title: string;
  summary: string;
  link: string;
  date: string;
  tag: string;
  imageUrl: string;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, NewsCard],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News implements OnInit {
  isLoading: boolean = true;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 1000);
  }
  newsList: NewsItem[] = [
    {
      title: 'Giá nhựa HDPE tăng mạnh trong quý I/2025 do chi phí dầu thô leo thang',
      summary: 'Thị trường nhựa HDPE ghi nhận mức tăng giá đáng kể trong quý đầu năm 2025, khi giá dầu thô Brent vượt mốc 90 USD/thùng. Các nhà sản xuất bao bì nhựa đang đối mặt với áp lực chi phí lớn, buộc phải điều chỉnh giá bán ra thị trường.',
      link: 'https://vneconomy.vn/gia-nhua-tang-manh.htm',
      date: '15/03/2025',
      tag: 'Thị trường',
      imageUrl: '',
    },
    {
      title: 'Ứng dụng nhựa HDPE trong ngành nông nghiệp: Xu hướng và triển vọng',
      summary: 'Nhựa HDPE (High-Density Polyethylene) ngày càng được ứng dụng rộng rãi trong nông nghiệp, từ ống tưới tiêu, thùng chứa hóa chất đến bể chứa nước. Độ bền cao, kháng hóa chất tốt là những ưu điểm khiến HDPE trở thành lựa chọn hàng đầu.',
      link: 'https://agritrade.com.vn/nhua-hdpe-nong-nghiep',
      date: '02/04/2025',
      tag: 'Công nghệ',
      imageUrl: '',
    },
    {
      title: 'Việt Nam nhập khẩu nhựa nguyên liệu HDPE tăng 18% trong năm 2024',
      summary: 'Theo số liệu từ Tổng cục Hải quan, kim ngạch nhập khẩu nhựa nguyên liệu HDPE của Việt Nam năm 2024 tăng 18% so với năm trước, phản ánh nhu cầu sản xuất bao bì, ống nhựa và các sản phẩm công nghiệp không ngừng mở rộng.',
      link: 'https://customs.gov.vn/nhap-khau-nhua-2024',
      date: '10/01/2025',
      tag: 'Xuất nhập khẩu',
      imageUrl: '',
    },
    {
      title: 'Vật tư nhựa tăng giá: Doanh nghiệp bao bì tìm cách thích nghi',
      summary: 'Trước tình trạng giá nguyên liệu nhựa HDPE và PP tăng liên tiếp, nhiều doanh nghiệp sản xuất bao bì trong nước đang chuyển hướng sang tìm kiếm nguồn cung thay thế hoặc tối ưu hóa quy trình sản xuất để giảm hao phí vật liệu.',
      link: 'https://baobivietnam.com.vn/vat-tu-tang-gia-2025',
      date: '22/02/2025',
      tag: 'Doanh nghiệp',
      imageUrl: '',
    },
    {
      title: 'Nhựa HDPE tái chế: Cơ hội kinh doanh và thách thức trong năm 2025',
      summary: 'Phong trào kinh tế tuần hoàn đang thúc đẩy nhu cầu sử dụng nhựa HDPE tái chế tại Việt Nam. Tuy nhiên, chất lượng không đồng đều và thiếu hụt nguồn cung ổn định vẫn là những rào cản lớn mà các doanh nghiệp phải vượt qua.',
      link: 'https://recyclingnews.vn/hdpe-tai-che-2025',
      date: '05/03/2025',
      tag: 'Tái chế',
      imageUrl: '',
    },
    {
      title: 'Dự báo xu hướng giá nhựa HDPE nửa cuối năm 2025',
      summary: 'Các chuyên gia phân tích thị trường dự báo giá nhựa HDPE sẽ tiếp tục biến động mạnh trong nửa cuối 2025, chịu ảnh hưởng từ chính sách thuế quan của Mỹ, nguồn cung từ Trung Đông và nhu cầu phục hồi tại các thị trường mới nổi Đông Nam Á.',
      link: 'https://plasticsindustry.vn/du-bao-gia-hdpe-2025',
      date: '18/04/2025',
      tag: 'Phân tích',
      imageUrl: '',
    },
  ];
}
