import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './job-detail.component.html',
  styleUrls: ['./job-detail.component.scss']
})
export class JobDetailComponent implements OnInit {
  job: any = null;
  currentUser: any = null;
  loading = false;
  error: string | null = null;
  
  // Image modal properties
  showImageModal = false;
  currentImageIndex = 0;

  constructor(
    public route: ActivatedRoute, // Made public for template access
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.loadJobDetail();
  }

  loadJobDetail() {
    const jobId = this.route.snapshot.paramMap.get('id');
    if (!jobId) {
      this.error = 'No job ID provided';
      return;
    }

    this.loading = true;
    
    // Simulate loading job detail - In real app, call API
    // For now, we'll use mock data based on the demo jobs we created
    setTimeout(() => {
      this.job = this.getMockJobDetail(jobId);
      this.loading = false;
    }, 500);
  }

  getMockJobDetail(jobId: string) {
    const mockJobs = [
      {
        ID: 1,
        title: "Thiết kế Logo và Branding",
        description: "Chúng tôi đang tìm kiếm một designer tài năng để tạo ra bộ nhận diện thương hiệu hoàn chỉnh cho startup công nghệ AI. Dự án này không chỉ bao gồm thiết kế logo mà còn cần xây dựng toàn bộ hệ thống visual identity, từ màu sắc, typography đến guidelines sử dụng. Startup chúng tôi chuyên về AI và machine learning, do đó cần một design approach hiện đại, tech-forward nhưng vẫn dễ tiếp cận với người dùng phổ thông.",
        category: "Design",
        location: "Remote",
        amount: 350,
        status: "open",
        creator_name: "Nguyễn Minh Tuấn - CEO TechVision",
        deadline: "2025-08-20",
        created_date: "2025-07-28",
        project_duration: "2-3 tuần",
        complexity: "Trung cấp",
        client_rating: 4.8,
        budget_type: "Fixed Price",
        applications_count: 12,
        requirements: [
          "Tối thiểu 3 năm kinh nghiệm thiết kế logo và branding",
          "Thành thạo Adobe Creative Suite (Illustrator, Photoshop, InDesign)",
          "Có portfolio mạnh về tech branding, startup identity",
          "Hiểu rõ về design trends trong lĩnh vực công nghệ",
          "Khả năng research và phân tích đối thủ cạnh tranh",
          "Communication skills tốt, làm việc remote hiệu quả",
          "Có kinh nghiệm làm việc với startup hoặc tech company"
        ],
        deliverables: [
          "Logo chính (primary logo) với nhiều variations",
          "Logo horizontal, vertical, và icon version",
          "Color palette và typography system",
          "Business card, letterhead, envelope design",
          "Brand guideline document đầy đủ (20+ pages)",
          "Social media assets (profile pictures, covers)",
          "Email signature template",
          "PowerPoint template cơ bản",
          "Source files đầy đủ (AI, EPS, SVG, PNG, JPG)",
          "License và usage rights documentation"
        ],
        skills_required: ["Adobe Illustrator", "Photoshop", "Brand Strategy", "Typography", "Color Theory"],
        project_highlights: [
          "Được làm việc với startup AI tiềm năng",
          "Cơ hội tham gia vào dự án từ giai đoạn đầu",
          "Portfolio case study chất lượng cao",
          "Môi trường startup năng động và sáng tạo"
        ],
        additional_info: {
          payment_schedule: "50% khi bắt đầu, 50% khi hoàn thành",
          revision_rounds: "3 lần chỉnh sửa miễn phí",
          communication_method: "Slack, Zoom meetings, Email",
          time_zone: "GMT+7 (Việt Nam)",
          preferred_experience: "Startup branding, Tech industry"
        }
      },
      {
        ID: 2,
        title: "Phát triển Website E-commerce",
        description: "Chúng tôi cần xây dựng một nền tảng e-commerce hoàn chỉnh để bán các sản phẩm handmade và nghệ thuật. Website cần có khả năng xử lý hàng nghìn sản phẩm, tích hợp đa dạng phương thức thanh toán, và hệ thống quản lý inventory thông minh. Đây là dự án dài hạn với potential để scale up thành marketplace lớn. Chúng tôi đang tìm kiếm một full-stack developer có kinh nghiệm về e-commerce để become tech lead của dự án này.",
        category: "Development",
        location: "Ho Chi Minh City (có thể remote)",
        amount: 1500,
        status: "open",
        creator_name: "Trần Thị Mai - Founder ArtMarket",
        deadline: "2025-09-15",
        created_date: "2025-07-25",
        project_duration: "6-8 tuần",
        complexity: "Nâng cao",
        client_rating: 4.9,
        budget_type: "Fixed Price",
        applications_count: 8,
        requirements: [
          "5+ năm kinh nghiệm full-stack development",
          "Expert level với ReactJS/NextJS và NodeJS/ExpressJS",
          "Có kinh nghiệm xây dựng e-commerce platform từ đầu",
          "Thành thạo payment gateway integration (Stripe, PayPal, VNPay)",
          "Database design và optimization (MySQL, PostgreSQL)",
          "RESTful API design và GraphQL",
          "Responsive design và mobile-first approach",
          "DevOps knowledge (Docker, AWS/GCP deployment)",
          "Security best practices cho e-commerce",
          "Performance optimization và caching strategies"
        ],
        deliverables: [
          "Complete e-commerce website với responsive design",
          "Admin dashboard với analytics và reporting",
          "Vendor/seller portal cho multi-vendor support",
          "Payment gateway integration (multiple methods)",
          "Advanced inventory management system",
          "Order management và shipping integration",
          "Customer review và rating system",
          "Email notification system",
          "SEO optimization và sitemap",
          "Complete source code với documentation",
          "Deployment guide và maintenance manual",
          "Basic training session cho admin team"
        ],
        skills_required: ["ReactJS", "NodeJS", "MySQL", "Payment Integration", "AWS", "Docker"],
        project_highlights: [
          "High-impact project với potential scaling",
          "Work với experienced founding team",
          "Equity/profit sharing discussions available",
          "Tham gia vào product strategy và tech decisions",
          "Cơ hội become long-term tech partner"
        ],
        additional_info: {
          payment_schedule: "30% upfront, 40% milestone, 30% completion",
          revision_rounds: "Unlimited revisions trong scope",
          communication_method: "Daily standups, Slack, Jira",
          time_zone: "GMT+7, flexible hours",
          preferred_experience: "E-commerce, Marketplace platforms"
        }
      },
      {
        ID: 3,
        title: "Viết Content Blog SEO",
        description: "Chúng tôi đang tìm kiếm một content writer chuyên nghiệp để tạo ra 20 bài blog chất lượng cao về technology trends và digital transformation. Mỗi bài viết cần từ 1500-2000 từ, được research kỹ lưỡng với data và insights mới nhất. Content này sẽ được sử dụng cho website công ty consulting hàng đầu về digital transformation, target audience là C-level executives và decision makers. Yêu cầu writer có background về technology và hiểu rõ về SEO best practices.",
        category: "Writing",
        location: "Remote",
        amount: 600,
        status: "open",
        creator_name: "Lê Văn Hùng - Marketing Director",
        deadline: "2025-08-30",
        created_date: "2025-07-26",
        project_duration: "4-5 tuần",
        complexity: "Trung cấp",
        client_rating: 4.7,
        budget_type: "Fixed Price",
        applications_count: 15,
        requirements: [
          "4+ năm kinh nghiệm content writing, đặc biệt về technology",
          "Proven track record về SEO content và organic traffic growth",
          "Hiểu rõ về digital transformation, AI, cloud computing",
          "Advanced research skills và ability to analyze technical data",
          "Experience viết cho B2B audience, đặc biệt C-level",
          "Thành thạo SEO tools (Ahrefs, SEMrush, Google Analytics)",
          "Native-level Vietnamese và business English",
          "Portfolio với case studies về traffic growth"
        ],
        deliverables: [
          "20 bài blog posts (1500-2000 từ mỗi bài)",
          "Keyword research report cho từng bài viết",
          "SEO optimization checklist và implementation",
          "Meta descriptions và title tags tối ưu",
          "Internal linking strategy document",
          "Content calendar với publishing schedule",
          "Social media snippets cho content promotion",
          "Email newsletter adaptations",
          "Performance tracking setup với Google Analytics",
          "Content style guide cho future content",
          "Competitor analysis report",
          "Content audit và recommendations"
        ],
        skills_required: ["SEO Writing", "Content Strategy", "Technology Research", "Analytics", "B2B Marketing"],
        project_highlights: [
          "High-visibility content cho industry leaders",
          "Tham gia vào content strategy của top consulting firm",
          "Byline opportunities và personal branding",
          "Access to exclusive industry insights và data",
          "Potential cho long-term content partnership"
        ],
        additional_info: {
          payment_schedule: "25% per 5 articles completed",
          revision_rounds: "2 rounds of revisions per article",
          communication_method: "Weekly check-ins, Google Docs collaboration",
          time_zone: "Flexible, prefer GMT+7 overlap",
          preferred_experience: "B2B content, Technology writing"
        }
      },
      {
        ID: 4,
        title: "Video Marketing Campaign",
        description: "Chúng tôi cần sản xuất một series 5 video marketing chuyên nghiệp để launch sản phẩm fintech mới. Mỗi video dài 45-90 giây, target different customer segments và channels (social media, website, email marketing). Video cần có storytelling mạnh, visually appealing, và clear call-to-action. Đây là campaign lớn với budget marketing substantial, video sẽ được promoted across all digital channels. Cần video producer có experience về fintech/financial services marketing.",
        category: "Video",
        location: "Hanoi (có thể remote cho post-production)",
        amount: 800,
        status: "open",
        creator_name: "Phạm Thị Linh - CMO FinanceNext",
        deadline: "2025-09-01",
        created_date: "2025-07-27",
        project_duration: "3-4 tuần",
        complexity: "Nâng cao",
        client_rating: 4.6,
        budget_type: "Fixed Price",
        applications_count: 6,
        requirements: [
          "5+ năm kinh nghiệm video production và marketing",
          "Portfolio mạnh về commercial/advertising videos",
          "Expert level Adobe Premiere Pro, After Effects, DaVinci Resolve",
          "Kinh nghiệm làm việc với fintech hoặc financial services",
          "Understanding về marketing funnels và customer psychology",
          "Có team hoặc network cho filming (nếu cần)",
          "Motion graphics và animation skills",
          "Color grading và audio post-production skills",
          "Project management và ability to meet tight deadlines"
        ],
        deliverables: [
          "5 video marketing hoàn chỉnh (45-90s mỗi video)",
          "Storyboard và script cho từng video",
          "Multiple format exports (16:9, 9:16, 1:1 cho social)",
          "Custom thumbnails và preview images",
          "Behind-the-scenes footage và bloopers",
          "Motion graphics templates cho future use",
          "Sound design và background music licensing",
          "Video optimization cho different platforms",
          "Usage rights documentation và licensing",
          "Raw footage và project files handover",
          "Video performance tracking setup",
          "Basic video advertising strategy recommendations"
        ],
        skills_required: ["Video Production", "After Effects", "Premiere Pro", "Motion Graphics", "Marketing Psychology"],
        project_highlights: [
          "High-budget campaign với significant reach",
          "Collaborate với top-tier fintech startup",
          "Videos sẽ được featured trong major marketing campaign",
          "Award-winning creative team environment",
          "Potential cho ongoing video marketing partnerships"
        ],
        additional_info: {
          payment_schedule: "40% pre-production, 40% filming, 20% delivery",
          revision_rounds: "3 rounds of revisions included",
          communication_method: "In-person meetings, Slack, Frame.io reviews",
          time_zone: "GMT+7, business hours preferred",
          preferred_experience: "Fintech marketing, Commercial production"
        }
      },
      {
        ID: 5,
        title: "Digital Marketing Strategy",
        description: "Chúng tôi đang tìm kiếm một digital marketing strategist để xây dựng và execute comprehensive marketing plan cho SaaS product mới. Scope bao gồm market research, competitor analysis, multi-channel marketing strategy, và hands-on campaign management. Budget marketing available là $50k/month, cần người có kinh nghiệm scale SaaS từ 0 to $1M ARR. Đây là strategic role với high impact on company growth và potential equity discussion.",
        category: "Marketing",
        location: "Remote",
        amount: 1200,
        status: "open",
        creator_name: "Ngô Minh Đức - Co-founder SaaSViet",
        deadline: "2025-09-10",
        created_date: "2025-07-24",
        project_duration: "8-10 tuần (với potential extension)",
        complexity: "Chuyên gia",
        client_rating: 4.9,
        budget_type: "Fixed + Performance Bonus",
        applications_count: 4,
        requirements: [
          "7+ năm kinh nghiệm digital marketing, focus on SaaS",
          "Proven track record scaling SaaS products to $1M+ ARR",
          "Expert level Google Ads, Facebook Ads, LinkedIn Ads",
          "Advanced analytics và data-driven decision making",
          "Experience với marketing automation (HubSpot, Marketo)",
          "Content marketing strategy và execution",
          "SEO/SEM expertise với enterprise-level campaigns",
          "A/B testing và conversion optimization expertise",
          "Team leadership và vendor management experience",
          "Strong understanding of SaaS metrics (CAC, LTV, churn)"
        ],
        deliverables: [
          "Comprehensive digital marketing strategy document",
          "Detailed competitor analysis và market positioning",
          "Multi-channel campaign setup và optimization",
          "Marketing automation workflows và lead nurturing",
          "Content marketing calendar và asset creation plan",
          "Paid advertising campaigns across all major platforms",
          "SEO strategy và technical implementation roadmap",
          "Analytics dashboard setup với custom reporting",
          "Marketing budget allocation và ROI projections",
          "Team hiring recommendations và org structure",
          "Weekly performance reports với actionable insights",
          "Growth hacking experiments và innovation pipeline"
        ],
        skills_required: ["Google Ads", "Facebook Ads", "Marketing Automation", "Analytics", "SaaS Growth"],
        project_highlights: [
          "Strategic role với high company impact",
          "Work directly với founding team",
          "Equity/performance bonus opportunities",
          "Access to substantial marketing budget",
          "Potential cho long-term CMO or advisor role"
        ],
        additional_info: {
          payment_schedule: "Monthly milestones + performance bonuses",
          revision_rounds: "Continuous optimization và iteration",
          communication_method: "Weekly strategy calls, Slack, analytics dashboards",
          time_zone: "Flexible, prefer some GMT+7 overlap",
          preferred_experience: "SaaS marketing, B2B growth"
        }
      },
      {
        ID: 6,
        title: "Mobile App Development",
        description: "Chúng tôi cần develop một mobile app cho healthcare platform, serving both patients và healthcare providers. App cần có real-time features (chat, video call), secure data handling (HIPAA compliance), và integration với existing backend systems. Target là launch MVP trong 3 tháng và scale to 100k+ users. Đây là critical project cho company expansion into mobile space, cần senior mobile developer có experience về healthcare apps.",
        category: "Development",
        location: "Remote",
        amount: 2000,
        status: "open",
        creator_name: "Dr. Nguyễn Thị Hương - CTO HealthTech Pro",
        deadline: "2025-10-01",
        created_date: "2025-07-23",
        project_duration: "10-12 tuần",
        complexity: "Chuyên gia",
        client_rating: 4.8,
        budget_type: "Fixed + Equity Options",
        applications_count: 3,
        requirements: [
          "8+ năm mobile app development (iOS + Android)",
          "Expert level Flutter/React Native + native development",
          "Healthcare app experience với compliance requirements",
          "Real-time communication features (WebRTC, Socket.io)",
          "Security best practices và data encryption",
          "API integration và microservices architecture",
          "App store optimization và publishing process",
          "Performance optimization cho apps với large user base",
          "CI/CD pipeline setup cho mobile deployment",
          "Leadership experience managing mobile development team"
        ],
        deliverables: [
          "Cross-platform mobile app (iOS + Android)",
          "Complete source code với comprehensive documentation",
          "API integration với existing healthcare backend",
          "Real-time chat và video calling functionality",
          "Secure authentication và data handling",
          "Push notification system implementation",
          "Offline mode và data synchronization",
          "App store ready builds với metadata",
          "Security audit report và compliance documentation",
          "Performance testing results và optimization",
          "User manual và admin training materials",
          "Maintenance guide và future development roadmap"
        ],
        skills_required: ["Flutter", "React Native", "iOS Native", "Android Native", "Healthcare Compliance"],
        project_highlights: [
          "Impact millions of healthcare interactions",
          "Work với experienced medical professionals",
          "Cutting-edge healthtech với AI integration",
          "Potential equity participation trong growing startup",
          "Long-term technical leadership opportunities"
        ],
        additional_info: {
          payment_schedule: "25% per major milestone completion",
          revision_rounds: "Agile development với continuous feedback",
          communication_method: "Daily standups, Sprint reviews, Jira",
          time_zone: "GMT+7 core hours, flexible schedule",
          preferred_experience: "Healthcare apps, HIPAA compliance"
        }
      },
      {
        ID: 7,
        title: "Data Analysis & Visualization",
        description: "Chúng tôi có database khổng lồ (5+ TB) về customer behavior và sales data cần được analyzed để drive strategic business decisions. Cần build comprehensive analytics dashboard, identify key trends, và create predictive models for revenue forecasting. Data covers 3 năm operations với 500k+ customers. Đây là high-impact project sẽ shape company strategy cho 3 năm tới, cần senior data scientist có experience về business intelligence.",
        category: "Data",
        location: "Remote",
        amount: 900,
        status: "open",
        creator_name: "Võ Thành Long - VP of Analytics",
        deadline: "2025-08-25",
        created_date: "2025-07-26",
        project_duration: "4-6 tuần",
        complexity: "Chuyên gia",
        client_rating: 4.7,
        budget_type: "Fixed + Performance Incentives",
        applications_count: 7,
        requirements: [
          "6+ năm data science và business intelligence experience",
          "Expert level SQL, Python/R, và statistical analysis",
          "Advanced Power BI/Tableau với custom visualizations",
          "Machine learning và predictive modeling expertise",
          "Big data tools experience (Spark, Hadoop, cloud platforms)",
          "Business acumen và ability to translate data to insights",
          "Data storytelling và executive presentation skills",
          "ETL pipeline design và data warehouse architecture",
          "Experience với e-commerce/retail data analysis"
        ],
        deliverables: [
          "Interactive Power BI dashboard với real-time updates",
          "Comprehensive data analysis report (50+ pages)",
          "Customer segmentation analysis với actionable insights",
          "Revenue forecasting models với accuracy metrics",
          "Market trend analysis và competitive positioning",
          "Automated reporting system với scheduled updates",
          "Data quality assessment và improvement recommendations",
          "Predictive analytics models cho customer lifetime value",
          "Executive summary với strategic recommendations",
          "Training sessions cho internal team (3 sessions)",
          "Data governance framework và best practices guide",
          "Documentation cho model maintenance và updates"
        ],
        skills_required: ["Python", "SQL", "Power BI", "Machine Learning", "Statistical Analysis"],
        project_highlights: [
          "Work với enterprise-scale dataset",
          "Direct impact on multi-million dollar decisions",
          "Collaborate với C-suite executives",
          "Cutting-edge analytics với AI/ML integration",
          "Build foundation cho company's data-driven culture"
        ],
        additional_info: {
          payment_schedule: "40% data access, 40% analysis, 20% delivery",
          revision_rounds: "Iterative development với stakeholder feedback",
          communication_method: "Bi-weekly presentations, Slack, Jupyter notebooks",
          time_zone: "GMT+7 business hours preferred",
          preferred_experience: "E-commerce analytics, Customer behavior analysis"
        }
      }
    ];

    return mockJobs.find(job => job.ID.toString() === jobId) || null;
  }

