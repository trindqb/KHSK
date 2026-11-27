export interface FirstAidGuide {
  id: string;
  title: string;
  subtitle: string;
  urgency: 'Khẩn cấp tối đa' | 'Xử trí nhanh' | 'Chăm sóc ban đầu';
  goldenTime: string;
  iconName: 'HeartPulse' | 'Wind' | 'Flame' | 'Droplets' | 'ThermometerSun' | 'Bone';
  image: string;
  imageCaption: string;
  summary: string;
  steps: { step: string; detail: string }[];
  donts: string[];
  callout: string;
}

export interface MajorStudyGuide {
  id: 'rhm' | 'dd' | 'phcn';
  name: string;
  code: string;
  tagline: string;
  description: string;
  color: string;
  coreSubjects: {
    name: string;
    difficulty: 'Cao' | 'Rất cao' | 'Thực hành sâu';
    method: string;
    tips: string[];
  }[];
  weeklyBlueprint: {
    phase: string;
    ratio: string;
    focus: string;
  }[];
  osceTips: string[];
}

export interface StrokePoster {
  id: string;
  badge: string;
  title: string;
  slogan: string;
  description: string;
  image: string;
  statValue: string;
  statLabel: string;
}

export interface BeFastItem {
  letter: string;
  english: string;
  vietnamese: string;
  sign: string;
  action: string;
}

export interface OralCareRule {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface CommunityHealthPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  actions: string[];
}

