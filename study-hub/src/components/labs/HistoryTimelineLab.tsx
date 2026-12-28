import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type EraKey = 'all' | '1911-1930' | '1930-1945' | '1945-1975' | '1975-nay';

interface Milestone {
  year: string;
  title: string;
  era: Exclude<EraKey, 'all'>;
  context: string;
  coreLine: string;
  significance: string;
  hcmThought: string;
}

const MILESTONES: Milestone[] = [
  {
    year: '05/06/1911',
    title: 'Nguyễn Tất Thành ra đi tìm đường cứu nước',
    era: '1911-1930',
    context: 'Các phong trào yêu nước theo khuynh hướng phong kiến và tư sản đều thất bại, cách mạng Việt Nam khủng hoảng về đường lối.',
    coreLine: 'Rời bến Nhà Rồng sang phương Tây để khảo sát thực tiễn chủ nghĩa đế quốc và tìm con đường giải phóng dân tộc mới.',
    significance: 'Mở đầu hành trình tiếp cận chủ nghĩa Mác – Lênin, đặt nền móng cho sự ra đời của Đảng.',
    hcmThought: 'Độc lập dân tộc phải gắn với con đường cách mạng vô sản, không ỷ lại vào ngoại bang.',
  },
  {
    year: '07/1920',
    title: 'Đọc Sơ thảo lần thứ nhất Luận cương của Lênin',
    era: '1911-1930',
    context: 'Nguyễn Ái Quốc hoạt động tại Pháp và đọc bản Luận cương về vấn đề dân tộc và thuộc địa đăng trên báo L’Humanité.',
    coreLine: 'Khẳng định chỉ có chủ nghĩa xã hội và chủ nghĩa cộng sản mới giải phóng được các dân tộc bị áp bức.',
    significance: 'Bước ngoặt quyết định chuyển từ chủ nghĩa yêu nước sang lập trường cộng sản chủ nghĩa; tham gia sáng lập Đảng Cộng sản Pháp (12/1920).',
    hcmThought: 'Kết hợp nhuần nhuyễn chủ nghĩa yêu nước chân chính với chủ nghĩa quốc tế vô sản.',
  },
  {
    year: '03/02/1930',
    title: 'Thành lập Đảng Cộng sản Việt Nam & Cương lĩnh đầu tiên',
    era: '1911-1930',
    context: 'Ba tổ chức cộng sản ra đời năm 1929 hoạt động phân tán; Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất tại Hương Cảng.',
    coreLine: 'Thông qua Chánh cương vắn tắt, Sách lược vắn tắt: làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.',
    significance: 'Chấm dứt khủng hoảng về đường lối cứu nước; bước ngoặt vĩ đại của lịch sử cách mạng Việt Nam.',
    hcmThought: 'Đảng là sản phẩm kết hợp của Chủ nghĩa Mác–Lênin + Phong trào công nhân + Phong trào yêu nước.',
  },
  {
    year: '05/1941',
    title: 'Hội nghị Trung ương 8 (Pác Bó) & Mặt trận Việt Minh',
    era: '1930-1945',
    context: 'Chiến tranh thế giới II bùng nổ, Nhật vào Đông Dương; Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng.',
    coreLine: 'Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tạm gác khẩu hiệu cách mạng ruộng đất, thành lập Mặt trận Việt Minh.',
    significance: 'Hoàn chỉnh chuyển hướng chỉ đạo chiến lược, chuẩn bị trực tiếp cho Tổng khởi nghĩa Tháng Tám.',
    hcmThought: 'Lấy quyền lợi tối cao của dân tộc làm điểm quy tụ khối đại đoàn kết toàn dân.',
  },
  {
    year: '02/09/1945',
    title: 'Cách mạng Tháng Tám & Tuyên ngôn Độc lập',
    era: '1930-1945',
    context: 'Phát xít Nhật đầu hàng Đồng minh (08/1945), Đảng phát động toàn dân tổng khởi nghĩa giành chính quyền trong 15 ngày.',
    coreLine: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    significance: 'Phá tan xiềng xích thực dân – phong kiến, đưa nhân dân từ thân phận nô lệ thành người làm chủ đất nước.',
    hcmThought: 'Tư tưởng cốt lõi về quyền dân tộc cơ bản và nhà nước của dân, do dân, vì dân.',
  },
  {
    year: '19/12/1946',
    title: 'Toàn quốc kháng chiến chống thực dân Pháp',
    era: '1945-1975',
    context: 'Thực dân Pháp bội ước, đánh chiếm nhiều nơi và gửi tối hậu thư đòi tước vũ khí tự vệ Hà Nội.',
    coreLine: 'Đường lối kháng chiến toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính.',
    significance: 'Định hình chiến tranh nhân dân Việt Nam thời đại mới, mở đường tới chiến thắng Điện Biên Phủ (07/05/1954).',
    hcmThought: '“Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”',
  },
  {
    year: '09/1960',
    title: 'Đại hội III — Hai chiến lược cách mạng hai miền',
    era: '1945-1975',
    context: 'Đất nước tạm thời chia cắt sau Hiệp định Giơnevơ (1954), Mỹ dựng chính quyền tay sai ở miền Nam.',
    coreLine: 'Miền Bắc tiến lên CNXH (hậu phương lớn, vai trò quyết định nhất); miền Nam làm cách mạng dân tộc dân chủ nhân dân (quyết định trực tiếp).',
    significance: 'Thể hiện sự sáng tạo độc đáo của Đảng trong kết hợp hai nhiệm vụ chiến lược tiến tới thống nhất (30/04/1975).',
    hcmThought: '“Không có gì quý hơn độc lập, tự do” — sức mạnh dân tộc kết hợp sức mạnh thời đại.',
  },
  {
    year: '12/1986',
    title: 'Đại hội VI — Khởi xướng công cuộc Đổi mới toàn diện',
    era: '1975-nay',
    context: 'Cơ chế tập trung quan liêu bao cấp bộc lộ khủng hoảng kinh tế – xã hội nghiêm trọng, lạm phát phi mã.',
    coreLine: 'Đổi mới tư duy kinh tế: phát triển kinh tế hàng hóa nhiều thành phần theo cơ chế thị trường có quản lý của Nhà nước, mở cửa hội nhập.',
    significance: 'Bước ngoặt lịch sử đưa đất nước thoát khỏi khủng hoảng, tăng trưởng bền vững và nâng cao vị thế quốc tế.',
    hcmThought: '“Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật” — lấy dân làm gốc.',
  },
  {
    year: '1991 & 2011',
    title: 'Cương lĩnh xây dựng đất nước trong thời kỳ quá độ',
    era: '1975-nay',
    context: 'Hệ thống XHCN ở Liên Xô và Đông Âu sụp đổ (1991); Việt Nam cần định hình rõ mô hình CNXH trong bối cảnh mới.',
    coreLine: 'Xác định các đặc trưng của xã hội XHCN (dân giàu, nước mạnh, dân chủ, công bằng, văn minh) và kiên định nền tảng Mác–Lênin, Tư tưởng Hồ Chí Minh.',
    significance: 'Kim chỉ nam xuyên suốt cho quá trình công nghiệp hóa, hiện đại hóa và hội nhập quốc tế đến Đại hội XIII (2021).',
    hcmThought: 'Lần đầu tiên Đại hội VII (1991) chính thức khẳng định Tư tưởng Hồ Chí Minh cùng Chủ nghĩa Mác–Lênin là nền tảng tư tưởng của Đảng.',
  },
];