  acceptJob() {
    if (!this.job) return;
    
    // Simulate API call
    alert(`Accepting job: ${this.job.title}`);
    // In real app: call this.authService.acceptJob(this.job.ID)
  }

  goBackToHome() {
    this.router.navigate(['/dashboard']);
  }

  getJobImage(category: string): string {
    const imageMap: { [key: string]: string } = {
      'Design': 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=300&fit=crop',
      'Development': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=300&fit=crop',
      'Writing': 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=300&fit=crop',
      'Video': 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=300&fit=crop',
      'Marketing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop',
      'Data': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop'
    };
    
    return imageMap[category] || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=300&fit=crop';
  }

  getVietnameseCategory(category: string): string {
    switch (category) {
      case 'Design': return 'Thiết kế';
      case 'Development': return 'Lập trình';
      case 'Writing': return 'Viết lách';
      case 'Video': return 'Video & Multimedia';
      case 'Marketing': return 'Marketing';
      case 'Data': return 'Phân tích dữ liệu';
      default: return 'Khác';
    }
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'Design': return '🎨';
      case 'Development': return '💻';
      case 'Writing': return '✍️';
      case 'Video': return '🎬';
      case 'Marketing': return '📈';
      case 'Data': return '📊';
      default: return '💼';
    }
  }

  getFormattedDate(): string {
    const date = new Date();
    return date.toLocaleDateString('vi-VN');
  }

  getEstimatedTime(): string {
    if (!this.job) return 'Chưa xác định';
    const amount = this.job.amount;
    if (amount < 500) return '1-2 tuần';
    if (amount < 1000) return '2-4 tuần';
    if (amount < 1500) return '1-2 tháng';
    return '2-3 tháng';
  }

  getProjectType(): string {
    if (!this.job) return 'Cơ bản';
    const amount = this.job.amount;
    if (amount < 500) return 'nhỏ';
    if (amount < 1000) return 'vừa';
    return 'lớn';
  }

  getDifficultyLevel(): string {
    if (!this.job) return 'Cơ bản';
    const category = this.job.category;
    const amount = this.job.amount;
    
    if (category === 'Development' && amount > 1000) return 'Nâng cao';
    if (category === 'Design' && amount > 500) return 'Trung cấp';
    if (amount > 1200) return 'Nâng cao';
    if (amount > 600) return 'Trung cấp';
    return 'Cơ bản';
  }

  getTeamSize(): string {
    if (!this.job) return '1 người';
    const amount = this.job.amount;
    if (amount > 1500) return 'Team 2-3 người';
    if (amount > 800) return '1-2 người';
    return '1 người';
  }

  getSkillTags(): string[] {
    if (!this.job) return [];
    
    switch (this.job.category) {
      case 'Design':
        return ['Adobe Creative Suite', 'UI/UX', 'Branding', 'Typography'];
      case 'Development':
        return ['JavaScript', 'React/Angular', 'Node.js', 'Database'];
      case 'Writing':
        return ['SEO', 'Content Strategy', 'Research', 'Copywriting'];
      case 'Video':
        return ['Video Editing', 'Motion Graphics', 'Adobe Premiere', 'After Effects'];
      case 'Marketing':
        return ['Digital Marketing', 'Google Ads', 'Facebook Ads', 'Analytics'];
      case 'Data':
        return ['SQL', 'Power BI', 'Data Analysis', 'Statistics'];
      default:
        return ['Microsoft Office', 'Communication', 'Time Management'];
    }
  }

  getPaymentMethod(): string {
    return 'Thanh toán qua hệ thống';
  }

  getTimeframe(): string {
    return this.getEstimatedTime();
  }

  getContractType(): string {
    if (!this.job) return 'Freelance';
    return this.job.amount > 1000 ? 'Dự án dài hạn' : 'Freelance';
  }

  getCommunicationMethod(): string {
    return 'Chat, Email, Video call';
  }

  getRevisionCount(): string {
    return '2-3 lần chỉnh sửa miễn phí';
  }

  getRequiredRating(): string {
    return '4.0⭐ trở lên';
  }

  contactEmployer(): void {
    if (!this.job) return;
    alert(`Liên hệ với ${this.job.creator_name} về công việc: ${this.job.title}`);
    // In real app: open chat or contact form
  }

  editJob(): void {
    if (!this.job) return;
    alert(`Chỉnh sửa công việc: ${this.job.title}`);
    // In real app: navigate to edit form
  }

  getJobId(): string {
    return this.route.snapshot.paramMap.get('id') || 'unknown';
  }

  // Image modal methods
  openImageModal(index: number): void {
    this.currentImageIndex = index;
    this.showImageModal = true;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeImageModal(): void {
    this.showImageModal = false;
    this.currentImageIndex = 0;
    document.body.style.overflow = 'auto'; // Restore scrolling
  }

  previousImage(): void {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
    }
  }

  nextImage(): void {
    if (this.job?.images && this.currentImageIndex < this.job.images.length - 1) {
      this.currentImageIndex++;
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'open': return 'status-open';
      case 'in_progress': return 'status-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getVietnameseStatus(status: string): string {
    switch (status) {
      case 'open': return 'Đang mở';
      case 'in_progress': return 'Đang thực hiện';
      case 'completed': return 'Hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  }
}