export const FIRST_AID_GUIDES: FirstAidGuide[] = [
  {
    id: 'cpr',
    title: 'Ép tim ngoài lồng ngực (CPR)',
    subtitle: 'Ngừng tim – ngừng thở chuẩn AHA',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: '0 – 4 phút đầu',
    iconName: 'HeartPulse',
    image: '/images/firstaid-cpr.jpg',
    imageCaption: 'Đặt 2 tay chồng nhau giữa ngực, cánh tay thẳng, ấn sâu 5–6 cm (100–120 nhịp/phút)',
    summary: 'Duy trì tuần hoàn não bằng tỷ lệ 30 ép tim : 2 thổi ngạt.',
    steps: [
      { step: 'Gọi 115 & kiểm tra thở', detail: 'Vỗ vai gọi lớn, kiểm tra thở tối đa 10 giây.' },
      { step: 'Đặt tay giữa ngực', detail: 'Gót bàn tay ở 1/2 dưới xương ức, khóa khuỷu tay thẳng.' },
      { step: 'Ép tim 30 nhịp', detail: 'Ấn sâu 5–6 cm, tần số 100–120 nhịp/phút.' },
      { step: 'Thổi ngạt 2 nhịp', detail: 'Ngửa đầu – nâng cằm, duy trì đến khi 115 tới.' },
    ],
    donts: [
      'Không ấn lệch xuống vùng bụng / mỏm kiếm.',
      'Không gián đoạn ép tim quá 10 giây.',
    ],
    callout: 'Nhịp chuẩn: 100 – 120 lần/phút (bật bộ đếm nhịp 110 BPM để tập ngay).',
  },
  {
    id: 'heimlich',
    title: 'Nghiệm pháp Heimlich',
    subtitle: 'Hóc dị vật đường thở',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: 'Ngay lập tức',
    iconName: 'Wind',
    image: '/images/firstaid-heimlich.jpg',
    imageCaption: 'Đứng sau lưng, nắm tay trên rốn – dưới mũi ức, giật mạnh vào trong và lên trên',
    summary: 'Tạo áp lực đẩy dị vật bật ra ngoài khi nạn nhân không thể ho hoặc nói.',
    steps: [
      { step: 'Nhận biết nghẹt thở', detail: 'Nạn nhân ôm cổ, không nói hoặc ho ra tiếng.' },
      { step: 'Vỗ lưng 5 cái', detail: 'Cúi người về trước, vỗ mạnh giữa 2 bả vai.' },
      { step: 'Ép bụng 5 lần', detail: 'Ôm eo từ phía sau, giật mạnh vào trong – lên trên.' },
      { step: 'Luân phiên 5 – 5', detail: 'Lặp lại đến khi dị vật ra ngoài; bất tỉnh thì CPR.' },
    ],
    donts: [
      'Không móc mù tay vào họng.',
      'Không ép bụng thai phụ lớn (chuyển ép ngực).',
    ],
    callout: 'Trẻ < 1 tuổi: nằm sấp dọc cẳng tay, vỗ lưng 5 cái – ấn ngực 5 cái.',
  },
  {
    id: 'burn',
    title: 'Sơ cứu Bỏng nhiệt',
    subtitle: 'Làm mát & bảo vệ mô da',
    urgency: 'Xử trí nhanh',
    goldenTime: '20 phút đầu',
    iconName: 'Flame',
    image: '/images/firstaid-burn.jpg',
    imageCaption: 'Xả nước mát sạch (16–20°C) nhẹ nhàng liên tục 15–20 phút rồi phủ gạc vô khuẩn',
    summary: 'Làm mát bằng nước sạch giúp chặn tổn thương sâu và giảm đau nhanh.',
    steps: [
      { step: 'Tách nguồn nhiệt', detail: 'Tháo nhẹ nhẫn, đồng hồ trước khi vùng bỏng sưng.' },
      { step: 'Xả nước mát 15–20 phút', detail: 'Dùng nước sạch mát chảy nhẹ lên vết bỏng.' },
      { step: 'Phủ gạc vô khuẩn', detail: 'Che lỏng bằng gạc sạch hoặc màng bọc thực phẩm.' },
      { step: 'Chuyển cơ sở y tế', detail: 'Nếu bỏng mặt, tay, diện rộng > 10% hoặc bỏng sâu.' },
    ],
    donts: [
      'Không chườm đá trực tiếp gây bỏng lạnh.',
      'Không bôi kem đánh răng, nước mắm hay chọc vỡ bọng nước.',
    ],
    callout: 'Nước mát sạch 15–20 phút là biện pháp sơ cứu bỏng hiệu quả nhất.',
  },
  {
    id: 'bleeding',
    title: 'Cầm máu vết thương hở',
    subtitle: 'Kiểm soát mất máu cấp',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: '3 phút đầu',
    iconName: 'Droplets',
    image: '/images/firstaid-bleeding.jpg',
    imageCaption: 'Đeo găng tay, dùng gạc sạch ép trực tiếp chắc và liên tục lên vết thương',
    summary: 'Ép trực tiếp bằng gạc sạch là cách cầm máu an toàn và nhanh nhất.',
    steps: [
      { step: 'Bảo hộ & bộc lộ', detail: 'Đeo găng y tế, xác định đúng điểm chảy máu.' },
      { step: 'Ép trực tiếp 10 phút', detail: 'Ấn chắc gạc sạch trực tiếp lên vết thương.' },
      { step: 'Băng ép cố định', detail: 'Máu thấm thì đặt thêm gạc chồng lên, không tháo lớp cũ.' },
      { step: 'Phòng sốc mất máu', detail: 'Nằm đầu thấp, giữ ấm, gọi 115 nếu máu phun tia.' },
    ],
    donts: [
      'Không rút dị vật lớn đang cắm trong vết thương.',
      'Không tự ý garo khi ép trực tiếp vẫn cầm được máu.',
    ],
    callout: 'Nếu bắt buộc garo động mạch, ghi rõ giờ đặt garo lên trán hoặc băng.',
  },
  {
    id: 'heatstroke',
    title: 'Sơ cứu Ngất & Sốc nhiệt',
    subtitle: 'Hồi phục tuần hoàn não',
    urgency: 'Xử trí nhanh',
    goldenTime: '5 – 10 phút đầu',
    iconName: 'ThermometerSun',
    image: '/images/firstaid-heatstroke.jpg',
    imageCaption: 'Nằm nơi thoáng mát, kê cao 2 chân 20–30 cm và chườm mát cổ, nách, bẹn',
    summary: 'Tư thế kê cao chân kết hợp làm mát giúp máu về não nhanh chóng.',
    steps: [
      { step: 'Đưa vào bóng mát', detail: 'Nới lỏng cổ áo, thắt lưng, tránh đám đông vây quanh.' },
      { step: 'Kê cao chân 20–30 cm', detail: 'Nằm ngửa đầu thấp để tăng máu hồi lưu về não.' },
      { step: 'Chườm mát hạ nhiệt', detail: 'Khăn mát đắp vùng cổ, trán, nách, bẹn & quạt nhẹ.' },
      { step: 'Bù nước khi tỉnh hẳn', detail: 'Chỉ uống từng ngụm nước hoặc Oresol khi hoàn toàn tỉnh.' },
    ],
    donts: [
      'Không đổ nước vào miệng khi nạn nhân còn lơ mơ.',
      'Không để đứng bật dậy ngay sau khi vừa tỉnh.',
    ],
    callout: 'Bất tỉnh > 1–2 phút hoặc co giật: đặt nằm nghiêng an toàn & gọi 115.',
  },
  {
    id: 'fracture',
    title: 'Cố định Gãy xương',
    subtitle: 'Bất động qua 2 khớp',
    urgency: 'Chăm sóc ban đầu',
    goldenTime: 'Trước khi di chuyển',
    iconName: 'Bone',
    image: '/images/firstaid-fracture.jpg',
    imageCaption: 'Nẹp bất động khớp trên và khớp dưới ổ gãy, buộc dây ngoài vị trí gãy',
    summary: 'Cố định đúng trục giúp giảm đau và tránh tổn thương mạch máu – thần kinh.',
    steps: [
      { step: 'Đánh giá chi gãy', detail: 'Quan sát biến dạng, vết thương hở và mạch đầu chi.' },
      { step: 'Chườm lạnh giảm sưng', detail: 'Bọc đá trong khăn sạch chườm quanh vùng kín 15 phút.' },
      { step: 'Nẹp cố định 2 khớp', detail: 'Lót bông gạc, buộc dây phía trên và dưới ổ gãy.' },
      { step: 'Kiểm tra đầu ngón', detail: 'Đảm bảo đầu ngón tay/chân vẫn hồng ấm, không tê.' },
    ],
    donts: [
      'Tuyệt đối không tự kéo nắn xương hay đẩy xương hở vào trong.',
      'Không di chuyển người nghi chấn thương cột sống cổ.',
    ],
    callout: 'Gãy xương hở: phủ gạc vô khuẩn lên đầu xương trước khi đặt nẹp.',
  },
];

