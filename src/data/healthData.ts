export interface FirstAidGuide {
  id: string;
  title: string;
  subtitle: string;
  urgency: 'Khẩn cấp tối đa' | 'Xử trí nhanh' | 'Chăm sóc ban đầu';
  goldenTime: string;
  iconName: 'HeartPulse' | 'Wind' | 'Flame' | 'Droplets' | 'ThermometerSun' | 'Bone';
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
    subtitle: 'Xử trí ngừng tim – ngừng thở theo chuẩn AHA',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: '0 – 4 phút đầu',
    iconName: 'HeartPulse',
    summary:
      'Mỗi phút chậm trễ ép tim làm giảm 7–10% cơ hội sống sót. Thực hiện đúng tần số 100–120 lần/phút giúp duy trì tưới máu não và tim.',
    steps: [
      {
        step: 'Kiểm tra an toàn & đáp ứng',
        detail: 'Đảm bảo hiện trường an toàn, vỗ vai gọi lớn nạn nhân. Kiểm tra thở trong tối đa 10 giây.',
      },
      {
        step: 'Gọi cấp cứu 115 & lấy AED',
        detail: 'Chỉ định cụ thể 1 người gần nhất gọi 115 và tìm máy khử rung tim tự động (AED) nếu có.',
      },
      {
        step: 'Ép tim tỷ lệ 30:2',
        detail: 'Đặt gót bàn tay ở 1/2 dưới xương ức, ấn sâu 5–6 cm, tần số 100–120 nhịp/phút, để lồng ngực nở hoàn toàn.',
      },
      {
        step: 'Thổi ngạt & duy trì liên tục',
        detail: 'Ngửa đầu – nâng cằm, thổi 2 nhịp (mỗi nhịp 1 giây). Tiếp tục cho đến khi có nhịp thở hoặc đội 115 tiếp quản.',
      },
    ],
    donts: [
      'Không chần chừ kiểm tra mạch quá 10 giây nếu không chuyên.',
      'Không ấn lệch sang vùng mỏm kiếm xương ức gây tổn thương gan.',
    ],
    callout: 'Tần số chuẩn: 100 – 120 nhịp/phút (tương đương nhịp bài hát "Stayin’ Alive").',
  },
  {
    id: 'heimlich',
    title: 'Nghiệm pháp Heimlich',
    subtitle: 'Xử trí hóc dị vật đường thở',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: 'Ngay lập tức',
    iconName: 'Wind',
    summary:
      'Khi nạn nhân không thể ho, nói chuyện hoặc đưa tay ôm cổ (dấu hiệu nghẹt thở), cần tạo áp lực đẩy dị vật ra ngoài ngay lập tức.',
    steps: [
      {
        step: 'Đánh giá mức độ tắc nghẽn',
        detail: 'Nếu nạn nhân còn ho mạnh được, khuyến khích ho tiếp. Nếu không phát ra tiếng, can thiệp ngay.',
      },
      {
        step: 'Vỗ lưng 5 lần',
        detail: 'Đứng hơi chếch bên, cho nạn nhân cúi người về trước, dùng gót bàn tay vỗ mạnh 5 cái giữa 2 xương bả vai.',
      },
      {
        step: 'Ép bụng 5 lần (Heimlich)',
        detail: 'Đứng sau lưng, vòng tay ôm eo, đặt nắm tay trên rốn – dưới mũi ức, giật mạnh theo hướng vào trong và lên trên.',
      },
      {
        step: 'Luân phiên 5 – 5',
        detail: 'Lặp lại 5 vỗ lưng – 5 ép bụng đến khi dị vật bật ra. Nếu bất tỉnh, đặt nằm ngửa và tiến hành CPR.',
      },
    ],
    donts: [
      'Không dùng ngón tay móc mù vào họng vì dễ đẩy dị vật sâu hơn.',
      'Không ép bụng ở phụ nữ có thai lớn hoặc người béo phì (chuyển sang ép ngực).',
    ],
    callout: 'Trẻ dưới 1 tuổi: đặt trẻ nằm sấp dọc cẳng tay, vỗ lưng 5 cái – ấn ngực 5 cái bằng 2 ngón tay.',
  },
  {
    id: 'burn',
    title: 'Sơ cứu Bỏng nhiệt & Nước sôi',
    subtitle: 'Giảm tổn thương mô và phòng ngừa nhiễm trùng',
    urgency: 'Xử trí nhanh',
    goldenTime: 'Trong 20 phút đầu',
    iconName: 'Flame',
    summary:
      'Làm mát kịp thời bằng nước sạch mát giúp ngăn nhiệt tiếp tục phá hủy lớp trung bì và giảm đau rõ rệt.',
    steps: [
      {
        step: 'Tách nguồn gây bỏng',
        detail: 'Nhanh chóng đưa nạn nhân rời khỏi nguồn nhiệt, tháo nhẹ trang sức, đồng hồ trước khi vùng bỏng sưng nề.',
      },
      {
        step: 'Làm mát 15–20 phút',
        detail: 'Xả nhẹ nhàng nước mát sạch (16–20°C) lên vùng bỏng. Giữ ấm phần cơ thể còn lại.',
      },
      {
        step: 'Che phủ vô khuẩn',
        detail: 'Dùng gạc vô khuẩn hoặc màng bọc thực phẩm sạch phủ lỏng lên vết bỏng để hạn chế nhiễm khuẩn.',
      },
      {
        step: 'Đánh giá chuyển viện',
        detail: 'Chuyển cơ sở y tế ngay nếu bỏng vùng mặt, cổ, bàn tay, bộ phận sinh dục hoặc diện tích > 10% cơ thể.',
      },
    ],
    donts: [
      'Tuyệt đối không chườm nước đá trực tiếp (gây bỏng lạnh hoại tử).',
      'Không bôi kem đánh răng, nước mắm, mỡ trăn hay chọc vỡ bọng nước.',
    ],
    callout: 'Nước sạch mát 15–20 phút là "thuốc sơ cứu" hiệu quả nhất cho bỏng nhiệt.',
  },
  {
    id: 'bleeding',
    title: 'Cầm máu vết thương hở',
    subtitle: 'Kiểm soát mất máu cấp và phòng sốc giảm thể tích',
    urgency: 'Khẩn cấp tối đa',
    goldenTime: 'Trong 3 phút đầu',
    iconName: 'Droplets',
    summary:
      'Ép trực tiếp lên vết thương là biện pháp cầm máu đầu tay an toàn, nhanh chóng và hiệu quả nhất trong sơ cứu tại hiện trường.',
    steps: [
      {
        step: 'Bảo hộ & bộc lộ vết thương',
        detail: 'Đeo găng tay y tế (nếu có), xác định chính xác vị trí đang chảy máu.',
      },
      {
        step: 'Ép trực tiếp liên tục',
        detail: 'Dùng gạc sạch hoặc vải sạch ấn mạnh trực tiếp lên vết thương liên tục ít nhất 10 phút.',
      },
      {
        step: 'Băng ép cố định',
        detail: 'Nếu máu thấm qua lớp gạc đầu, đặt thêm gạc mới chồng lên trên và băng ép chặt vừa phải, không tháo lớp cũ.',
      },
      {
        step: 'Theo dõi dấu hiệu sốc',
        detail: 'Cho nạn nhân nằm đầu thấp, giữ ấm, theo dõi tri giác, da niêm nhợt nhạt và gọi 115 nếu máu phun thành tia.',
      },
    ],
    donts: [
      'Không rút dị vật lớn (dao, mảnh kính) đang cắm sâu trong vết thương.',
      'Không tự ý đặt garo nếu máu vẫn kiểm soát được bằng ép trực tiếp.',
    ],
    callout: 'Nếu buộc phải đặt garo do chảy máu động mạch ồ ạt, ghi rõ giờ đặt lên trán hoặc băng của nạn nhân.',
  },
  {
    id: 'heatstroke',
    title: 'Sơ cứu Ngất & Sốc nhiệt',
    subtitle: 'Xử trí tụt huyết áp tư thế và say nắng học đường',
    urgency: 'Xử trí nhanh',
    goldenTime: '5 – 10 phút đầu',
    iconName: 'ThermometerSun',
    summary:
      'Thường gặp ở sinh viên khi đứng lâu dưới nắng, thiếu ngủ hoặc bỏ bữa sáng. Xử trí đúng giúp phục hồi tuần hoàn não nhanh chóng.',
    steps: [
      {
        step: 'Đưa vào nơi thoáng mát',
        detail: 'Tránh tụ tập đông người xung quanh, nới lỏng cổ áo, thắt lưng, tháo khẩu trang.',
      },
      {
        step: 'Tư thế nằm đầu thấp, kê cao chân',
        detail: 'Nếu nạn nhân thở bình thường, kê hai chân cao khoảng 20–30 cm để tăng lượng máu hồi lưu về não.',
      },
      {
        step: 'Hạ thân nhiệt nếu sốc nhiệt',
        detail: 'Chườm mát vùng cổ, nách, bẹn bằng khăn ướt và quạt mát liên tục.',
      },
      {
        step: 'Bù nước khi tỉnh hẳn',
        detail: 'Chỉ cho uống từng ngụm nhỏ nước lọc hoặc Oresol khi nạn nhân đã hoàn toàn tỉnh táo.',
      },
    ],
    donts: [
      'Không đổ nước hoặc thuốc vào miệng khi nạn nhân còn lơ mơ/bất tỉnh.',
      'Không để nạn nhân đứng dậy quá nhanh ngay sau khi tỉnh.',
    ],
    callout: 'Nếu nạn nhân bất tỉnh quá 1–2 phút hoặc co giật, đặt tư thế nằm nghiêng an toàn và gọi 115.',
  },
  {
    id: 'fracture',
    title: 'Cố định Gãy xương & Chấn thương',
    subtitle: 'Bất động đúng trục, giảm đau và tránh di lệch mạch máu',
    urgency: 'Chăm sóc ban đầu',
    goldenTime: 'Trước khi di chuyển',
    iconName: 'Bone',
    summary:
      'Nguyên tắc vàng là bất động khớp trên và khớp dưới ổ gãy ở đúng tư thế hiện tại, hạn chế tối đa di lệch thứ phát.',
    steps: [
      {
        step: 'Đánh giá toàn trạng & vùng gãy',
        detail: 'Kiểm tra chảy máu, biến dạng chi, mức độ đau và mạch ngoại biên phía dưới ổ gãy.',
      },
      {
        step: 'Chườm lạnh giảm sưng',
        detail: 'Bọc đá trong khăn sạch chườm nhẹ quanh vùng chấn thương kín 15 phút để giảm đau và phù nề.',
      },
      {
        step: 'Nẹp bất động qua 2 khớp',
        detail: 'Dùng nẹp gỗ/bìa cứng lót bông gạc, buộc cố định trên và dưới vị trí gãy, không buộc đè lên ổ gãy.',
      },
      {
        step: 'Kiểm tra tuần hoàn đầu chi',
        detail: 'Quan sát màu sắc đầu ngón tay/chân, độ ấm và cảm giác tê bì sau khi buộc nẹp.',
      },
    ],
    donts: [
      'Tuyệt đối không tự ý kéo nắn xương gãy hoặc đẩy đầu xương hở vào trong.',
      'Không di chuyển nạn nhân nghi chấn thương cột sống cổ khi chưa có nẹp chuyên dụng.',
    ],
    callout: 'Với gãy xương hở: ưu tiên phủ gạc vô khuẩn lên đầu xương trước khi cố định.',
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
