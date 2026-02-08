import { useState, useEffect } from 'react';
import {
  Rocket,
  CheckCircle,
  Globe,
  Zap,
  ArrowRight,
  Sparkles,
  Target,
  PenTool,
  Library,
  Timer,
  TrendingUp,
  Map,
  BookOpen,
  ChevronDown,
  Users,
  Play
} from 'lucide-react';

// --- Types & Constants ---

const TOOL_URL = 'https://giasu-ieltswriting.vercel.app/';

const CONTENT = {
  vi: {
    nav: {
      features: 'Tính năng',
      howItWorks: 'Bắt đầu',
      pricing: 'Đối tượng',
      faq: 'Hỏi đáp',
      login: 'Đăng nhập',
      signup: 'Luyện tập ngay',
    },
    hero: {
      badge: '✨ Hỗ trợ bởi Google Gemini AI - Công nghệ 2026',
      title: 'IELTS WRITING',
      titleHighlight: 'AI TOOL',
      subtitle2: 'Band 5 ➔ Band 7+ Trong 30 Ngày',
      subtitle: 'Công cụ luyện viết thông minh #1 Việt Nam. Chấm điểm 4 tiêu chí, tạo bài mẫu chuẩn level và lộ trình cá nhân hóa cho học sinh giỏi.',
      cta: 'Bắt đầu miễn phí',
      ctaDemo: 'Xem Demo',
      stats: [
        { value: '30s', label: 'Tốc độ chấm bài' },
        { value: '4 Tiêu chí', label: 'Chuẩn Cambridge' },
        { value: '100%', label: 'Bảo mật dữ liệu' },
      ]
    },
    universes: {
      title: '6 Tính Năng Đột Phá',
      subtitle: 'Hệ sinh thái toàn diện giúp bạn bứt phá giới hạn ngôn ngữ.',
      items: [
        { title: 'AI Chấm Điểm 4 Tiêu Chí', desc: 'Biết chính xác điểm số & điểm yếu theo chuẩn IELTS (Task Response, Coherence, Lexical, Grammar).', icon: 'Target' },
        { title: 'AI Viết Bài Mẫu Theo Level', desc: 'Tạo bài mẫu từ Band 4.0 đến 9.0 (Native) dựa trên đề bài của bạn để học cấu trúc.', icon: 'PenTool' },
        { title: 'Thư Viện 500+ Từ Vựng', desc: 'Kho từ vựng chuyên sâu (Trend, Map, Process) phân loại theo Band 5-9.', icon: 'Library' },
        { title: 'Luyện Tập Có Hẹn Giờ', desc: 'Mô phỏng áp lực phòng thi thật (20p Task 1, 40p Task 2) với bộ đếm real-time.', icon: 'Timer' },
        { title: 'Theo Dõi Tiến Độ', desc: 'Lưu lịch sử bài viết, biểu đồ sự tiến bộ và phân tích xu hướng điểm số.', icon: 'TrendingUp' },
        { title: 'Lộ Trình Cá Nhân Hóa', desc: 'Gợi ý bài tập và kế hoạch học tập dựa trên điểm yếu cụ thể của bạn.', icon: 'Map' },
      ]
    },
    how: {
      title: 'Bắt Đầu Trong 3 Bước',
      subtitle: 'Đơn giản, không cần kiến thức kỹ thuật.',
      steps: [
        { num: '01', title: 'Lấy API Key Miễn Phí', desc: 'Truy cập Google AI Studio để lấy key (Free tier 60 requests/phút).' },
        { num: '02', title: 'Cấu Hình Tool', desc: 'Dán API key vào cài đặt và chọn model AI (Flash/Pro).' },
        { num: '03', title: 'Bắt Đầu Luyện Tập', desc: 'Viết bài, nhận feedback tức thì và cải thiện điểm số.' },
      ]
    },
    pricing: {
      title: 'Giải Pháp Cho Mọi Đối Tượng',
      subtitle: 'Công cụ lý tưởng cho tự học và ôn luyện đội tuyển.',
      plans: [
        { name: 'Người Tự Học', price: 'Miễn Phí', features: ['Sử dụng API Key cá nhân', 'Chấm điểm không giới hạn', 'Truy cập thư viện từ vựng', 'Lưu lịch sử trên trình duyệt'], recommended: false },
        { name: 'Học Sinh Giỏi (9 & 12)', price: 'Đề Xuất', features: ['Lộ trình Intensive 8-12 tuần', 'Nâng trình viết lên C1-C2', 'Luyện các dạng đề khó', 'So sánh bài viết cũ/mới'], recommended: true },
        { name: 'Giáo Viên / Đội Tuyển', price: 'Tối Ưu', features: ['Tiết kiệm 80% thời gian chấm', 'Giao bài tập về nhà', 'Theo dõi tiến độ học sinh', 'Feedback chất lượng cao'], recommended: false },
      ],
      cta: 'Tham Gia Ngay',
      ctaSecondary: 'Xem Chi Tiết'
    },
    faq: {
      title: 'Câu Hỏi Thường Gặp',
      items: [
        { q: 'Tool có thực sự miễn phí không?', a: 'CÓ! Tool hoàn toàn miễn phí. Bạn chỉ cần sử dụng API key của Google (gói miễn phí cho phép 60 yêu cầu/phút - quá đủ cho nhu cầu cá nhân).' },
        { q: 'Điểm chấm có chính xác không?', a: 'AI được huấn luyện theo đúng tiêu chí chấm thi IELTS. Sai số thường chỉ khoảng ±0.5 band so với giám khảo thực tế.' },
        { q: 'Dữ liệu của tôi có an toàn không?', a: 'Tuyệt đối an toàn! Tất cả dữ liệu bài làm và API Key chỉ được lưu trên trình duyệt của bạn, không hề được gửi về máy chủ của chúng tôi.' },
        { q: 'Có phù hợp cho HSG cấp 2, 3 không?', a: 'RẤT PHÙ HỢP! Tool hỗ trợ từ level A2 (Band 4.0) đến C2 (Band 9.0), đặc biệt hữu ích cho các bạn ôn thi HSG Tỉnh/Quốc gia cần nâng band nhanh.' },
      ]
    },
    footer: {
      about: 'IELTS Writing AI Tool - Giải pháp luyện viết thông minh, tiết kiệm và hiệu quả hàng đầu Việt Nam.',
      contact: 'Powered by Google Gemini AI',
      copyright: '© 2026 EZtool4teach. Phiên bản 1.0.0.'
    }
  },
  en: {
    nav: { features: 'Features', howItWorks: 'Get Started', pricing: 'For Whom', faq: 'FAQ', login: 'Login', signup: 'Start Practice' },
    hero: {
      badge: '✨ Powered by Google Gemini AI - 2026 Tech',
      title: 'IELTS WRITING',
      titleHighlight: 'AI TOOL',
      subtitle2: 'Band 5 ➔ Band 7+ In 30 Days',
      subtitle: '#1 Smart Writing Tool in Vietnam. 4-criteria grading, level-based samples, and personalized roadmap for elite students.',
      cta: 'Start for Free',
      ctaDemo: 'Watch Demo',
      stats: [{ value: '30s', label: 'Grading Speed' }, { value: '4 Criteria', label: 'Cambridge Std' }, { value: '100%', label: 'Data Privacy' }]
    },
    universes: {
      title: '6 Breakthrough Features',
      subtitle: 'Comprehensive ecosystem to break your language limits.',
      items: [
        { title: 'AI Grading (4 Criteria)', desc: 'Accurate scoring & weakness analysis based on IELTS standards.', icon: 'Target' },
        { title: 'Level-based Samples', desc: 'Generate samples from Band 4.0 to 9.0 based on your topic.', icon: 'PenTool' },
        { title: '500+ Vocab Library', desc: 'Specialized vocabulary categorized by Band 5-9.', icon: 'Library' },
        { title: 'Timed Practice', desc: 'Simulate real exam pressure with real-time counter.', icon: 'Timer' },
        { title: 'Progress Tracking', desc: 'Save essay history and score trend analysis.', icon: 'TrendingUp' },
        { title: 'Personalized Roadmap', desc: 'Study plans based on your specific weaknesses.', icon: 'Map' },
      ]
    },
    how: {
      title: 'Start in 3 Steps',
      subtitle: 'Simple, no technical knowledge required.',
      steps: [
        { num: '01', title: 'Get Free API Key', desc: 'Visit Google AI Studio to get a key.' },
        { num: '02', title: 'Configure Tool', desc: 'Paste API key and select AI model.' },
        { num: '03', title: 'Start Practicing', desc: 'Write essays and get instant feedback.' },
      ]
    },
    pricing: {
      title: 'Solutions For Everyone',
      subtitle: 'Ideal tool for self-study and team training.',
      plans: [
        { name: 'Self-Learner', price: 'Free', features: ['Personal API Key', 'Unlimited grading', 'Vocab library access', 'Browser-based history'], recommended: false },
        { name: 'Elite Students', price: 'Recommended', features: ['8-12 week intensive', 'Reach C1-C2 level', 'Hard topics practice', 'Essay comparison'], recommended: true },
        { name: 'Teachers / Teams', price: 'Optimized', features: ['Save 80% grading time', 'Assign homework', 'Track progress', 'Quality feedback'], recommended: false },
      ],
      cta: 'Join Now',
      ctaSecondary: 'Learn More'
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { q: 'Is it really free?', a: 'YES! The tool is completely free. You just need a Google API key.' },
        { q: 'Is the grading accurate?', a: 'AI is trained on official IELTS criteria. Margin of error is ±0.5 band.' },
        { q: 'Is my data safe?', a: 'Absolutely! All data is stored locally on your browser.' },
        { q: 'Suitable for students?', a: 'Very suitable! Supports A2 to C2 levels.' },
      ]
    },
    footer: {
      about: 'IELTS Writing AI Tool - The leading smart writing practice solution.',
      contact: 'Powered by Google Gemini AI',
      copyright: '© 2026 EZtool4teach. Version 1.0.0.'
    }
  }
};