export const MAJOR_STUDY_GUIDES: MajorStudyGuide[] = [
  {
    id: 'rhm',
    name: 'Răng Hàm Mặt',
    code: 'Mã ngành 7720501',
    tagline: 'Chuẩn y khoa — Tinh xảo tay nghề — Ứng dụng Nha khoa Kỹ thuật số',
    description:
      'Sinh viên Răng Hàm Mặt GDU cần kết hợp tư duy giải phẫu không gian 3D, kiến thức y học cơ sở vững chắc và kỹ năng thực hành tiền lâm sàng chính xác đến từng milimet.',
    color: '#003B73',
    coreSubjects: [
      {
        name: 'Giải phẫu học & Giải phẫu Răng',
        difficulty: 'Rất cao',
        method: 'Học theo mô hình 3D + Vẽ phác thảo mặt nhai',
        tips: [
          'Sử dụng app 3D (Complete Anatomy / Tooth Atlas) kết hợp vẽ lại số múi, rãnh, chân răng của từng nhóm răng.',
          'Ghi nhớ hệ thống đánh số răng FDI (11–48, 51–85) bằng Flashcard lặp lại ngắt quãng (Anki) 15 phút/ngày.',
          'Liên hệ cấu trúc giải phẫu với ứng dụng lâm sàng như gây tê thần kinh xương ổ răng dưới.',
        ],
      },
      {
        name: 'Bệnh học Miệng & Chữa răng – Nội nha',
        difficulty: 'Cao',
        method: 'Case-Based Learning (Học qua ca lâm sàng)',
        tips: [
          'Lập bảng so sánh chẩn đoán phân biệt: sâu ngà sâu vs. viêm tủy có hồi phục vs. viêm tủy không hồi phục.',
          'Học thuộc phác đồ đọc phim X-quang cận chóp theo trình tự: thân răng → buồng tủy → dây chằng nha chu → xương ổ.',
          'Ôn nhóm theo ca bệnh thực tế, tự đặt câu hỏi triệu chứng cơ năng – thực thể – cận lâm sàng.',
        ],
      },
      {
        name: 'Tiền lâm sàng Phục hình & Mài cùi',
        difficulty: 'Thực hành sâu',
        method: 'Luyện tập có chủ đích (Deliberate Practice)',
        tips: [
          'Luôn giữ tư thế ergonomic (lưng thẳng, điểm tựa ngón tay vững) ngay từ buổi lab đầu tiên để tránh đau cột sống.',
          'Chụp ảnh mẫu sáp/mẫu mài cùi dưới nhiều góc để tự đánh giá độ hội tụ, đường hoàn tất trước khi nộp giảng viên.',
          'Ghi chép nhật ký lỗi sai sau mỗi buổi thực hành Phantom Lab tại GDU.',
        ],
      },
    ],
    weeklyBlueprint: [
      { phase: 'Trước buổi học', ratio: '20%', focus: 'Đọc lướt mục tiêu bài giảng, xem trước hình giải phẫu & từ khóa tiếng Anh chuyên ngành.' },
      { phase: 'Trên lớp & Lab', ratio: '35%', focus: 'Ghi chú theo phương pháp Cornell, chủ động hỏi giảng viên bác sĩ về tình huống lâm sàng.' },
      { phase: 'Tự học Active Recall', ratio: '30%', focus: 'Ôn Anki, vẽ sơ đồ tư duy cơ chế bệnh sinh và làm bộ câu hỏi trắc nghiệm y khoa.' },
      { phase: 'Thực hành nhóm & Case', ratio: '15%', focus: 'Thảo luận ca bệnh, tập khai thác bệnh sử và mô phỏng giao tiếp bệnh nhân.' },
    ],
    osceTips: [
      'Rửa tay 6 bước & mang găng đúng quy trình kiểm soát nhiễm khuẩn ngay khi bước vào trạm.',
      'Chào hỏi bệnh nhân, xác nhận họ tên, giải thích thủ thuật bằng ngôn ngữ dễ hiểu trước khi khám.',
      'Sử dụng gương nha khoa, thám trâm, kẹp gắp đúng tư thế cầm bút cải tiến (Modified Pen Grasp).',
    ],
  },
  {
    id: 'dd',
    name: 'Điều dưỡng',
    code: 'Khoa Khoa học Sức khỏe GDU',
    tagline: 'Vững quy trình — Giàu y đức — Tư duy lâm sàng sắc bén',
    description:
      'Học tốt ngành Điều dưỡng không phải là học vẹt quy trình, mà là hiểu rõ "tại sao phải làm bước này" để đảm bảo an toàn người bệnh và chăm sóc toàn diện.',
    color: '#D71920',
    coreSubjects: [
      {
        name: 'Điều dưỡng Cơ sở & Kỹ thuật Điều dưỡng',
        difficulty: 'Thực hành sâu',
        method: 'Checklist 5 Đúng + Mô phỏng quy trình',
        tips: [
          'Tách mỗi kỹ thuật (tiêm tĩnh mạch, đặt sonde, thay băng vô khuẩn) thành 3 chặng: Chuẩn bị – Thực hiện – Thu dọn & Ghi hồ sơ.',
          'Thuộc lòng nguyên tắc 5 Đúng dùng thuốc và thực hành đọc to từng bước khi tập trên mô hình.',
          'Quay video tự thực hành cùng bạn cùng phòng để tự rà soát các lỗi phá vỡ nguyên tắc vô khuẩn.',
        ],
      },
      {
        name: 'Chăm sóc Người bệnh Nội – Ngoại khoa',
        difficulty: 'Rất cao',
        method: 'Quy trình Điều dưỡng 5 bước (ADPIE)',
        tips: [
          'Áp dụng khung ADPIE (Nhận định – Chẩn đoán ĐD – Lập kế hoạch – Thực hiện – Lượng giá) cho mọi bệnh lý trọng tâm.',
          'Nhóm các bệnh theo hệ cơ quan (Tim mạch, Hô hấp, Nội tiết) và liên kết dấu hiệu sinh tồn bất thường với can thiệp ưu tiên.',
          'Ghi nhớ thang điểm lâm sàng thiết yếu: Glasgow (GCS), thang đau VAS, thang nguy cơ loét Braden.',
        ],
      },
      {
        name: 'Dược lý & Kiểm soát Nhiễm khuẩn',
        difficulty: 'Cao',
        method: 'Học theo nhóm thuốc & cơ chế tác động',
        tips: [
          'Không học rời rạc từng biệt dược: nhóm theo họ thuốc (ví dụ hậu tố -pril, -lol, -statin) để suy ra tác dụng phụ và lưu ý theo dõi.',
          'Luyện tính liều thuốc, tốc độ truyền dịch (giọt/phút) mỗi tuần để thành phản xạ không sai sót.',
          'Nắm chắc 5 thời điểm vệ sinh tay của WHO và phân loại rác thải y tế theo màu sắc.',
        ],
      },
    ],
    weeklyBlueprint: [
      { phase: 'Hệ thống hóa lý thuyết', ratio: '25%', focus: 'Tóm tắt bệnh học gắn với chỉ số sinh hiệu và dấu hiệu cảnh báo sớm (EWS).' },
      { phase: 'Thực hành Tiền lâm sàng', ratio: '35%', focus: 'Luyện thuần thục thao tác vô khuẩn, giao tiếp SBAR khi bàn giao ca.' },
      { phase: 'Giải tình huống ADPIE', ratio: '25%', focus: 'Lập kế hoạch chăm sóc cho 2–3 ca bệnh giả định mỗi tuần.' },
      { phase: 'Ôn thi & Flashcard thuốc', ratio: '15%', focus: 'Ôn nhanh liều lượng, chống chỉ định và công thức tính truyền dịch.' },
    ],
    osceTips: [
      'Luôn kiểm tra bảng tên/mã bệnh nhân và tiền sử dị ứng trước mọi thủ thuật.',
      'Trình bày báo cáo tình trạng bệnh nhân theo chuẩn SBAR (Situation – Background – Assessment – Recommendation).',
      'Giữ bình tĩnh, giọng nói ấm áp, tôn trọng sự riêng tư của người bệnh (kéo rèm che khi khám).',
    ],
  },
  {
    id: 'phcn',
    name: 'Kỹ thuật Phục hồi chức năng',
    code: 'Khoa Khoa học Sức khỏe GDU',
    tagline: 'Hiểu sâu giải phẫu vận động — Đồng hành tái hòa nhập cộng đồng',
    description:
      'Ngành Phục hồi chức năng đòi hỏi khả năng phân tích cơ sinh học tinh tế, đôi tay cảm nhận mô mềm nhạy bén và tư duy thiết kế bài tập cá thể hóa cho từng bệnh nhân.',
    color: '#0A4D8C',
    coreSubjects: [
      {
        name: 'Giải phẫu Cơ – Xương – Khớp & Vận động học',
        difficulty: 'Rất cao',
        method: 'Học ngay trên chính cơ thể mình (Palpation)',
        tips: [
          'Với mỗi cơ, luôn học theo bộ 4: Nguyên ủy – Bám tận – Động tác – Thần kinh chi phối.',
          'Tự sờ mốc xương và thực hiện động tác co cơ ngay khi học để ghi nhớ bằng trí nhớ vận động (kinesthetic memory).',
          'Vẽ sơ đồ đòn bẩy khớp và phân tích chuỗi động đóng / chuỗi động mở trong bài tập trị liệu.',
        ],
      },
      {
        name: 'Lượng giá Chức năng (ROM, MMT, Thang đo)',
        difficulty: 'Thực hành sâu',
        method: 'Thực hành cặp đôi & chuẩn hóa góc đo',
        tips: [
          'Luyện sử dụng thước đo tầm vận động khớp (Goniometer) đều tay: nhớ đúng vị trí trục, nhánh cố định và nhánh di động.',
          'Nắm chắc phân độ thử cơ bằng tay (MMT từ bậc 0 đến bậc 5) và tư thế loại bỏ trọng lực.',
          'Thành thạo các thang lượng giá phục hồi sau đột quỵ: Barthel Index, Fugl-Meyer, thang co cứng Ashworth.',
        ],
      },
      {
        name: 'Vật lý trị liệu & Phục hồi sau Đột quỵ',
        difficulty: 'Cao',
        method: 'Phác đồ theo giai đoạn cấp – bán cấp – mạn',
        tips: [
          'Học kỹ chỉ định và CHỐNG CHỈ ĐỊNH của các tác nhân vật lý (siêu âm trị liệu, điện xung, sóng ngắn, kéo giãn cột sống).',
          'Xây dựng bài tập theo mục tiêu SMART của bệnh nhân (ví dụ: tự đứng dậy từ ghế trong 4 tuần).',
          'Kết hợp kiến thức thần kinh học để hiểu cơ chế tái tổ chức não (Neuroplasticity) trong phục hồi vận động.',
        ],
      },
    ],
    weeklyBlueprint: [
      { phase: 'Giải phẫu chức năng', ratio: '30%', focus: 'Ôn nhóm cơ – thần kinh và tự thực hành xác định mốc giải phẫu.' },
      { phase: 'Thực hành Lượng giá', ratio: '30%', focus: 'Đo ROM, thử cơ MMT, test đặc hiệu cột sống & khớp gối trên bạn học.' },
      { phase: 'Thiết kế bài tập trị liệu', ratio: '25%', focus: 'Viết giáo án phục hồi cho ca đột quỵ, chấn thương dây chằng, đau thắt lưng.' },
      { phase: 'Cập nhật Evidence-Based', ratio: '15%', focus: 'Đọc tóm tắt hướng dẫn thực hành lâm sàng (PEDro / PubMed) bằng tiếng Anh.' },
    ],
    osceTips: [
      'Luôn hướng dẫn mẫu động tác trước, dùng khẩu lệnh ngắn gọn, rõ ràng và theo sát đảm bảo an toàn chống té ngã.',
      'Kiểm tra chống chỉ định (máy tạo nhịp tim, mất cảm giác da, huyết khối) trước khi cài đặt máy vật lý trị liệu.',
      'So sánh luôn hai bên chi lành và chi bệnh khi lượng giá tầm vận động và sức cơ.',
    ],
  },
];