export function HistoryTimelineLab() {
  const [era, setEra] = useState<EraKey>('all');
  const [activeIdx, setActiveIdx] = useState(0);

  const items = useMemo(
    () => (era === 'all' ? MILESTONES : MILESTONES.filter((m) => m.era === era)),
    [era]
  );

  const safeIdx = Math.min(activeIdx, items.length - 1);
  const current = items[safeIdx];

  return (
    <div className="space-y-5">
      {/* Era filter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'Toàn bộ (1911–nay)'],
              ['1911-1930', '1911–1930'],
              ['1930-1945', '1930–1945'],
              ['1945-1975', '1945–1975'],
              ['1975-nay', '1975–nay'],
            ] as [EraKey, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setEra(k);
                setActiveIdx(0);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                era === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={safeIdx === 0}
            className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-[var(--text-muted)] px-1">
            {safeIdx + 1} / {items.length}
          </span>
          <button
            onClick={() => setActiveIdx((i) => Math.min(items.length - 1, i + 1))}
            disabled={safeIdx >= items.length - 1}
            className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal clickable timeline track */}
      <div className="overflow-x-auto pb-2">
        <div className="flex items-center gap-2 min-w-max">
          {items.map((m, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={m.year}
                onClick={() => setActiveIdx(idx)}
                className={`px-3 py-2 rounded-md border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]'
                }`}
              >
                <div className="font-mono text-xs">{m.year}</div>
                <div className="text-[11px] max-w-[140px] truncate opacity-90">{m.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Milestone detail card */}
      {current && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
              {current.year}
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-muted)]">
              Giai đoạn {current.era}
            </span>
          </div>

          <h3 className="text-lg font-bold text-[var(--text-primary)]">{current.title}</h3>

          <div className="grid md:grid-cols-2 gap-3.5 text-xs sm:text-sm leading-relaxed">
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--cyan)] mb-1">
                1. Bối cảnh lịch sử
              </div>
              <p className="text-[var(--text-secondary)]">{current.context}</p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] mb-1">
                2. Đường lối / Nội dung cốt lõi
              </div>
              <p className="text-[var(--text-secondary)]">{current.coreLine}</p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--green)] mb-1">
                3. Ý nghĩa lịch sử
              </div>
              <p className="text-[var(--text-secondary)]">{current.significance}</p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)] mb-1">
                4. Góc nhìn Tư tưởng Hồ Chí Minh
              </div>
              <p className="text-[var(--text-secondary)]">{current.hcmThought}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