// Icon mapping
const IconMap = {
  Target: Target,
  PenTool: PenTool,
  Library: Library,
  Timer: Timer,
  TrendingUp: TrendingUp,
  Map: Map
};

// --- Components ---

const Navbar = ({ lang, setLang, t }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-purple-500/20 py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href={TOOL_URL} className="flex items-center gap-3 font-bold text-2xl tracking-tighter cursor-pointer group">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 via-amber-500 to-purple-600 rounded-xl flex items-center justify-center text-black shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all duration-300 group-hover:scale-110">
            <Rocket size={22} className="group-hover:-rotate-12 transition-transform" />
          </div>
          <span className="text-white text-xl">IELTS<span className="text-gradient-premium">AI</span></span>
        </a>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
          {['features', 'howItWorks', 'pricing', 'faq'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="cyber-line hover:text-white transition-colors py-2">
              {t.nav[item]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wider border border-purple-500/30 px-4 py-2 rounded-xl hover:bg-purple-500/10 hover:border-purple-500/50"
          >
            <Globe size={14} />
            {lang.toUpperCase()}
          </button>
          <a href={TOOL_URL} className="hidden md:block px-6 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold border border-transparent hover:border-white/10">
            {t.nav.login}
          </a>
          <a href={TOOL_URL} className="btn-primary text-sm py-2.5 px-6 rounded-xl flex items-center gap-2">
            {t.nav.signup}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ t }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Cyberpunk Background Effects */}
      <div className="absolute inset-0 grid-bg"></div>
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-card border-purple-500/30 text-sm font-semibold text-purple-300 shadow-lg shadow-purple-500/10 neon-flicker">
            <Sparkles size={16} className="text-amber-400" />
            {t.hero.badge}
          </div>

          {/* Main Title */}
          <h1 className="hero-title text-5xl md:text-7xl font-black leading-[1.05] tracking-tight">
            <span className="text-white">{t.hero.title}</span>
            <br />
            <span className="text-gradient-premium text-6xl md:text-8xl">
              {t.hero.titleHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <div className="space-y-4">
            <p className="text-2xl md:text-3xl font-bold text-gradient-cyber">
              {t.hero.subtitle2}
            </p>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed font-light border-l-2 border-purple-500/50 pl-6">
              {t.hero.subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href={TOOL_URL}
              className="btn-primary text-lg py-4 px-8 rounded-2xl flex items-center justify-center gap-3 group"
            >
              {t.hero.cta}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={TOOL_URL}
              className="btn-secondary text-lg py-4 px-8 rounded-2xl flex items-center justify-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                <Play size={18} fill="currentColor" className="text-purple-400 ml-0.5" />
              </div>
              {t.hero.ctaDemo}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            {t.hero.stats.map((stat, idx) => (
              <div key={idx} className="group cursor-default">
                <div className="text-3xl md:text-4xl font-black text-white mb-2 group-hover:text-gradient-gold transition-all">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Glassmorphism Card */}
        <div className="relative hidden lg:block">
          <div className="relative w-full aspect-square float-animation">
            {/* Main Card */}
            <div className="absolute inset-0 glass-card rounded-[2rem] p-8 shadow-2xl shadow-purple-500/10 overflow-hidden pulse-glow">
              {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-amber-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-[60px]"></div>

              <div className="h-full flex flex-col relative z-10">
                {/* Window Controls */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] text-purple-300 font-mono tracking-wider">
                    IELTS_AI_MODE: ACTIVE
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 font-mono text-sm flex-1">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 text-gray-400">
                    <div className="flex items-center gap-2 mb-3 text-xs text-purple-400 font-bold uppercase tracking-wider">
                      <Users size={12} /> Student Input
                    </div>
                    <span className="text-gray-300">"The chart show increase in pollution..."</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-purple-500/5 border border-amber-500/20 text-gray-200 relative">
                    <div className="absolute -left-1 top-8 w-1.5 h-10 bg-gradient-to-b from-amber-500 to-purple-500 rounded-r-full"></div>
                    <div className="flex items-center gap-2 mb-3 text-xs text-amber-400 font-bold uppercase tracking-wider">
                      <Zap size={12} /> AI Upgrade (Band 7.5+)
                    </div>
                    <span className="text-amber-100">
                      "The graph <span className="text-amber-400 underline decoration-dotted decoration-amber-500/50 underline-offset-4">illustrates a significant upward trend</span> in pollution levels..."
                    </span>
                  </div>
                </div>

                {/* Score */}
                <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Predicted Score</div>
                    <div className="text-4xl font-black text-white">
                      7.5 <span className="text-lg font-normal text-gray-500">/ 9.0</span>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-full border-2 border-green-500/50 flex items-center justify-center text-green-400 bg-green-500/10">
                    <CheckCircle size={24} />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -right-8 top-20 p-5 glass-card-gold rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/20 rounded-xl text-green-400">
                  <BookOpen size={24} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Vocab</div>
                  <div className="font-bold text-white text-lg">C1 Level</div>
                </div>
              </div>
            </div>

            <div className="absolute -left-8 bottom-32 p-5 glass-card rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-xl text-cyan-400">
                  <Timer size={24} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Time</div>
                  <div className="font-bold text-white text-lg">18:45</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = ({ t }) => {
  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            {t.universes.title}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            {t.universes.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.universes.items.map((item, idx) => {
            const IconComponent = IconMap[item.icon];
            return (
              <div
                key={idx}
                className="group glass-card p-8 rounded-[2rem] hover:border-purple-500/30 transition-all duration-500 relative overflow-hidden card-hover-lift neon-border"
              >
                {/* Hover Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/0 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-all duration-500"></div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-amber-500/10 border border-purple-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 group-hover:border-amber-500/50 group-hover:shadow-lg group-hover:shadow-amber-500/20 transition-all duration-300 relative z-10 icon-glow">
                  <IconComponent size={28} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 relative z-10 group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light relative z-10 group-hover:text-gray-300 text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = ({ t }) => {
  return (
    <section id="howitworks" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>
      <div className="absolute inset-0 grid-bg opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            {t.how.title}
          </h2>
          <p className="text-gray-400 text-lg font-light">
            {t.how.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-purple-500/50 via-amber-500/50 to-cyan-500/50"></div>

          {t.how.steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center group">
              <div className="w-40 h-40 rounded-full glass-card border-purple-500/30 shadow-[0_0_0_8px_rgba(168,85,247,0.05)] flex items-center justify-center z-10 mb-8 group-hover:scale-110 group-hover:border-amber-500/50 transition-all duration-500 pulse-glow">
                <span className="text-5xl font-black text-gradient-premium">
                  {step.num}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-gray-400 max-w-xs font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = ({ t }) => {
  return (
    <section id="pricing" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            {t.pricing.title}
          </h2>
          <p className="text-gray-400 text-lg font-light">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {t.pricing.plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative p-10 rounded-[2.5rem] border flex flex-col transition-all duration-500 ${plan.recommended
                ? 'glass-card-gold border-amber-500/50 shadow-2xl shadow-amber-500/10 scale-105 z-10'
                : 'glass-card border-white/10 hover:border-purple-500/30 card-hover-lift'}`}
            >
              {plan.recommended && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-purple-600 text-black text-xs font-black uppercase tracking-widest shadow-lg shadow-amber-500/40">
                  🔥 Khuyên Dùng
                </div>
              )}

              <div className="mb-8">
                <h3 className={`text-xl font-medium mb-3 ${plan.recommended ? 'text-amber-400' : 'text-gray-400'}`}>
                  {plan.name}
                </h3>
                <div className={`text-4xl font-black ${plan.recommended ? 'text-gradient-gold' : 'text-white'}`}>
                  {plan.price}
                </div>
              </div>

              <ul className="space-y-5 mb-10 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-4 text-sm text-gray-300">
                    <div className={`mt-0.5 rounded-full p-1 ${plan.recommended ? 'bg-amber-500 text-black' : 'bg-purple-500/20 text-purple-400'}`}>
                      <CheckCircle size={12} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={TOOL_URL}
                className={`block w-full text-center py-4 rounded-2xl font-bold tracking-wide transition-all duration-300 ${plan.recommended
                  ? 'btn-primary'
                  : 'btn-secondary'}`}
              >
                {plan.recommended ? t.pricing.cta : t.pricing.ctaSecondary}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = ({ t }) => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white">
            {t.faq.title}
          </h2>
        </div>

        <div className="space-y-4">
          {t.faq.items.map((item, idx) => (
            <div
              key={idx}
              className={`glass-card rounded-2xl transition-all duration-300 ${openIdx === idx ? 'border-purple-500/30 glow-purple' : 'border-white/10 hover:border-white/20'}`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-semibold text-lg transition-colors ${openIdx === idx ? 'text-white' : 'text-gray-400'}`}>
                  {item.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-gray-500 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-amber-500' : ''}`}
                />
              </button>
              <div className={`overflow-hidden transition-all duration-500 ease-out ${openIdx === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-6 text-gray-400 font-light leading-relaxed">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ t }) => {
  return (
    <footer className="border-t border-purple-500/20 bg-black/40 pt-20 pb-10 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <a href={TOOL_URL} className="inline-flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <span className="text-white">IELTS<span className="text-gradient-premium">AI</span></span>
          </a>
          <p className="text-gray-500 max-w-sm font-light leading-relaxed">
            {t.footer.about}
          </p>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <a
                key={i}
                href={TOOL_URL}
                className="w-11 h-11 rounded-full glass-card border-purple-500/20 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all cursor-pointer hover:shadow-lg hover:shadow-amber-500/30"
              >
                <Globe size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Product</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><a href="#features" className="hover:text-amber-400 transition-colors">Features</a></li>
            <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Pricing</a></li>
            <li><a href="#howitworks" className="hover:text-amber-400 transition-colors">Get Started</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Legal</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><a href={TOOL_URL} className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
            <li><a href={TOOL_URL} className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
            <li className="text-purple-400">{t.footer.contact}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-600 pt-8 border-t border-white/5 font-mono">
        {t.footer.copyright}
      </div>
    </footer>
  );
};

// --- Main App ---

function App() {
  const [lang, setLang] = useState('vi');
  const t = CONTENT[lang];

  return (
    <div className="min-h-screen font-sans text-gray-200 overflow-x-hidden scan-effect">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="relative z-10">
        <Hero t={t} />
        <Features t={t} />
        <HowItWorks t={t} />
        <Pricing t={t} />
        <FAQ t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

export default App;