export const STROKE_POSTERS: StrokePoster[] = [
  {
    id: 'golden-hour',
    badge: 'Chiến dịch Cổ động #01',
    title: 'Mỗi phút trôi qua — 1,9 triệu tế bào thần kinh mất đi',
    slogan: 'THỜI GIAN LÀ NÃO — HÀNH ĐỘNG TRONG GIỜ VÀNG',
    description:
      'Đưa người nghi ngờ đột quỵ đến bệnh viện có đơn vị đột quỵ càng sớm càng tốt (lý tưởng trong 3 – 4,5 giờ đầu) giúp tối đa hóa cơ hội tiêu sợi huyết và phục hồi hoàn toàn.',
    image: '/images/stroke-golden-hour.jpg',
    statValue: '4,5 giờ',
    statLabel: 'Cửa sổ vàng tiêu sợi huyết đường tĩnh mạch',
  },
  {
    id: 'lifestyle',
    badge: 'Chiến dịch Cổ động #02',
    title: '80% ca đột quỵ có thể phòng ngừa chủ động',
    slogan: 'KIỂM SOÁT HUYẾT ÁP — VẬN ĐỘNG MỖI NGÀY',
    description:
      'Đột quỵ đang trẻ hóa nhanh chóng. Sinh viên GDU hãy tiên phong duy trì vận động 30 phút/ngày, giảm muối, nói không với thuốc lá và kiểm tra huyết áp định kỳ cho bản thân cùng gia đình.',
    image: '/images/stroke-prevention-lifestyle.jpg',
    statValue: '80%',
    statLabel: 'Nguy cơ có thể kiểm soát nhờ lối sống lành mạnh',
  },
  {
    id: 'community',
    badge: 'Chiến dịch Cổ động #03',
    title: 'Sinh viên Y khoa GDU — Đại sứ Phòng chống Đột quỵ',
    slogan: 'MỘT DẤU HIỆU NHẬN BIẾT — MỘT CUỘC ĐỜI ĐƯỢC CỨU',
    description:
      'Lan tỏa quy tắc B.E.F.A.S.T đến gia đình, khu dân cư và cộng đồng. Khi mỗi sinh viên là một tuyên truyền viên, chúng ta xây dựng lá chắn sức khỏe bền vững cho xã hội.',
    image: '/images/stroke-care-community.jpg',
    statValue: '115',
    statLabel: 'Gọi cấp cứu ngay lập tức khi có dù chỉ 1 dấu hiệu',
  },
];

