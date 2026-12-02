export type Genre =
  | "Đời thường"
  | "Trinh thám"
  | "Tiên hiệp"
  | "Ngôn tình"
  | "Kỳ ảo"
  | "Kinh dị";

export interface Chapter {
  number: number;
  title: string;
  updatedAt: string;
  content: string[];
}

export interface Story {
  slug: string;
  title: string;
  author: string;
  genre: Genre;
  status: "Hoàn thành" | "Đang ra";
  updatedAt: string;
  views: string;
  coverTone: {
    bg: string;
    accent: string;
    text: string;
  };
  synopsis: string;
  chapters: Chapter[];
}

export const GENRES: Genre[] = [
  "Đời thường",
  "Trinh thám",
  "Tiên hiệp",
  "Ngôn tình",
  "Kỳ ảo",
  "Kinh dị",
];

export const STORIES: Story[] = [
  {
    slug: "tiem-sach-cuoi-hem",
    title: "Tiệm Sách Cuối Hẻm",
    author: "Minh Khuê",
    genre: "Đời thường",
    status: "Hoàn thành",
    updatedAt: "Hôm nay",
    views: "14.2K",
    coverTone: {
      bg: "#EAE3D2",
      accent: "#7C4D3A",
      text: "#2B2118",
    },
    synopsis:
      "Nằm sâu trong con hẻm nhỏ Sài Gòn, tiệm sách cũ của ông Tư chỉ mở cửa vào buổi chiều. Mỗi cuốn sách ở đây đều cất giữ một mảnh ký ức của người chủ cũ — và đôi khi, chúng tự tìm đến đúng người đang cần.",
    chapters: [
      {
        number: 1,
        title: "Mùi giấy cũ và tách trà nhạt",
        updatedAt: "3 ngày trước",
        content: [
          "Con hẻm 42 đường Nguyễn Đình Chiểu có một cái ngách nhỏ đến mức hai chiếc xe máy tránh nhau phải khép cả gương. Cuối ngách là tiệm sách của ông Tư, không biển hiệu đèn led, chỉ có tấm bảng gỗ sơn chữ trắng đã tróc mất nửa nét chữ 'Sách Cũ'.",
          "Tôi tìm đến tiệm vào một buổi chiều mưa dầm tháng Chín. Thực ra lúc đó chỉ định trú mưa, nhưng mùi giấy ngả vàng quyện với hương trà lài thoang thoảng từ bên trong khiến tôi bước hẳn qua bậc thềm.",
          "Ông Tư ngồi sau chiếc bàn gỗ thấp, kính lão trễ xuống sống mũi, tay đang dán lại gáy một cuốn từ điển Pháp-Việt cũ. Thấy khách vào, ông không vồn vã chào mời, chỉ gật nhẹ đầu: 'Cứ xem tự nhiên đi cháu, mưa còn lâu mới tạnh.'",
          "Kệ sách cao chạm trần, xếp kín từ truyện chưởng Kim Dung bìa sờn, tiểu thuyết Tự Lực Văn Đoàn in trước năm 75, cho tới những tập tạp chí Kiến Thức Ngày Nay mỏng dính. Tôi rút đại một cuốn bìa xanh nhạt nằm ở ngăn ngang tầm mắt. Khi mở trang đầu tiên ra, một tờ giấy ghi chú gấp tư rơi xuống nền gạch bông.",
          "Trên tờ giấy là nét chữ bút máy màu tím đã hơi nhòe: 'Gửi người mượn tiếp theo: nếu bạn cũng đang thấy lạc lối ở tuổi hai mươi lăm, nhớ đừng bỏ bữa tối nhé.'",
          "Tôi bật cười thành tiếng. Ông Tư ngước lên nhìn qua gọng kính, nheo mắt: 'Tìm thấy thư cũ à? Tiệm này nhiều lắm. Người ta bán sách đi, đôi khi quên lấy lại mấy thứ kẹp bên trong.'",
        ],
      },
      {
        number: 2,
        title: "Cuốn sổ tay không có tên chủ",
        updatedAt: "2 ngày trước",
        content: [
          "Từ hôm đó, chiều thứ Sáu nào tôi cũng ghé tiệm ông Tư. Không hẳn vì thiếu sách đọc, mà vì ở đó không ai hỏi tôi tháng này lương bao nhiêu, bao giờ lấy vợ, hay dự định tương lai thế nào.",
          "Tuần thứ ba, tôi để ý thấy một cô gái mặc áo sơ mi trắng hay ngồi ở góc gần cửa sổ. Cô ấy không đọc tiểu thuyết mà luôn tìm những cuốn sách về thực vật học hoặc bản đồ cũ. Mỗi lần chọn được cuốn ưng ý, cô lại ghi chép gì đó vào một cuốn sổ nhỏ bọc vải bố.",
          "Một hôm trời sập tối sớm, cô gái vội chạy ra bắt xe buýt khi cơn giông ập tới, để quên cuốn sổ trên chiếc ghế đẩu gỗ. Tôi nhặt lên, định đuổi theo nhưng đầu hẻm đã vắng tanh.",
          "Ông Tư bảo: 'Cứ để lại bàn chú, mai mốt thế nào cô bé cũng quay lại tìm. Con bé tên Lan, làm bên bảo tàng thành phố, tuần nào chẳng ghé.'",
          "Đêm đó về phòng trọ, tôi cứ nghĩ mãi về dòng chữ tím trong cuốn sách lần trước và cuốn sổ bọc vải bố. Hóa ra giữa thành phố ồn ào này, vẫn có những người lặng lẽ giữ thói quen viết tay và đi tìm những thứ chậm rãi như thế.",
        ],
      },
      {
        number: 3,
        title: "Chiều nắng sau cơn mưa cuối mùa",
        updatedAt: "Hôm nay",
        content: [
          "Thứ Bảy tuần sau, khi tôi vừa bước vào tiệm đã thấy Lan ngồi sẵn ở bàn trà. Cuốn sổ bọc vải bố nằm ngay ngắn trước mặt cô, bên cạnh là hai tách trà nóng.",
          "'Chú Tư bảo anh là người nhặt giúp tôi cuốn sổ hôm trước,' Lan nói, giọng nhẹ và rõ. 'Cảm ơn anh nhiều nhé. Mấy ghi chép thực địa trong đó mà mất chắc tôi làm lại mất cả tháng.'",
          "Chúng tôi nói chuyện từ chuyện những hàng cây cổ thụ trên đường Tôn Đức Thắng sắp bị đốn hạ, sang chuyện những tờ giấy kẹp trong sách cũ. Tôi kể cho Lan nghe về mẩu giấy 'đừng bỏ bữa tối' ở tuổi hai mươi lăm.",
          "Lan cười, đôi mắt cong lên: 'Nghe giống lời khuyên của một người rất hiền. Mà gần đây có quán hủ tiếu gõ ngon lắm, anh đã ăn tối chưa?'",
          "Ngoài kia, nắng chiều cuối mùa hắt xiên qua mái tôn cũ, rọi những vệt bụi vàng li ti bay lơ lửng giữa hai dãy kệ sách. Ông Tư vẫn cặm cụi dán gáy sách, giả vờ như không nghe thấy hai đứa trẻ đang rủ nhau đi ăn tối.",
        ],
      },
    ],
  },
  {
    slug: "ho-so-ga-xe-lua-cu",
    title: "Hồ Sơ Ga Xe Lửa Cũ",
    author: "Trần Hải Đăng",
    genre: "Trinh thám",
    status: "Đang ra",
    updatedAt: "1 ngày trước",
    views: "28.6K",
    coverTone: {
      bg: "#263238",
      accent: "#C97B63",
      text: "#ECEFF1",
    },
    synopsis:
      "Mười lăm năm sau vụ mất tích bí ẩn trên chuyến tàu đêm đi Lào Cai, thám tử tư Lâm nhận được một chiếc vé tàu cũ kẹp trong phong bì không địa chỉ người gửi. Con tàu đó giờ đã ngừng chạy, nhưng sự thật thì chưa từng ngủ yên.",
    chapters: [
      {
        number: 1,
        title: "Chiếc vé tàu ngày 14 tháng 11",
        updatedAt: "5 ngày trước",
        content: [
          "Phong bì được nhét dưới khe cửa văn phòng vào khoảng giữa đêm và sáu giờ sáng. Không tem, không dấu bưu điện, chỉ có tên tôi — 'Nguyễn Tùng Lâm' — viết bằng mực đen nét cứng.",
          "Bên trong là một tấm vé tàu hỏa bằng bìa cứng kiểu cũ, loại bấm lỗ ở mép. Chuyến SP3, Hà Nội – Lào Cai, toa số 4, giường 18. Ngày khởi hành in mờ: 14/11/2011.",
          "Tôi ngồi thẫn thờ nhìn tấm vé suốt mười phút. Ngày 14 tháng 11 năm 2011 là đêm mưa lớn làm sạt lở đoạn đường sắt qua Yên Bái. Chuyến SP3 phải dừng khẩn cấp giữa rừng suốt bốn tiếng đồng hồ. Và sáng hôm sau, khi tàu tới ga Lào Cai, hành khách ở giường 18 toa 4 — kỹ sư địa chất Phan Quốc Huy — đã biến mất không dấu vết.",
          "Hồ sơ vụ đó khi ấy khép lại với kết luận 'có thể nạn nhân tự ý rời tàu khi tàu dừng và gặp tai nạn trong rừng'. Nhưng người nhà ông Huy chưa từng tìm thấy thi thể, còn tôi hồi đó mới ra trường, chỉ là cậu thực tập sinh đi phụ việc cho đội điều tra.",
          "Mười lăm năm trôi qua, ai lại gửi tấm vé này cho tôi? Và tại sao mặt sau tấm vé lại có một dãy số viết vội bằng bút chì: '21.482, 104.891'?",
        ],
      },
      {
        number: 2,
        title: "Tọa độ giữa thung lũng",
        updatedAt: "3 ngày trước",
        content: [
          "Dãy số sau tấm vé là tọa độ GPS. Khi nhập lên bản đồ vệ tinh, điểm đánh dấu rơi đúng vào một thung lũng hẹp cách ga Trái Hút chừng bảy cây số về phía tây — nơi không có đường lớn, chỉ có một con suối cạn và vài nếp nhà sàn bỏ hoang.",
          "Trước khi lên đường, tôi tìm gặp ông Vinh, nguyên trưởng tàu chuyến SP3 năm xưa, giờ đã nghỉ hưu và sống trong một căn nhà tập thể gần ga Gia Lâm.",
          "Ông Vinh rót nước chè đặc, bàn tay hơi run khi nhìn tấm vé tôi đặt lên bàn. Ông im lặng hồi lâu rồi mới khẽ thở dài: 'Cậu Lâm này, đêm đó không chỉ có một người xuống tàu đâu.'",
          "'Ý bác là sao?' tôi hỏi, người hơi chồm về phía trước.",
          "'Lúc tàu dừng vì sạt lở, trời tối như mực, mưa quất rát mặt. Tôi cầm đèn pin đi kiểm tra các toa thì thấy cửa lên xuống cuối toa 4 hé mở. Dưới bậc thang có dấu bùn của hai đôi giày khác nhau. Một đôi đế bằng, một đôi ủng đi rừng. Nhưng sáng ra điểm danh, chỉ thiếu mỗi ông Huy.'",
        ],
      },
      {
        number: 3,
        title: "Người gác ghi năm cũ",
        updatedAt: "1 ngày trước",
        content: [
          "Chuyến tàu sáng đưa tôi ngược lên Yên Bái. Trời đầu đông mù sương, hai bên đường ray cỏ dại mọc um tùm phủ kín những thanh tà vẹt gỗ cũ thay ra từ đợt nâng cấp tuyến.",
          "Ga Trái Hút buổi trưa vắng ngắt. Tôi tìm đến trạm gác ghi phía bắc, nơi ông Năm — người đã gác chắn ở đoạn này suốt ba mươi năm — đang ngồi sửa lại chiếc đèn tín hiệu.",
          "Khi tôi nhắc đến đêm 14/11/2011 và đưa bức ảnh cũ của kỹ sư Phan Quốc Huy ra, ông Năm khựng lại. Ông không nhìn vào mặt ông Huy, mà nhìn chằm chằm vào chiếc ba lô vải bạt đeo trên vai người kỹ sư trong ảnh.",
          "'Cái ba lô có khâu miếng vải đỏ ở quai này...' ông Năm lẩm bẩm. 'Sáng hôm sau khi trời hửng, tôi đi tuần đường thì thấy một người đàn ông mặc áo mưa bộ đội vác đúng cái ba lô này đi dọc bờ suối về phía bản Làng Cù. Tôi tưởng người đi kiểm lâm nên không hỏi.'",
          "Tim tôi đập mạnh một nhịp. Nếu kỹ sư Huy bị hại, kẻ kia đã lấy đi thứ gì trong chiếc ba lô đó? Và quan trọng hơn: người vừa gửi tấm vé cho tôi ngày hôm qua là ai — nhân chứng còn sống, hay chính hung thủ muốn kết thúc một câu chuyện đã kéo dài quá lâu?",
        ],
      },
    ],
  },
  {
    slug: "van-kiem-quy-tong",
    title: "Vạn Kiếm Quy Tông",
    author: "Thanh Phong Tử",
    genre: "Tiên hiệp",
    status: "Đang ra",
    updatedAt: "2 giờ trước",
    views: "52.1K",
    coverTone: {
      bg: "#213832",
      accent: "#C8A96A",
      text: "#F2EFE9",
    },
    synopsis:
      "Thiếu niên gác thư viện ở ngoại môn Thanh Vân Tông vô tình nhặt được thanh kiếm gỉ sét không có kiếm linh. Trong thời đại ai cũng truy cầu thần binh pháp bảo, hắn chỉ dùng thanh sắt vụn ấy để chẻ củi, cho đến ngày sơn môn gặp đại kiếp.",
    chapters: [
      {
        number: 1,
        title: "Thanh kiếm gỉ ở Tàng Kinh Các",
        updatedAt: "4 ngày trước",
        content: [
          "Ở ngoại môn Thanh Vân Tông, việc nhàn nhất nhưng cũng bạc bẽo nhất chính là quét dọn tầng dưới cùng của Tàng Kinh Các. Nơi đó không có công pháp huyền diệu, chỉ toàn địa chí cũ, sổ sách thu chi từ ba trăm năm trước và những món binh khí hỏng chờ đem nung lại.",
          "Lục Trần năm nay mười bảy tuổi, tư chất bình thường, linh căn tạp nham nên nhập môn bốn năm vẫn chỉ dừng ở Luyện Khí tầng ba. Người đồng môn khinh thường, gọi hắn là 'Lục mọt sách', nhưng hắn lại thấy bằng lòng. Ở đây yên tĩnh, mỗi tháng vẫn lĩnh đủ ba khối hạ phẩm linh thạch.",
          "Chiều hôm ấy, khi dọn dẹp đống sắt vụn sau kệ sách mục, Lục Trần chạm tay vào một thanh đoản kiếm đen sì, lưỡi sứt mẻ, vỏ gỗ đã mục nát phân nửa. Lạ ở chỗ, dù phủ đầy bụi nhưng khi cầm lên, thanh kiếm nặng trịch như núi đá, hoàn toàn không tương xứng với kích thước của nó.",
          "Hắn thử rót một tia linh khí vào thân kiếm. Không có kiếm minh, không có hào quang chói lòa như trong thoại bản vẫn kể. Tia linh khí vừa chạm vào liền biến mất không tăm tích, như giọt nước rơi xuống sa mạc.",
          "'Quả nhiên là đồ bỏ đi,' Lục Trần lắc đầu, tiện tay giắt sau lưng mang về viện nhỏ. Hắn nghĩ thầm, thân kiếm nặng thế này, ngày mai đem ra chẻ mấy khúc củi thông cứng đầu cũng đỡ tốn sức.",
        ],
      },
      {
        number: 2,
        title: "Một nhát chém không tiếng động",
        updatedAt: "2 ngày trước",
        content: [
          "Sáng sớm hôm sau, sương núi Thanh Vân còn chưa tan hết, Lục Trần vác bó củi khô ra sau bếp. Hắn rút thanh kiếm gỉ, thuận tay bổ xuống một gốc tùng đá cứng như sắt.",
          "Không có tiếng 'rắc' giòn tan. Khúc gỗ tùng tách làm đôi mượt mà như cắt đậu hũ, mặt cắt phẳng lì bóng loáng đến mức soi được cả bóng mây trên trời.",
          "Lục Trần ngẩn người, nhìn thanh kiếm trên tay rồi lại nhìn khúc gỗ. Hắn thử vung nhẹ một đường ngang vào không khí. Gió không rít, bụi không bay, nhưng một chiếc lá khô cách đó ba trượng đang rơi xuống bỗng lặng lẽ tách làm hai mảnh.",
          "Hắn bỗng nhớ tới một dòng chú nhỏ từng đọc lướt qua trong cuốn 'Thượng Cổ Kiếm Phổ' rách nát ở góc thư viện: 'Kiếm chí cực, vô thanh vô tức, bất hiển sơn lộ thủy. Kiếm phàm thì rít gió, kiếm thánh thì lặng thinh.'",
          "Ngoài cổng viện bỗng vang lên tiếng bước chân gấp gáp. Tiếng chuông cảnh báo của nội môn — thứ âm thanh ba mươi năm chưa từng vang lên — bất ngờ ngân dài giữa tầng mây.",
        ],
      },
      {
        number: 3,
        title: "Mây đen phủ đỉnh Thanh Vân",
        updatedAt: "2 giờ trước",
        content: [
          "Khi Lục Trần chạy ra tới quảng trường ngoại môn, bầu trời phía đông đã bị nhuộm đen bởi ba chiếc chiến thuyền khổng lồ mang cờ hiệu Huyết Sát Giáo.",
          "Trưởng lão chấp pháp bị đánh trọng thương, ngã xuống bậc thềm đá trắng, máu tươi nhuộm đỏ vạt áo đạo bào. Đệ tử nội môn tuy đông nhưng trận pháp hộ sơn đã bị nội gián phá từ bên trong, từng lớp phòng ngự sụp đổ như ngói vỡ.",
          "Tên phó giáo chủ Huyết Sát Giáo đứng trên mũi thuyền, tu vi Kim Đan hậu kỳ tỏa ra uy áp nghẹt thở, cười lớn: 'Thanh Vân Tông tự xưng kiếm đạo đệ nhất, hôm nay ngay cả một người đỡ nổi ba chiêu của bản tọa cũng không có sao?'",
          "Đám đệ tử trẻ tuổi run rẩy lùi lại. Lục Trần đứng ở hàng cuối cùng, bàn tay vô thức siết chặt chuôi thanh kiếm gỉ bọc vải thô. Trong đan điền vốn bình lặng suốt mười bảy năm của hắn, bỗng vang lên một tiếng ngân trầm thấp, cổ xưa như tiếng vọng từ vạn năm trước.",
          "Hắn bước ra khỏi đám đông, đi từng bước chậm rãi lên bậc đá. Thanh kiếm gỉ rời vỏ, không ánh sáng, không sát khí, chỉ có gió núi bỗng nhiên ngừng thổi.",
        ],
      },
    ],
  },
  {
    slug: "mua-ha-khong-co-tieng-ve",
    title: "Mùa Hạ Không Có Tiếng Ve",
    author: "An Nhiên",
    genre: "Ngôn tình",
    status: "Hoàn thành",
    updatedAt: "4 ngày trước",
    views: "19.4K",
    coverTone: {
      bg: "#F2E2DC",
      accent: "#9E5146",
      text: "#332220",
    },
    synopsis:
      "Thư và Minh từng là bạn cùng bàn suốt ba năm cấp ba ở thành phố biển. Mùa hè năm thi đại học, một lời hẹn chưa kịp nói thành câu đã kéo dài thành bảy năm xa cách. Gặp lại nhau ở sân bay Đà Nẵng, cả hai đều không còn là những đứa trẻ năm nào.",
    chapters: [
      {
        number: 1,
        title: "Chuyến bay trễ giờ",
        updatedAt: "6 ngày trước",
        content: [
          "Sân bay Đà Nẵng buổi chiều tháng Sáu mưa rả rích. Bảng điện tử vừa nhấp nháy dòng chữ đỏ thông báo chuyến bay về Hà Nội hoãn thêm bốn mươi phút.",
          "Minh Thư kéo chiếc vali nhỏ ra hàng ghế gần cửa kính, định mua một ly cà phê sữa đá cho đỡ buồn ngủ. Lúc cúi xuống nhặt chiếc vé máy bay vừa rơi, một đôi giày thể thao màu xám dừng lại ngay trước mũi giày cô.",
          "'Thư?'",
          "Giọng nói trầm và hơi khàn ấy khiến cô khựng lại hai giây. Ngẩng đầu lên, trước mặt là Hoàng Minh — cao hơn xưa một chút, vai rộng hơn, mặc chiếc áo phông đen giản dị, tay vẫn đeo chiếc đồng hồ dây dù cũ kỹ mà cô từng thấy từ hồi lớp mười hai.",
          "'Minh đấy à?' Thư đứng dậy, tự nhiên mỉm cười, dù trong lòng có chút gợn sóng nhẹ. 'Cậu cũng bay chuyến năm giờ à?'",
          "'Ừ, đi công tác dưới Hội An mấy hôm. Không ngờ lại gặp cậu ở đây.' Minh nhìn đồng hồ, rồi nhìn sang quầy nước. 'Còn bốn mươi phút nữa mới lên máy bay. Cậu uống gì không, tớ mời.'",
        ],
      },
      {
        number: 2,
        title: "Ngăn bàn số 3 dãy giữa",
        updatedAt: "5 ngày trước",
        content: [
          "Ngồi đối diện nhau ở góc quán nhỏ, mùi cà phê rang quyện với tiếng mưa gõ lộp bộp lên mái kính khiến khoảng thời gian bảy năm bỗng dưng thu hẹp lại.",
          "Họ không nhắc ngay về chuyện ngày xưa. Minh hỏi thăm chuyện Thư làm biên tập viên xuất bản có vất vả không, còn Thư hỏi công việc kiến trúc sư của Minh có hay phải đi tỉnh dài ngày.",
          "Mãi đến khi ly cà phê đã vơi nửa, Minh mới xoay nhẹ chiếc cốc giấy trên bàn, hỏi khẽ: 'Hồi đó cậu đột ngột chuyển hồ sơ vào Sài Gòn học, sao không nói với tớ một câu?'",
          "Thư nhìn ra ngoài đường băng mờ hơi nước. Mùa hạ năm mười tám tuổi ấy, thành phố biển nóng hầm hập, nhưng sân trường lại im ắng lạ thường vì mấy cây phượng bị chặt bớt sau bão. Ngày công bố điểm chuẩn, cô đã đứng trước cổng nhà Minh gần nửa tiếng, định đưa cho cậu chiếc móc khóa mua ở hiệu sách, nhưng cuối cùng lại thấy Minh đang cười nói vui vẻ với nhóm bạn cùng lớp bên kia đường. Cô sợ mình nói ra rồi, ngay cả tình bạn cũng chẳng giữ được.",
          "'Lúc đó tớ nghĩ mình đi sớm một chút cho quen môi trường,' Thư đáp, giọng bình thản hơn chính cô tưởng. 'Với lại ai cũng có con đường riêng mà.'",
          "Minh nhìn cô rất lâu, ánh mắt không trách móc, chỉ có chút tiếc nuối mơ hồ: 'Hôm nhận giấy báo nhập học, tớ tìm cậu suốt cả buổi chiều. Đến nhà thì bác gái bảo cậu lên tàu đi từ sáng rồi.'",
        ],
      },
      {
        number: 3,
        title: "Ghế 14B và 14C",
        updatedAt: "4 ngày trước",
        content: [
          "Loa sân bay vang lên thông báo mời hành khách ra cửa lên máy bay. Cả hai cùng đứng dậy, bước song song qua dãy hành lang dài.",
          "Lúc lên máy bay, Minh đi sau Thư hai hàng ghế. Khi Thư vừa cất vali lên khoang hành lý phía trên và ngồi xuống ghế 14B cạnh cửa sổ, Minh bước tới, nhìn tấm vé trên tay rồi chỉ sang ghế 14C ngay bên cạnh.",
          "'Trùng hợp thật,' Minh nói, khóe môi khẽ nhếch lên. 'Hay là cậu đổi chỗ với bạn tớ?'",
          "Thư bật cười: 'Làm gì có phép màu nào khéo thế. Chắc cậu đổi với anh ngồi cạnh tớ lúc xếp hàng chứ gì.'",
          "Minh không chối, chỉ thắt dây an toàn rồi quay sang nhìn cô: 'Bảy năm trước tớ lỡ mất một buổi chiều rồi. Lần này bay có hơn một tiếng thôi, cho tớ ngồi cạnh nói nốt mấy chuyện còn dang dở nhé.'",
          "Máy bay bắt đầu lăn bánh ra đường băng. Ngoài ô cửa sổ, cơn mưa chiều dần tạnh, để lộ vệt nắng cam nhạt cuối chân trời. Thư gật đầu nhẹ, lòng bỗng thấy nhẹ bẫng như mùa hạ năm nào chưa từng đi qua.",
        ],
      },
    ],
  },
  {
    slug: "thanh-pho-duoi-day-suong",
    title: "Thành Phố Dưới Đáy Sương",
    author: "Lê Minh Vũ",
    genre: "Kỳ ảo",
    status: "Đang ra",
    updatedAt: "3 ngày trước",
    views: "11.8K",
    coverTone: {
      bg: "#343D46",
      accent: "#7E9A9A",
      text: "#F0F4F8",
    },
    synopsis:
      "Mỗi khi sương mù dày đặc phủ kín Đà Lạt sau nửa đêm, một tuyến xe buýt không có trong lịch trình sẽ xuất hiện ở bến cũ. Những người bước lên chuyến xe ấy sẽ đi xuống một thành phố khác — nơi thời gian trôi chậm hơn mặt đất gấp mười lần.",
    chapters: [
      {
        number: 1,
        title: "Chuyến xe lúc 0 giờ 15",
        updatedAt: "5 ngày trước",
        content: [
          "Khánh làm ca đêm ở một khách sạn nhỏ gần hồ Xuân Hương. Thói quen của cậu là tan ca lúc nửa đêm sẽ đi bộ qua con dốc vắng về phòng trọ ở khu Hòa Bình.",
          "Đêm thứ Ba, sương mù xuống đặc quánh đến mức đứng cách năm bước chân đã không thấy rõ bóng đèn đường. Khi đi ngang trạm xe buýt cũ vốn đã bỏ không từ hai năm nay, Khánh bỗng thấy ánh đèn vàng ấm hắt ra từ một chiếc xe buýt sơn màu xanh rêu đang đỗ sát lề.",
          "Trên kính trước không ghi số tuyến, chỉ có một tấm biển gỗ nhỏ viết tay: 'Xuống Đáy Sương'.",
          "Lạ thay, cái lạnh cắt da của đêm cao nguyên dường như không chạm tới chỗ chiếc xe đậu. Cửa xe khẽ mở, người tài xế đội mũ lưỡi trai cũ quay sang nhìn Khánh, giọng ôn tồn: 'Lên không cháu? Sương dày thế này đi bộ dễ lạc lắm.'",
          "Không hiểu sao, đôi chân mỏi nhừ sau ca trực tám tiếng tự động bước lên bậc xe. Giá vé không tính bằng tiền — bác tài xế chỉ đưa cho Khánh một mảnh lá thông khô và bảo: 'Giữ kỹ, lát quay về thì đưa lại cho chú.'",
        ],
      },
      {
        number: 2,
        title: "Phố đèn lồng và đồng hồ chạy ngược",
        updatedAt: "3 ngày trước",
        content: [
          "Xe chạy xuống dốc chừng mười phút thì lớp sương mù trắng đục bỗng tách ra hai bên như bức rèm nhung. Trước mắt Khánh hiện ra một thị trấn lát đá cuội, hai bên đường thắp đầy đèn lồng giấy dầu tỏa ánh sáng dịu như nắng thu.",
          "Không có tiếng còi xe, chỉ có tiếng nước chảy róc rách dưới những cây cầu gỗ nhỏ và tiếng chuông gió bằng đồng kêu lanh canh trong gió nhẹ.",
          "Khánh bước xuống ở bến giữa chợ đêm. Những người đi lại trên phố mặc đủ kiểu trang phục — có người mặc áo dài cổ đứng từ thế kỷ trước, có người mặc áo khoác dạ kiểu thập niên 90, lại có cả những cô cậu sinh viên đeo tai nghe giống hệt thời nay.",
          "Một bà cụ bán bánh ống nóng hổi bên vệ đường mỉm cười đưa cho Khánh một chiếc bánh còn bốc khói: 'Người mới xuống lần đầu à? Ở đây người ta hay xuống để tìm lại những thứ mình đánh rơi trên mặt đất: một câu nói lỡ, một giấc mơ bỏ dở, hay chỉ là một đêm ngủ ngon.'",
          "Khánh nhìn chiếc đồng hồ đeo tay của mình. Kim giây vẫn chạy, nhưng dường như mỗi nhịp tích tắc kéo dài bằng cả một hơi thở sâu.",
        ],
      },
    ],
  },
  {
    slug: "ngoi-nha-cuoi-vuon-nhan",
    title: "Ngôi Nhà Cuối Vườn Nhãn",
    author: "Hoàng Lan",
    genre: "Kinh dị",
    status: "Hoàn thành",
    updatedAt: "1 tuần trước",
    views: "23.5K",
    coverTone: {
      bg: "#23201E",
      accent: "#A6634B",
      text: "#EAE4DC",
    },
    synopsis:
      "Về quê ăn giỗ ông nội, Nam được giao nhiệm vụ dọn dẹp gian nhà ngang bỏ khóa suốt mười năm ở cuối vườn nhãn. Trên xà nhà bằng gỗ lim, cậu tìm thấy một chiếc hộp thiếc đựng bảy bức ảnh cũ — tất cả đều chụp cùng một góc sân, nhưng bóng người đứng ở cửa sổ lại mỗi lúc một gần hơn.",
    chapters: [
      {
        number: 1,
        title: "Chìa khóa đồng bị rỉ",
        updatedAt: "9 ngày trước",
        content: [
          "Làng tôi nằm ven sông Đáy, nhà nào cũng có một khoảng vườn rộng trồng nhãn lồng. Gian nhà ngang của ông nội nằm tách biệt ở cuối vườn, lưng quay ra bờ ao bèo tấm phủ kín.",
          "Từ ngày tôi lên lớp năm, chú út chuyển ra thành phố, gian nhà đó khóa cửa im ỉm. Người lớn trong nhà dặn lũ trẻ không được bén mảng ra đấy chơi vì 'nhà cũ dễ sập, lại nhiều rắn rết'. Nhưng ai cũng biết, tối tối đi ngang qua vườn nhãn, thỉnh thoảng vẫn nghe tiếng chốt cửa gỗ cọt kẹt như có người đẩy nhẹ từ bên trong.",
          "Chiều hai mươi chín Tết năm nay, bố tôi bị đau lưng nên sai tôi cầm chùm chìa khóa đồng ra mở cửa gian nhà ngang để quét mạng nhện, lấy mấy bộ bàn ghế gỗ cũ ra dùng.",
          "Ổ khóa đồng rỉ xanh bám chặt, tôi phải nhỏ dầu hỏa rồi vặn mạnh hai lần mới bật ra. Cánh cửa gỗ lim mở hé, một luồng khí lạnh ẩm mốc xộc thẳng ra ngoài, mang theo mùi hương trầm cũ kỹ lẫn mùi bùn ao.",
          "Ánh nắng chiều yếu ớt rọi vào nền gạch Bát Tràng phủ bụi dày. Điều đầu tiên khiến tôi khựng lại là trên nền bụi ấy... có một hàng dấu chân trần nhỏ xíu đi từ giữa nhà thẳng vào góc buồng tối.",
        ],
      },
      {
        number: 2,
        title: "Bảy tấm ảnh trong hộp thiếc",
        updatedAt: "8 ngày trước",
        content: [
          "Tôi tự trấn an rằng chắc là dấu chân mèo hoang hoặc chuột cống, dù rõ ràng kích thước dấu chân ấy giống bàn chân một đứa trẻ chừng sáu bảy tuổi.",
          "Trong lúc quét mạng nhện trên xà nhà, đầu cán chổi chạm phải một vật cứng bằng kim loại giấu sau thanh kèo gỗ. Một chiếc hộp thiếc đựng bánh quy kiểu cũ rơi xuống nền đất, nắp bật tung.",
          "Bên trong không có vàng bạc gì, chỉ có bảy tấm ảnh đen trắng khổ nhỏ, viền răng cưa đã ngả màu ố vàng.",
          "Tôi nhặt lên xem từng tấm. Cả bảy tấm đều chụp mặt tiền gian nhà ngang này, chụp từ phía gốc nhãn lớn ngoài sân. Ở tấm đầu tiên, khung cửa sổ gỗ bên trái đóng kín. Sang tấm thứ hai, cửa sổ hé mở, thấp thoáng bóng một người mặc áo bà ba tối màu đứng bên trong.",
          "Đến tấm thứ năm, thứ sáu, bóng người đó không còn đứng trong nhà nữa, mà đã đứng ngay bậc thềm cửa chính, đầu hơi nghiêng nhìn thẳng vào ống kính. Còn ở tấm thứ bảy — tấm cuối cùng — bậc thềm trống không, chỉ có một bàn tay gầy guộc đặt hờ lên vai người chụp ảnh ở góc dưới bên phải khung hình.",
        ],
      },
      {
        number: 3,
        title: "Tiếng gọi ngoài bờ ao",
        updatedAt: "1 tuần trước",
        content: [
          "Tay tôi lạnh toát. Ngoài vườn, gió bấc thổi qua tán nhãn rào rạt, trời bắt đầu sập tối nhanh hơn bình thường.",
          "Tôi vội vã nhét bảy tấm ảnh vào hộp thiếc, định đóng cửa chạy thẳng lên nhà trên thì sau lưng bỗng vang lên tiếng nước khuấy nhẹ dưới bờ ao.",
          "'Anh Nam ơi...' Giọng nói non nớt vang lên từ phía cửa sổ gian buồng tối, rõ mồn một như ngay sát mang tai.",
          "Tôi không dám quay đầu lại, một mạch lao ra sân, đóng sầm cánh cửa gỗ lim lại rồi bấm vội ổ khóa đồng. Lúc chạy băng qua vườn nhãn lên tới sân gạch nhà trên, bố tôi đang ngồi chẻ lạt ngoài hiên ngẩng lên hỏi: 'Sao mặt mày cắt không còn giọt máu thế kia?'",
          "Tôi chìa chiếc hộp thiếc ra. Bố tôi cầm lấy, mở nắp nhìn thoáng qua bảy tấm ảnh rồi thở dài một hơi rất nặng. Ông bảo đó là ảnh chú út chụp hồi còn trẻ, trước khi ngôi nhà này được bán lại cho ông nội tôi. Người trong ảnh là đứa con gái út của chủ cũ, mất vì đuối nước ở cái ao sau vườn từ hơn bốn mươi năm trước.",
          "Sáng mùng Một Tết, bố tôi mời thầy về làm lễ hóa giải và lấp hẳn cái ao bèo phía sau, dựng một ban thờ nhỏ hướng ra sông. Từ bận đó trở đi, đi qua vườn nhãn vào ban đêm, không còn ai nghe thấy tiếng chốt cửa cọt kẹt nữa.",
        ],
      },
    ],
  },
];

export function getAllStories(): Story[] {
  return STORIES;
}

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export function getChapterByNumber(
  story: Story,
  chapterNumber: number
): Chapter | undefined {
  return story.chapters.find((c) => c.number === chapterNumber);
}