export const BE_FAST_ITEMS: BeFastItem[] = [
  {
    letter: 'B',
    english: 'Balance',
    vietnamese: 'Thăng bằng',
    sign: 'Đột ngột chóng mặt, loạng choạng, mất thăng bằng hoặc đau đầu dữ dội không rõ nguyên nhân.',
    action: 'Cho người bệnh ngồi/nằm xuống nơi an toàn ngay để tránh té ngã chấn thương đầu.',
  },
  {
    letter: 'E',
    english: 'Eyes',
    vietnamese: 'Thị lực',
    sign: 'Đột ngột mờ mắt, nhìn đôi hoặc mất thị lực ở một hay cả hai mắt.',
    action: 'Hỏi người bệnh đếm ngón tay trước mặt để nhận biết giảm thị lực cấp.',
  },
  {
    letter: 'F',
    english: 'Face',
    vietnamese: 'Khuôn mặt',
    sign: 'Méo miệng, nhân trung lệch, xệ một bên mặt khi cười hoặc nhe răng.',
    action: 'Yêu cầu người bệnh cười lớn và quan sát độ cân xứng hai bên khóe miệng.',
  },
  {
    letter: 'A',
    english: 'Arms',
    vietnamese: 'Cánh tay',
    sign: 'Tê bì, yếu liệt một bên tay hoặc chân, không thể giữ hai tay giơ ngang bằng nhau.',
    action: 'Yêu cầu giơ đồng thời hai tay lên cao trong 10 giây xem một bên có bị rơi xuống không.',
  },
  {
    letter: 'S',
    english: 'Speech',
    vietnamese: 'Lời nói',
    sign: 'Nói ngọng, dính chữ, khó tìm từ hoặc không hiểu lời người khác nói.',
    action: 'Yêu cầu lặp lại một câu đơn giản như: "Hôm nay trời rất đẹp".',
  },
  {
    letter: 'T',
    english: 'Time',
    vietnamese: 'Thời gian',
    sign: 'Ghi nhớ chính xác mốc thời gian khởi phát triệu chứng và gọi cấp cứu 115 ngay lập tức.',
    action: 'KHÔNG cạo gió, KHÔNG chích máu đầu ngón tay, KHÔNG tự uống thuốc hạ áp hay An cung ngưu hoàng hoàn.',
  },
];

export const ORAL_CARE_RULES: OralCareRule[] = [
  {
    id: 'bass-method',
    badge: 'Kỹ thuật chuẩn Nha khoa',
    title: 'Chải răng phương pháp Bass cải tiến (45°)',
    description:
      'Đặt lông bàn chải mềm nghiêng 45 độ hướng về phía viền nướu, rung nhẹ tại chỗ 10–15 lần rồi hất nhẹ về phía mặt nhai để loại bỏ mảng bám dưới rãnh nướu mà không gây mòn cổ răng.',
    highlights: [
      'Quy tắc 2 – 2 – 2: Chải răng 2 lần/ngày, mỗi lần đủ 2 phút, khám nha sĩ định kỳ 2 lần/năm.',
      'Thay bàn chải mỗi 3 tháng hoặc ngay khi lông bàn chải bị tòe.',
      'Dùng kem đánh răng chứa Fluoride (1000–1500 ppm cho người lớn) và chải nhẹ mặt lưỡi.',
    ],
  },
  {
    id: 'interdental',
    badge: 'Làm sạch kẽ răng',
    title: 'Chỉ nha khoa & Tăm nước — Vùng 40% bị bỏ quên',
    description:
      'Bàn chải thông thường chỉ làm sạch khoảng 60% bề mặt răng. Kẽ răng và vùng dưới nướu là nơi khởi phát sâu răng mặt bên và viêm nha chu nếu không làm sạch hằng ngày.',
    highlights: [
      'Dùng chỉ nha khoa ôm hình chữ C sát bề mặt răng ít nhất 1 lần vào buổi tối trước khi ngủ.',
      'Hạn chế tăm tre nhọn gây tụt nướu, thưa kẽ răng và tổn thương gai nướu.',
      'Kết hợp nước súc miệng không cồn hoặc nước muối sinh lý 0,9% đúng chỉ định.',
    ],
  },
  {
    id: 'prevention',
    badge: 'Dự phòng sâu răng & nha chu',
    title: 'Dinh dưỡng thân thiện men răng & Cảnh báo sớm',
    description:
      'Vi khuẩn Streptococcus mutans chuyển hóa đường thành acid làm mất khoáng men răng. Kiểm soát tần suất ăn vặt đồ ngọt quan trọng hơn cả tổng lượng đường.',
    highlights: [
      'Đợi 30 phút sau khi dùng đồ uống có acid (nước ngọt, cam chanh) rồi mới chải răng.',
      'Đi khám ngay nếu chảy máu nướu khi chải răng, hôi miệng kéo dài hoặc ê buốt khi uống lạnh.',
      'Lấy cao răng định kỳ 6 tháng/lần giúp ngăn ngừa tiêu xương ổ răng và mất răng sớm.',
    ],
  },
];

export const COMMUNITY_HEALTH_PILLARS: CommunityHealthPillar[] = [
  {
    id: 'prevention-levels',
    title: 'Dự phòng 3 cấp trong Y tế Công cộng',
    subtitle: 'Phòng bệnh hơn chữa bệnh',
    description:
      'Nền tảng tư duy của mọi nhân viên y tế: ngăn bệnh chưa xảy ra (cấp 1), phát hiện sớm khi chưa biến chứng (cấp 2), và phục hồi chức năng giảm di chứng (cấp 3).',
    metrics: 'Giảm 60% gánh nặng bệnh không lây nhiễm',
    actions: [
      'Cấp 1: Tiêm chủng mở rộng, vệ sinh tay, ăn nhạt < 5g muối/ngày, không hút thuốc lá.',
      'Cấp 2: Tầm soát huyết áp, đường huyết, ung thư cổ tử cung & khám răng định kỳ.',
      'Cấp 3: Vật lý trị liệu phục hồi sau đột quỵ, quản lý bệnh mạn tính tại tuyến cơ sở.',
    ],
  },
  {
    id: 'student-wellbeing',
    title: 'Sức khỏe Thể chất & Tinh thần Sinh viên GDU',
    subtitle: 'Học Y bền bỉ — Không kiệt sức (Burnout)',
    description:
      'Khối ngành Khoa học Sức khỏe có cường độ học lý thuyết và thực hành lâm sàng cao. Xây dựng nhịp sinh học lành mạnh là kỹ năng sống còn để học giỏi đường dài.',
    metrics: 'Ngủ 7–8h giúp củng cố 40% trí nhớ dài hạn',
    actions: [
      'Quản lý giấc ngủ: Hạn chế thức trắng đêm trước ngày thi; giấc ngủ sâu giúp não chuyển trí nhớ ngắn hạn thành dài hạn.',
      'Vận động 150 phút/tuần: Chạy bộ, cầu lông, yoga giúp giảm cortisol và tăng khả năng tập trung.',
      'Kết nối hỗ trợ: Chủ động chia sẻ cùng cố vấn học tập, câu lạc bộ sinh viên và bạn đồng hành.',
    ],
  },
  {
    id: 'gdu-outreach',
    title: 'Hoạt động Y tế Cộng đồng & Tình nguyện GDU',
    subtitle: 'Triết lý Chọn lọc – Ứng dụng – Đại chúng',
    description:
      'Sinh viên Khoa Khoa học Sức khỏe GDU rèn luyện y đức và kỹ năng thực tiễn qua các chiến dịch khám sàng lọc, nha học đường và truyền thông phòng chống đột quỵ.',
    metrics: 'Kết nối cộng đồng — Rèn tâm sáng, tay nghề vững',
    actions: [
      'Chiến dịch Nha học đường: Hướng dẫn trẻ em tiểu học chải răng đúng cách và phòng sâu răng.',
      'Trạm đo huyết áp cộng đồng: Sàng lọc tăng huyết áp thầm lặng và tư vấn nhận biết B.E.F.A.S.T.',
      'CLB Sơ cứu học đường: Tập huấn kỹ năng CPR và Heimlich cho sinh viên toàn trường.',
    ],
  },
];
