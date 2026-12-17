export type Genre =
  | "Tiên hiệp"
  | "Huyền huyễn"
  | "Light Novel"
  | "Ngôn tình"
  | "Trinh thám"
  | "Đô thị"
  | "Dị giới"
  | "Hệ thống";

export type Origin = "Trung Quốc" | "Nhật Bản" | "Hàn Quốc";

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
  translator: string;
  origin: Origin;
  genre: Genre;
  status: "Hoàn thành" | "Đang cập nhật";
  updatedAt: string;
  views: string;
  viewsCount: number;
  votes: number;
  rating: number;
  coverImage: string;
  coverTone: {
    bg: string;
    accent: string;
    text: string;
  };
  synopsis: string;
  chapters: Chapter[];
}

export const GENRES: Genre[] = [
  "Tiên hiệp",
  "Huyền huyễn",
  "Light Novel",
  "Ngôn tình",
  "Trinh thám",
  "Đô thị",
  "Dị giới",
  "Hệ thống",
];

export const ORIGINS: Origin[] = ["Trung Quốc", "Nhật Bản", "Hàn Quốc"];

export const STORIES: Story[] = [
  {
    slug: "kiem-lai-thien-ngoai",
    title: "Kiếm Lai Thiên Ngoại",
    author: "Phong Hỏa Hí Chư Hầu",
    translator: "Mây Trắng",
    origin: "Trung Quốc",
    genre: "Tiên hiệp",
    status: "Hoàn thành",
    updatedAt: "2 giờ trước",
    views: "128.4K",
    viewsCount: 128400,
    votes: 4820,
    rating: 4.9,
    coverImage: "/covers/kiem-lai-thien-ngoai.jpg",
    coverTone: {
      bg: "#213832",
      accent: "#C8A96A",
      text: "#F2EFE9",
    },
    synopsis:
      "Thiếu niên gác Tàng Kinh Các ở ngoại môn Thanh Vân Tông vô tình nhặt được thanh đoản kiếm gỉ sét không có kiếm linh. Trong thời đại ai cũng truy cầu thần binh pháp bảo, hắn chỉ dùng thanh sắt vụn ấy để chẻ củi, cho đến ngày sơn môn gặp đại kiếp.",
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
          "'Quả nhiên là đồ bỏ đi,' Lục Trần lắc đầu, tiện tay giắt sau lưng mang về tiểu viện. Hắn nghĩ thầm, thân kiếm nặng thế này, ngày mai đem ra chẻ mấy khúc củi thông cứng đầu cũng đỡ tốn sức.",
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
    slug: "ky-uc-tiem-ca-phe-mua",
    title: "Ký Ức Tiệm Cà Phê Mưa",
    author: "Morisaki Haruki",
    translator: "Hako Team",
    origin: "Nhật Bản",
    genre: "Light Novel",
    status: "Hoàn thành",
    updatedAt: "5 giờ trước",
    views: "94.2K",
    viewsCount: 94200,
    votes: 3910,
    rating: 4.8,
    coverImage: "/covers/ky-uc-tiem-ca-phe-mua.jpg",
    coverTone: {
      bg: "#EAE3D2",
      accent: "#7C4D3A",
      text: "#2B2118",
    },
    synopsis:
      "Nằm sâu trong con ngõ nhỏ khu Shimokitazawa ở Tokyo, tiệm cà phê 'Shigure' chỉ mở cửa vào những ngày trời đổ mưa. Người ta đồn rằng khi uống cạn tách cà phê pha phin ở đây, bạn có thể viết một lá thư gửi về quá khứ — nhưng tuyệt đối không được thay đổi kết cục.",
    chapters: [
      {
        number: 1,
        title: "Chuông gió đồng ở Shimokitazawa",
        updatedAt: "3 ngày trước",
        content: [
          "Mùa mưa tháng Sáu ở Tokyo luôn đến theo một cách lặng lẽ đến khó chịu. Không có những tiếng sấm rền vang, chỉ có màn mưa bụi giăng kín từ sáng sớm đến tận đêm khuya, phủ lên đường ray tàu điện Odakyu một lớp hơi nước xám bạc.",
          "Tôi rẽ vào con ngõ nhỏ sau nhà ga Shimokitazawa để tránh cơn gió lạnh. Cuối ngõ, dưới mái hiên gỗ sẫm màu, một tấm bảng nhỏ viết tay bằng phấn trắng treo hờ hững: 'Hôm nay mở cửa — Cà phê Shigure'.",
          "Đẩy cánh cửa gỗ nặng trịch, tiếng chuông đồng vang lên thanh thoát. Mùi hạt cà phê Ethiopia rang vừa quyện với mùi gỗ tuyết tùng ấm áp ập tới, xua tan ngay cái ẩm ướt của buổi chiều muộn.",
          "Đứng sau quầy bar là một người phụ nữ trạc bốn mươi tuổi, tóc búi gọn, mặc tạp dề vải lanh màu chàm. Cô ấy không tỏ ra ngạc nhiên khi thấy một cậu sinh viên ướt sũng bước vào, chỉ khẽ cúi đầu: 'Quý khách dùng cà phê nóng chứ?'",
          "Tôi ngồi xuống chiếc ghế gỗ ở góc phòng. Trên mặt bàn đặt sẵn một tập giấy viết thư màu kem và một cây bút máy ngòi mảnh. Lúc ấy tôi vẫn chưa biết tờ giấy ấy không dùng để ghi chép thông thường.",
        ],
      },
      {
        number: 2,
        title: "Lá thư không có tem",
        updatedAt: "2 ngày trước",
        content: [
          "Khi tách cà phê nóng hổi được đặt xuống trước mặt, làn khói mỏng bốc lên mang theo hương cam thoang thoảng. Chủ quán nhẹ nhàng đẩy cây bút máy về phía tôi.",
          "'Ở Shigure có một quy tắc nhỏ,' cô ấy nói, giọng điềm tĩnh như thể đã lặp lại câu này hàng trăm lần. 'Trong lúc cà phê còn ấm, nếu có điều gì từng muốn nói với ai đó trong quá khứ mà chưa kịp nói, cậu có thể viết xuống tờ giấy này.'",
          "Tôi bật cười khẽ, tưởng đây chỉ là một dịch vụ thú vị của mấy quán cà phê cổ ở Tokyo. Nhưng khi nhìn thấy nét chữ trên cuốn sổ lưu niệm đặt bên cạnh — hàng chục bức thư với ngày tháng từ thập niên 90 đến tận năm ngoái — bàn tay tôi tự nhiên dừng lại.",
          "Tôi nhấp một ngụm cà phê. Vị đắng dịu lan tỏa, rồi bỗng dưng ký ức về mùa đông năm ngoái ở Kyoto ùa về rõ mồn một: tiếng tàu Shinkansen rời ga, và câu xin lỗi tôi đã nuốt ngược vào trong lòng.",
          "Tôi mở nắp bút máy, đặt ngòi bút xuống trang giấy kem.",
        ],
      },
      {
        number: 3,
        title: "Tạnh mưa lúc hoàng hôn",
        updatedAt: "5 giờ trước",
        content: [
          "Khi tôi viết xong dòng cuối cùng, tách cà phê trên bàn vừa vặn nguội đi. Chủ quán nhận lấy tờ giấy đã gấp gọn, đặt vào chiếc hộp gỗ sơn mài đen phía sau quầy.",
          "'Lá thư sẽ đến đúng nơi cần đến, nhưng quá khứ sẽ không đổi khác đâu,' cô ấy mỉm cười nhẹ. 'Chỉ có lòng người hiện tại là nhẹ nhõm hơn một chút thôi.'",
          "Bước ra khỏi tiệm, tôi ngạc nhiên nhận ra bầu trời phía tây Tokyo đã hửng nắng. Những vũng nước đọng trên mặt đường lát đá phản chiếu ánh chiều tà màu hổ phách. Tiếng tàu điện chạy ngang qua cầu vượt vang lên đều đặn, và lần đầu tiên sau cả năm trời, tôi thấy bước chân mình không còn nặng nề nữa.",
        ],
      },
    ],
  },
  {
    slug: "tho-san-hang-f-tang-99",
    title: "Thợ Săn Hạng F Tỉnh Thức Ở Tầng 99",
    author: "Kang Tae-ho",
    translator: "Lục Đạo",
    origin: "Hàn Quốc",
    genre: "Hệ thống",
    status: "Đang cập nhật",
    updatedAt: "1 ngày trước",
    views: "112.0K",
    viewsCount: 112000,
    votes: 4150,
    rating: 4.7,
    coverImage: "/covers/tho-san-hang-f-tang-99.jpg",
    coverTone: {
      bg: "#263238",
      accent: "#C97B63",
      text: "#ECEFF1",
    },
    synopsis:
      "Bị đồng đội bỏ rơi trong Hầm Ngục Đỏ ở Seoul để làm mồi nhử, Kang Min-jun — một thợ săn hạng F chỉ có kỹ năng khuân vác — bất ngờ kích hoạt được Giao Ước Tháp Cổ. Khi cánh cổng mở ra sau ba năm, thứ bước ra không còn là cậu thanh niên yếu ớt năm nào.",
    chapters: [
      {
        number: 1,
        title: "Tiếng cửa đá khép lại",
        updatedAt: "5 ngày trước",
        content: [
          "Trong thế giới của các Thợ Săn tại Hàn Quốc, hạng F đồng nghĩa với phế vật. Không có ma lực bùng nổ, không có kỹ năng chiến đấu, công việc duy nhất của Kang Min-jun là vác balo tiếp tế nặng bốn mươi ký đi sau lưng các đội thám hiểm cấp B ở khu Gangnam.",
          "Chuyến đi vào Hầm Ngục Đỏ cấp C hôm đó vốn chỉ là một hợp đồng dọn dẹp thông thường. Cho đến khi cánh cổng biến dị thành màu đen sẫm và con Hắc Lang chúa cấp A lao ra từ màn sương.",
          "'Min-jun, giữ chặt cửa hông giúp bọn tôi mười giây!' Tiếng hét của đội trưởng Park vang lên, ngay sau đó là tiếng bước chân rút lui dồn dập. Cánh cửa đá dày nửa mét từ từ hạ xuống, khóa chặt lối thoát duy nhất trước mắt cậu.",
          "Min-jun quỳ sụp xuống nền đá lạnh buốt, thanh dao găm rỉ sét trên tay run bần bật. Đúng khoảnh khắc bóng tối của con quái vật phủ xuống đỉnh đầu, một bảng thông báo màu xanh lam trong suốt bất ngờ hiện ra giữa không trung.",
          "[Phát hiện ý chí sinh tồn vượt ngưỡng. Hệ Thống Tháp Cổ — Tầng 99 xin được liên kết với ký chủ.]",
        ],
      },
      {
        number: 2,
        title: "Phần thưởng từ tầng cao nhất",
        updatedAt: "3 ngày trước",
        content: [
          "Khác với những thợ săn thức tỉnh thông thường phải leo từ tầng 1 lên, lỗi đồng bộ không gian đã ném thẳng Min-jun vào phòng thử luyện của Tầng 99 — nơi chỉ toàn những cổ vật bị lãng quên.",
          "Không có quái vật khổng lồ ngay trước mắt, chỉ có một bức tượng hiệp sĩ cụt tay cầm thanh đại kiếm bằng đá đen và dòng chữ khắc trên bệ: 'Nhấc được nó trong ba mươi ngày, ngươi sẽ kế thừa toàn bộ.'",
          "Ngày đầu tiên, Min-jun không làm thanh kiếm nhúc nhích dù chỉ một milimet. Ngày thứ mười, lòng bàn tay cậu rách toạc, máu thấm đỏ chuôi đá lạnh ngắt.",
          "Đến ngày thứ hai mươi chín, khi thanh kiếm đá phát ra tiếng 'cạch' nhẹ và nhấc bổng khỏi bệ thờ, toàn bộ chỉ số sức mạnh vốn dừng ở mức 5 suốt bốn năm của Min-jun đồng loạt nhảy vọt không ngừng.",
        ],
      },
      {
        number: 3,
        title: "Trở lại Seoul",
        updatedAt: "1 ngày trước",
        content: [
          "Ba năm sau, cánh cổng Hầm Ngục Đỏ từng bị Hiệp Hội Thợ Săn Hàn Quốc niêm phong bất ngờ rung chuyển dữ dội. Đội trực chiến đứng bên ngoài lập tức giương vũ khí, chuẩn bị tinh thần đối đầu với một đợt bùng phát ma thú.",
          "Thế nhưng từ trong màn sáng xanh, chỉ có một người đàn ông mặc áo khoác đen sờn cũ bước ra. Cậu nhìn ánh đèn neon rực rỡ của Seoul về đêm, khẽ hít một hơi không khí lạnh.",
          "Trên chiếc máy đo ma lực cầm tay của nhân viên trực cổng, kim chỉ số vừa chạm mức tối đa liền phát ra tiếng nổ tách nhỏ rồi tắt ngóm.",
        ],
      },
    ],
  },
  {
    slug: "phuong-nghich-cuu-tieu",
    title: "Phượng Nghịch Cửu Tiêu",
    author: "Tiêu Tương Đông Nhi",
    translator: "Hoa Mộc Lan",
    origin: "Trung Quốc",
    genre: "Ngôn tình",
    status: "Hoàn thành",
    updatedAt: "1 ngày trước",
    views: "86.5K",
    viewsCount: 86500,
    votes: 3520,
    rating: 4.8,
    coverImage: "/covers/phuong-nghich-cuu-tieu.jpg",
    coverTone: {
      bg: "#F2E2DC",
      accent: "#9E5146",
      text: "#332220",
    },
    synopsis:
      "Kiếp trước, đích nữ Thẩm gia một lòng phò tá phu quân lên ngôi cửu ngũ, đổi lại là một chén rượu độc nơi lãnh cung. Sống lại vào năm mười lăm tuổi tại kinh thành Trường An, nàng xé bỏ hôn ước cũ, từng bước tính toán để bảo vệ gia tộc.",
    chapters: [
      {
        number: 1,
        title: "Tỉnh dậy giữa đêm tuyết Trường An",
        updatedAt: "6 ngày trước",
        content: [
          "Cơn đau rát ở cuống họng do rượu độc dường như vẫn còn vương lại, nhưng khi Thẩm Thanh Y mở mắt ra, trước mặt nàng không phải bức tường ẩm mốc của lãnh cung, mà là tấm rèm lụa thêu hoa hải đường quen thuộc ở Thính Vũ Các.",
          "Ngoài cửa sổ, tuyết đầu mùa đang rơi lả tả trên mái ngói lưu ly của Thẩm phủ. Nha hoàn thân cận Bích Đào bưng chậu nước ấm bước vào, thấy tiểu thư ngồi bật dậy liền mừng rỡ: 'Tiểu thư tỉnh rồi? Sáng nay phu nhân bảo tuyết rơi dày, không cần qua thỉnh an sớm đâu ạ.'",
          "Thẩm Thanh Y nhìn đôi bàn tay trắng trẻo chưa từng nhuốm vết sẹo của mình, khẽ siết chặt góc chăn gấm. Nàng thật sự đã quay về năm mười lăm tuổi — ba ngày trước khi Tứ hoàng tử Tiêu Cảnh đến phủ cầu thân.",
          "Kiếp trước, vì một câu hứa hẹn hão huyền của hắn, nàng đã dốc hết gia sản Thẩm gia và binh quyền của phụ thân để trải đường cho hắn bước lên ngai vàng. Kết cục, Thẩm gia bị gán tội mưu phản, còn nàng chết lạnh lẽo trong đêm trừ tịch.",
          "Lần này, món nợ máu ấy, nàng sẽ đòi lại từng phân một.",
        ],
      },
      {
        number: 2,
        title: "Từ hôn trước chính đường",
        updatedAt: "4 ngày trước",
        content: [
          "Ba ngày sau, xe ngựa của Tứ hoàng tử quả nhiên dừng trước cổng Thẩm phủ. Trong chính đường, Tiêu Cảnh mặc cẩm bào màu tím nhạt, phong thái ôn nhuận như ngọc, nói lời cầu thân khéo léo khiến ai nghe cũng phải khen ngợi.",
          "Thẩm Thanh Y bước ra sau bức bình phong, hành lễ chuẩn mực rồi ngẩng đầu nhìn thẳng vào mắt hắn: 'Đa tạ điện hạ hậu ái. Nhưng Thanh Y bát tự xung khắc, sợ làm lỡ tiền đồ của điện hạ, xin được khước từ.'",
          "Cả chính đường lặng ngắt như tờ. Sắc mặt Tiêu Cảnh cứng lại trong thoáng chốc, nhưng rất nhanh đã khôi phục vẻ điềm tĩnh. Hắn không ngờ vị tiểu thư vốn luôn ngưỡng mộ mình lại thay đổi thái độ nhanh đến vậy.",
        ],
      },
      {
        number: 3,
        title: "Vị vương gia ở Bắc Cương",
        updatedAt: "1 ngày trước",
        content: [
          "Rời khỏi chính đường, Thẩm Thanh Y đi dạo dọc hành lang phủ đầy tuyết. Ở góc vườn mai phía đông, một bóng người cao lớn mặc áo choàng lông chồn đen đang đứng ngắm hoa.",
          "Là Trấn Bắc Vương Tiêu Mặc — người chú nhỏ của hoàng thất vừa từ biên ải trở về kinh thành báo tiệp. Kiếp trước, chỉ có mình hắn dám đứng ra nói giúp Thẩm gia một câu công đạo trước triều đình.",
          "Thẩm Thanh Y khẽ cúi người hành lễ. Tiêu Mặc quay lại, ánh mắt sắc bén như ưng nhưng giọng nói lại trầm ấm lạ thường: 'Thẩm tiểu thư vừa từ chối một mối nhân duyên tốt đấy.'",
          "'Mối nhân duyên tốt hay không, tự lòng Thanh Y hiểu rõ nhất,' nàng mỉm cười nhạt, ánh mắt kiên định chưa từng có.",
        ],
      },
    ],
  },
  {
    slug: "chuyen-sinh-thanh-phap-su-hau-can",
    title: "Chuyển Sinh Thành Pháp Sư Hậu Cần",
    author: "Takahashi Ren",
    translator: "Hako Team",
    origin: "Nhật Bản",
    genre: "Dị giới",
    status: "Đang cập nhật",
    updatedAt: "2 ngày trước",
    views: "73.1K",
    viewsCount: 73100,
    votes: 2890,
    rating: 4.7,
    coverImage: "/covers/chuyen-sinh-thanh-phap-su-hau-can.jpg",
    coverTone: {
      bg: "#343D46",
      accent: "#7E9A9A",
      text: "#F0F4F8",
    },
    synopsis:
      "Thay vì nhận được thánh kiếm hay ma pháp hủy diệt như các anh hùng khác, nhân viên văn phòng Sato Renji khi chuyển sinh sang dị giới chỉ được ban kỹ năng 'Bảo Trì & Hậu Cần'. Nhưng không ai ngờ, từ sửa chữa kết giới thành lũy đến pha chế dược phẩm cấp thánh, tất cả đều nằm trong tay anh.",
    chapters: [
      {
        number: 1,
        title: "Nghề nghiệp không ai muốn chọn",
        updatedAt: "5 ngày trước",
        content: [
          "Buổi lễ triệu hồi tại vương quốc Eldoria diễn ra long trọng dưới mái vòm nhà thờ lớn. Bốn người bạn cùng chuyển sinh với tôi lần lượt nhận được danh hiệu Kiếm Thánh, Đại Pháp Sư Hỏa Hệ và Thánh Nữ Trị Liệu.",
          "Khi đến lượt tôi đặt tay lên quả cầu thủy tinh, ánh sáng chỉ lóe lên một màu xám nhạt. Vị tổng giám mục nhíu mày nhìn dòng chữ hiện ra: 'Kỹ Sư Hậu Cần'.",
          "Trong thế giới kiếm và ma pháp, hậu cần đồng nghĩa với việc ngồi ở doanh trại đếm lương thực và vá áo giáp. Chỉ sau hai ngày, tôi được nhà vua lịch sự 'cấp' cho một căn nhà kho cũ ở thị trấn biên giới phía nam để tự lo liệu.",
          "Nhưng với một người từng làm quản lý vận hành suốt tám năm ở Tokyo như tôi, điều đầu tiên tôi nhìn thấy khi bước vào căn kho cũ nát ấy không phải là sự thảm hại — mà là hàng loạt quy trình lãng phí có thể tối ưu ngay lập tức.",
        ],
      },
      {
        number: 2,
        title: "Nồi súp hồi phục ma lực",
        updatedAt: "3 ngày trước",
        content: [
          "Nhờ kỹ năng 'Phân Tích Vật Liệu' đi kèm nghề hậu cần, tôi phát hiện loại cỏ dại mọc đầy quanh tường thành biên giới thực chất là thành phần chính bị thiếu trong công thức thuốc hồi ma lực cao cấp.",
          "Tôi thử nấu một nồi thảo dược theo tỷ lệ chuẩn xác bằng chiếc vạc đồng cũ. Kết quả: không cần bình thủy tinh đắt đỏ, chỉ một chén súp thảo dược nóng hổi cũng giúp đội kỵ binh tuần tra hồi phục toàn bộ thể lực trong năm phút.",
          "Sáng hôm sau, hàng dài lính đánh thuê đã đứng xếp hàng trước cửa kho của tôi từ lúc trời chưa sáng.",
        ],
      },
      {
        number: 3,
        title: "Bức tường thành không thể phá vỡ",
        updatedAt: "2 ngày trước",
        content: [
          "Cuối tháng đó, đợt tấn công của quái vật rừng sâu ập đến thị trấn biên giới sớm hơn dự kiến một tuần. Trong lúc chỉ huy thành đang lo lắng vì bức tường đá phía đông đã nứt toác từ lâu, tôi lặng lẽ kích hoạt kỹ năng 'Gia Cố Kết Cấu'.",
          "Toàn bộ bức tường cũ bỗng phát ra ánh sáng bạc dịu nhẹ, từng vết nứt khép lại nhanh chóng, độ bền tăng gấp năm lần bình thường. Đám ma thú lao vào chỉ để lại tiếng va chạm nặng nề rồi bật ngược trở ra.",
        ],
      },
    ],
  },
  {
    slug: "an-mang-chuyen-tau-shinkansen-dem",
    title: "Án Mạng Trên Chuyến Tàu Shinkansen Đêm",
    author: "Kurosawa Shinji",
    translator: "Mực Tím",
    origin: "Nhật Bản",
    genre: "Trinh thám",
    status: "Hoàn thành",
    updatedAt: "3 ngày trước",
    views: "64.8K",
    viewsCount: 64800,
    votes: 2640,
    rating: 4.8,
    coverImage: "/covers/an-mang-chuyen-tau-shinkansen-dem.jpg",
    coverTone: {
      bg: "#23201E",
      accent: "#A6634B",
      text: "#EAE4DC",
    },
    synopsis:
      "Chuyến tàu cao tốc cuối cùng từ Tokyo đi Kyoto gặp sự cố tuyết lở phải dừng khẩn cấp giữa đường hầm. Khi đèn toa số 7 bật sáng trở lại sau ba phút mất điện, một vị giáo sư đại học nổi tiếng đã tử vong trong khoang riêng khóa trái từ bên trong.",
    chapters: [
      {
        number: 1,
        title: "Ba phút trong đường hầm tối",
        updatedAt: "7 ngày trước",
        content: [
          "Tuyến Tokaido Shinkansen đêm cuối năm chật kín hành khách về quê đón lễ. Thanh tra Kenji Sato ngồi ở toa số 6, tranh thủ chợp mắt sau một tuần tăng ca liên tục ở sở cảnh sát Tokyo.",
          "Đúng 23 giờ 14 phút, con tàu bất ngờ giảm tốc độ đột ngột rồi dừng hẳn bên trong đường hầm vùng Shizuoka. Hệ thống đèn chính vụt tắt, chỉ còn ánh đèn khẩn cấp màu hổ phách hắt lên những khuôn mặt ngơ ngác.",
          "Ba phút sau, điện lưới được khôi phục. Nhưng ngay lập tức, tiếng hét thất thanh của cô tiếp viên vang lên từ toa số 7 — toa hạng nhất có các khoang riêng.",
          "Khi Kenji chạy sang, trước mắt anh là cửa khoang 7B bị khóa chốt trong. Qua ô kính nhỏ, giáo sư lịch sử Hayashi gục mặt xuống bàn làm việc, bên cạnh là tách trà xanh đã đổ tràn.",
        ],
      },
      {
        number: 2,
        title: "Chiếc vé tàu không có chủ",
        updatedAt: "5 ngày trước",
        content: [
          "Nhờ có thẻ cảnh sát, Kenji cùng trưởng tàu phá khóa vào khoang 7B. Cửa sổ kính cường lực của tàu Shinkansen không thể mở từ bên ngoài lẫn bên trong. Chốt cửa cũng là loại gạt cơ học chỉ đóng được khi người ở phía trong.",
          "Một căn phòng kín hoàn hảo giữa con tàu đang chạy với vận tốc gần ba trăm cây số giờ.",
          "Khi kiểm tra túi áo nạn nhân, Kenji tìm thấy một mẩu giấy ghi chú nhàu nát với dãy số kỳ lạ: '19:45 — Sân ga số 14'. Và điều kỳ lạ hơn: trên giá hành lý chỉ có một chiếc cặp da nhỏ, hoàn toàn không có hành lý ký gửi dù giáo sư định ở lại Kyoto suốt một tuần.",
        ],
      },
      {
        number: 3,
        title: "Ánh sáng nơi ga Kyoto",
        updatedAt: "3 ngày trước",
        content: [
          "Manh mối cuối cùng nằm ở chính chiếc tách trà gốm sứ trên bàn. Không phải chất độc được bỏ vào khi mất điện, mà là một cơ chế hẹn giờ đơn giản lợi dụng sự thay đổi áp suất khi tàu chui vào đường hầm dài.",
          "Khi con tàu lăn bánh vào ga Kyoto lúc bình minh, Kenji đã có đủ bằng chứng để giữ chân vị trợ lý trẻ tuổi đang ngồi lặng lẽ ở toa cuối cùng — người duy nhất biết rõ thói quen uống trà của giáo sư vào đúng 23 giờ mỗi đêm.",
        ],
      },
    ],
  },
  {
    slug: "mat-thu-pho-suong-mu",
    title: "Mật Thư Phố Sương Mù",
    author: "Ái Tiềm Thủy Đích Ô Tặc",
    translator: "Cú Đêm",
    origin: "Trung Quốc",
    genre: "Huyền huyễn",
    status: "Đang cập nhật",
    updatedAt: "6 giờ trước",
    views: "105.6K",
    viewsCount: 105600,
    votes: 4310,
    rating: 4.9,
    coverImage: "/covers/mat-thu-pho-suong-mu.jpg",
    coverTone: {
      bg: "#2B2638",
      accent: "#B89B5E",
      text: "#F3EFEA",
    },
    synopsis:
      "Trong kỷ nguyên hơi nước và những cổ máy cơ khí khổng lồ, Arthur — một ký giả trẻ chuyên viết mục tin vặt ở thành phố cảng Backlund — vô tình giải mã được bức mật thư cổ của hội kín. Từ giây phút đó, ranh giới giữa thế giới thực và thế giới siêu phàm dần sụp đổ.",
    chapters: [
      {
        number: 1,
        title: "Ánh trăng đỏ sau lớp sương than",
        updatedAt: "4 ngày trước",
        content: [
          "Khói than đá ở thành phố Backlund dày đặc đến mức người dân hiếm khi thấy được bầu trời xanh. Buổi tối, ánh trăng màu đỏ thẫm xuyên qua màn sương mù vàng đục, hắt lên những ngọn đèn khí đốt dọc đại lộ Queen.",
          "Arthur đóng cửa căn phòng trọ nhỏ ở tầng áp mái, bật ngọn đèn dầu rồi lấy từ trong túi áo khoác ra một trang giấy da dê cũ mua được ở chợ đồ cũ phía đông.",
          "Trên trang giấy là những ký tự cổ không thuộc bất kỳ ngôn ngữ hiện đại nào của đế quốc Loen. Thế nhưng khi ánh trăng đỏ rọi qua khe cửa sổ chạm vào mặt giấy, các đường nét bỗng sắp xếp lại thành một câu ngắn ngủi:",
          "'Uống ma dược Chiêm Bốc Gia vào lúc nửa đêm, ngươi sẽ nghe thấy tiếng thì thầm của những vì sao.'",
        ],
      },
      {
        number: 2,
        title: "Hội nghị trong sương xám",
        updatedAt: "2 ngày trước",
        content: [
          "Sau nghi thức kỳ lạ trong đêm mưa, ý thức của Arthur bị kéo vào một không gian vô tận ngập tràn sương mù màu xám bạc. Giữa không gian ấy đặt một chiếc bàn dài bằng đá cổ xưa.",
          "Không chỉ có mình cậu. Hai bóng người mờ ảo khác cũng vừa xuất hiện ở đầu bàn bên kia, giọng nói vọng lại qua lớp sương như phát ra từ một nơi rất xa xăm.",
          "'Chào mừng đến với Hội Kín Tĩnh Lặng,' Arthur cố giữ giọng trầm ổn để không lộ vẻ hoảng hốt của một phóng viên bình thường.",
        ],
      },
    ],
  },
  {
    slug: "tiem-sach-thoi-khong-thuong-hai",
    title: "Tiệm Sách Thời Không Thượng Hải",
    author: "Lão Ưng Cật Tiểu Kê",
    translator: "Mây Trắng",
    origin: "Trung Quốc",
    genre: "Đô thị",
    status: "Đang cập nhật",
    updatedAt: "3 ngày trước",
    views: "58.9K",
    viewsCount: 58900,
    votes: 2150,
    rating: 4.6,
    coverImage: "/covers/tiem-sach-thoi-khong-thuong-hai.jpg",
    coverTone: {
      bg: "#3A332C",
      accent: "#D19A66",
      text: "#F5F0E6",
    },
    synopsis:
      "Thừa kế một tiệm sách cũ vắng khách ở khu phố cổ Thượng Hải, Trần Mặc phát hiện tầng hầm của tiệm kết nối với kho tri thức của nhiều thế giới khác nhau. Từ một chủ tiệm nghèo túng, anh dần trở thành người nắm giữ những bí mật khiến cả giới thượng lưu phải tìm đến.",
    chapters: [
      {
        number: 1,
        title: "Cánh cửa gỗ ở tầng hầm",
        updatedAt: "5 ngày trước",
        content: [
          "Tiền thuê mặt bằng ở Thượng Hải mỗi năm một tăng, trong khi số người còn giữ thói quen mua sách giấy ở con phố cũ này ngày càng ít đi. Trần Mặc ngồi sau quầy thu ngân, nhìn bảng doanh thu tháng chỉ vỏn vẹn vài trăm tệ mà thở dài.",
          "Đêm đó, khi xuống tầng hầm dọn dẹp đống thùng carton ẩm mốc, cậu phát hiện phía sau giá sách bằng sắt rỉ là một cánh cửa gỗ lim chạm khắc hình đồng hồ cát chưa từng thấy bao giờ.",
          "Vừa đẩy cửa bước vào, trước mắt Trần Mặc không phải bức tường gạch, mà là một hành lang thư viện kéo dài vô tận với hàng triệu cuốn sách phát sáng dịu nhẹ.",
        ],
      },
      {
        number: 2,
        title: "Vị khách đầu tiên lúc nửa đêm",
        updatedAt: "3 ngày trước",
        content: [
          "Sáng hôm sau, Trần Mặc thử đặt một cuốn sách mỏng lấy từ thư viện tầng hầm lên kệ trưng bày ở quầy chính. Bìa sách không có tên tác giả, chỉ ghi vẻn vẹn bốn chữ 'Thảo Mộc Y Kinh'.",
          "Đúng mười giờ tối, khi cậu chuẩn bị kéo cửa cuốn đóng tiệm, một chiếc xe hơi đen bóng dừng lại trước cửa. Người bước xuống là một bác sĩ ngoại khoa nổi tiếng của bệnh viện trung tâm, ánh mắt lộ rõ vẻ khẩn thiết.",
        ],
      },
    ],
  },
  {
    slug: "da-de-vuong-trieu",
    title: "Dạ Đế Vương Triều",
    author: "Yên Vũ Giang Nam",
    translator: "Lục Đạo",
    origin: "Trung Quốc",
    genre: "Huyền huyễn",
    status: "Hoàn thành",
    updatedAt: "4 giờ trước",
    views: "91.3K",
    viewsCount: 91300,
    votes: 3780,
    rating: 4.8,
    coverImage: "/covers/da-de-vuong-trieu.jpg",
    coverTone: { bg: "#14111d", accent: "#fbbf24", text: "#f3f4f6" },
    synopsis:
      "Tại vương triều Đại Tần suy tàn, thiếu niên hoàng tử bị đày ra biên ải phía bắc vô tình thức tỉnh huyết mạch Dạ Đế cổ xưa. Từ một quân cờ bị bỏ rơi, hắn từng bước thu phục bắc cảnh và viết lại trật tự thiên hạ.",
    chapters: [
      {
        number: 1,
        title: "Đêm tuyết ở thành Bắc Lương",
        updatedAt: "4 ngày trước",
        content: [
          "Gió bắc thổi qua tường thành Bắc Lương mang theo từng hạt băng sắc như dao. Tiêu Hằng đứng trên chòi canh đổ nát, khoác chiếc áo bông rách mướp, nhìn xuống doanh trại kỵ binh Man Tộc đang đốt lửa sáng rực phía chân núi.",
          "Ba năm trước, chỉ vì một lời sấm truyền của Khâm Thiên Giám, hắn bị tước bỏ danh hiệu Tam hoàng tử và đày tới vùng đất chết này. Không quân lương, không viện binh, triều đình chỉ chờ tin hắn tử trận để xóa sạch cái tên trong gia phả.",
          "Thế nhưng đêm nay, khi vết thương cũ trên ngực bất ngờ phát nóng, một ấn ký màu tím thẫm chậm rãi hiện ra dưới lớp da.",
        ],
      },
      {
        number: 2,
        title: "Thanh quân lệnh dưới đáy giếng cổ",
        updatedAt: "2 ngày trước",
        content: [
          "Theo chỉ dẫn mơ hồ của ấn ký, Tiêu Hằng tìm xuống căn hầm bỏ hoang dưới giếng cổ phủ tướng quân. Giữa đống tro tàn, một tấm lệnh bài bằng huyền thiết nằm lặng lẽ, khắc hai chữ cổ: 'Dạ Vệ'.",
          "Khoảnh khắc ngón tay chạm vào mặt lệnh bài, ba trăm pho tượng giáp sĩ bằng đá quanh căn hầm đồng loạt mở mắt.",
        ],
      },
    ],
  },
  {
    slug: "mua-thu-o-kyoto",
    title: "Mùa Thu Ở Kyoto",
    author: "Aoyama Nana",
    translator: "Hako Team",
    origin: "Nhật Bản",
    genre: "Light Novel",
    status: "Hoàn thành",
    updatedAt: "8 giờ trước",
    views: "78.4K",
    viewsCount: 78400,
    votes: 3420,
    rating: 4.9,
    coverImage: "/covers/mua-thu-o-kyoto.jpg",
    coverTone: { bg: "#7c2d12", accent: "#fb923c", text: "#fff7ed" },
    synopsis:
      "Chuyển về Kyoto sống cùng ông ngoại để chữa lành sau biến cố gia đình, cô nữ sinh Yui tình cờ nhận làm thêm tại tiệm đồ cổ gần đền Fushimi Inari. Mỗi món đồ cũ ở đây đều cất giữ một mảnh ký ức mùa thu chưa từng phai.",
    chapters: [
      {
        number: 1,
        title: "Con dốc lá phong đỏ",
        updatedAt: "5 ngày trước",
        content: [
          "Tháng Mười Một ở Kyoto, cả triền núi Arashiyama như được nhuộm bằng sắc đỏ của lá phong. Yui đẩy chiếc xe đạp cũ qua con dốc nhỏ dẫn lên khu phố cổ, tiếng chuông xe vang lên lanh canh giữa buổi sáng se lạnh.",
          "Tiệm đồ cổ của ông ngoại nằm nép mình dưới tán cây ngân hạnh vàng rực. Trên bậc thềm gỗ, một cậu bạn mặc đồng phục cao trung đang ngồi lau chiếc đồng hồ quả quýt bằng đồng thau.",
        ],
      },
      {
        number: 2,
        title: "Chiếc hộp nhạc không có dây cót",
        updatedAt: "1 ngày trước",
        content: [
          "Khách hàng đầu tiên trong ngày là một cụ bà chống gậy tìm đến để sửa chiếc hộp nhạc gỗ đã im bặt suốt bốn mươi năm. Yui và Ren mất cả buổi chiều để tìm mảnh lò xo thay thế trong kho đồ cũ.",
          "Khi giai điệu 'Sakura' vang lên khe khẽ giữa căn phòng ngập nắng chiều, đôi mắt cụ bà ánh lên niềm vui dịu dàng khó tả.",
        ],
      },
    ],
  },
  {
    slug: "phap-su-hoi-quy-tu-dia-nguc",
    title: "Pháp Sư Hồi Quy Từ Địa Ngục",
    author: "Park Ji-hoon",
    translator: "Cú Đêm",
    origin: "Hàn Quốc",
    genre: "Hệ thống",
    status: "Đang cập nhật",
    updatedAt: "10 giờ trước",
    views: "101.2K",
    viewsCount: 101200,
    votes: 3980,
    rating: 4.8,
    coverImage: "/covers/phap-su-hoi-quy-tu-dia-nguc.jpg",
    coverTone: { bg: "#1a0b0e", accent: "#fb923c", text: "#fef2f2" },
    synopsis:
      "Sau hai trăm năm chiến đấu đơn độc trong Khe Nứt Địa Ngục để bảo vệ Trái Đất, Đại Pháp Sư Lee Han-seok bị phản bội ngay trước cánh cổng trở về. Mở mắt ra một lần nữa, anh thấy mình quay lại đúng ngày Tháp Quỷ vừa xuất hiện tại Seoul.",
    chapters: [
      {
        number: 1,
        title: "Ngày đầu tiên của thảm họa",
        updatedAt: "3 ngày trước",
        content: [
          "Bầu trời Seoul nứt toác vào lúc 9 giờ 15 phút sáng. Lee Han-seok đứng giữa ngã tư Gangnam ồn ào, ngẩng đầu nhìn cột ánh sáng đỏ rực vừa giáng xuống tháp Namsan.",
          "Xung quanh anh, dòng người hoảng loạn bỏ chạy. Chỉ có Han-seok khẽ nhếch môi cười. Với ký ức của hai trăm năm ma pháp địa ngục, thảm họa đối với kẻ khác lại là kho báu dành riêng cho anh.",
        ],
      },
      {
        number: 2,
        title: "Nhẫn Hắc Hỏa ở ga Myeongdong",
        updatedAt: "10 giờ trước",
        content: [
          "Trước khi các bang hội lớn kịp nhận ra giá trị của hầm ngục ẩn dưới ga tàu điện ngầm Myeongdong, Han-seok đã một mình bước xuống đường hầm tối, tay cầm chiếc trượng gỗ tầm thường nhưng ẩn chứa ngọn lửa thiêu rụi cả quỷ vương.",
        ],
      },
    ],
  },
  {
    slug: "thanh-xuan-khong-hen-lai",
    title: "Thanh Xuân Không Hẹn Lại",
    author: "Cố Mạn",
    translator: "Hoa Mộc Lan",
    origin: "Trung Quốc",
    genre: "Ngôn tình",
    status: "Hoàn thành",
    updatedAt: "1 ngày trước",
    views: "82.7K",
    viewsCount: 82700,
    votes: 3610,
    rating: 4.9,
    coverImage: "/covers/thanh-xuan-khong-hen-lai.jpg",
    coverTone: { bg: "#1e3a5f", accent: "#93c5fd", text: "#eff6ff" },
    synopsis:
      "Bốn năm đại học ở Hàng Châu, Lâm Vi luôn là cô gái lặng lẽ ngồi hàng ghế cuối giảng đường khoa Kiến trúc, còn Lục Thần là nam thần khóa trên lúc nào cũng rực rỡ dưới nắng sân bóng. Một bản vẽ bị bỏ quên đã kéo hai thế giới lại gần nhau.",
    chapters: [
      {
        number: 1,
        title: "Bản vẽ dưới gốc cây long não",
        updatedAt: "4 ngày trước",
        content: [
          "Tháng Chín ở Hàng Châu, gió từ Tây Hồ thổi vào khuôn viên đại học mang theo hương hoa quế thoang thoảng. Lâm Vi ôm tập đồ án dày cộp chạy vội qua sân thể dục thì làm rơi tờ phác thảo cuối cùng.",
          "Khi cô quay lại nhặt, một bàn tay thon dài đã cầm sẵn tờ giấy lên, phía trên góc phải còn có vết mực xanh vừa khô.",
        ],
      },
      {
        number: 2,
        title: "Buổi tối mất điện ở ký túc xá",
        updatedAt: "1 ngày trước",
        content: [
          "Cơn bão đầu mùa khiến cả khu giảng đường mất điện đúng lúc hạn nộp bài chỉ còn ba tiếng. Lục Thần mang theo hai chiếc đèn pin sạc từ phòng thí nghiệm sang, ngồi cạnh Lâm Vi suốt đêm để kịp hoàn thành mô hình.",
        ],
      },
    ],
  },
  {
    slug: "tu-vien-tren-vach-da",
    title: "Tu Viện Trên Vách Đá",
    author: "Ayatsuji Yukito",
    translator: "Mực Tím",
    origin: "Nhật Bản",
    genre: "Trinh thám",
    status: "Hoàn thành",
    updatedAt: "2 ngày trước",
    views: "61.5K",
    viewsCount: 61500,
    votes: 2790,
    rating: 4.8,
    coverImage: "/covers/tu-vien-tren-vach-da.jpg",
    coverTone: { bg: "#0f172a", accent: "#fbbf24", text: "#f8fafc" },
    synopsis:
      "Bảy thành viên câu lạc bộ trinh thám đại học Kyoto nhận lời mời đến nghỉ đông tại một tu viện cổ trên vách đá vùng Hokkaido. Khi bão tuyết cắt đứt cây cầu treo duy nhất nối với đất liền, từng người một lần lượt biến mất theo lời đồng dao cũ.",
    chapters: [
      {
        number: 1,
        title: "Cây cầu treo trong bão tuyết",
        updatedAt: "6 ngày trước",
        content: [
          "Tuyết rơi dày đặc từ lúc bốn giờ chiều, phủ trắng xóa vách đá dựng đứng nhìn xuống biển Okhotsk. Thám tử nghiệp dư Shimada đứng bên khung cửa sổ vòm của tu viện, nhìn sợi dây cáp cầu treo đung đưa dữ dội trong gió gào.",
          "Sáng hôm sau, cây cầu đã đứt làm đôi, và chiếc chìa khóa kho lương thực cũng biến mất không dấu vết.",
        ],
      },
      {
        number: 2,
        title: "Bức họa trong phòng cầu nguyện",
        updatedAt: "2 ngày trước",
        content: [
          "Manh mối không nằm ở dấu chân ngoài trời tuyết, mà ở chính sự chênh lệch thời gian của chiếc đồng hồ quả lắc đặt trong đại sảnh.",
        ],
      },
    ],
  },
  {
    slug: "van-co-chi-ton",
    title: "Vạn Cổ Chí Tôn",
    author: "Thần Đông",
    translator: "Mây Trắng",
    origin: "Trung Quốc",
    genre: "Tiên hiệp",
    status: "Đang cập nhật",
    updatedAt: "12 giờ trước",
    views: "97.6K",
    viewsCount: 97600,
    votes: 3890,
    rating: 4.8,
    coverImage: "/covers/van-co-chi-ton.jpg",
    coverTone: { bg: "#064e3b", accent: "#fde68a", text: "#ecfdf5" },
    synopsis:
      "Thiên tài kiếm đạo một thời bị đoạt mất kiếm cốt, sống ẩn dật tại một tiểu trấn hẻo lánh suốt mười năm. Cho đến ngày cây cổ thụ trước nhà nở hoa vàng, thanh kiếm trong tâm thức hắn cũng theo đó mà thức tỉnh.",
    chapters: [
      {
        number: 1,
        title: "Cây hòe già trước trấn Thanh Dương",
        updatedAt: "3 ngày trước",
        content: [
          "Người dân trấn Thanh Dương chỉ biết Sở Vân là anh thợ rèn ít nói sống cuối phố. Không ai biết mười năm trước, cái tên Sở Vân từng khiến cả Cửu Châu kiếm phái phải kiêng dè.",
        ],
      },
      {
        number: 2,
        title: "Nhất kiếm khai thiên",
        updatedAt: "12 giờ trước",
        content: [
          "Khi đám tu sĩ áo đen kéo tới ép hỏi tung tích bảo vật, Sở Vân chỉ nhẹ nhàng rút thanh phàm thiết vừa rèn xong khỏi bể nước lạnh. Một luồng kiếm ý xuyên thẳng tầng mây.",
        ],
      },
    ],
  },
  {
    slug: "quy-tuc-o-busan",
    title: "Quý Tộc Ẩn Danh Ở Busan",
    author: "Choi Min-woo",
    translator: "Lục Đạo",
    origin: "Hàn Quốc",
    genre: "Đô thị",
    status: "Đang cập nhật",
    updatedAt: "2 ngày trước",
    views: "55.3K",
    viewsCount: 55300,
    votes: 2410,
    rating: 4.6,
    coverImage: "/covers/quy-tuc-o-busan.jpg",
    coverTone: { bg: "#0c192c", accent: "#38bdf8", text: "#f0f9ff" },
    synopsis:
      "Người thừa kế tập đoàn tài phiệt lớn nhất Hàn Quốc quyết định ẩn danh làm nhân viên bình thường tại chi nhánh cảng Busan để điều tra đường dây tham nhũng nội bộ — và vô tình tìm thấy gia đình thật sự giữa những đồng nghiệp giản dị.",
    chapters: [
      {
        number: 1,
        title: "Bản hợp đồng thử việc",
        updatedAt: "5 ngày trước",
        content: [
          "Kang Seo-jin cất chiếc đồng hồ Thụy Sĩ đắt tiền vào ngăn kéo, khoác lên mình bộ vest may sẵn bình dân và bước vào tòa nhà chi nhánh cảng Busan đúng 8 giờ 30 phút sáng.",
        ],
      },
      {
        number: 2,
        title: "Bữa tối ở chợ cá Jagalchi",
        updatedAt: "2 ngày trước",
        content: [
          "Sau một ngày đối đầu với những con số sổ sách bị làm giả tinh vi, Seo-jin ngồi cùng nhóm nhân viên phòng kế toán ở quán ăn nhỏ ven biển, lần đầu tiên hiểu được giá trị của sự tin tưởng.",
        ],
      },
    ],
  },
  {
    slug: "hiep-si-khong-phep-thuat",
    title: "Hiệp Sĩ Không Phép Thuật",
    author: "Nakamura Ken",
    translator: "Hako Team",
    origin: "Nhật Bản",
    genre: "Dị giới",
    status: "Đang cập nhật",
    updatedAt: "1 ngày trước",
    views: "69.2K",
    viewsCount: 69200,
    votes: 3120,
    rating: 4.7,
    coverImage: "/covers/hiep-si-khong-phep-thuat.jpg",
    coverTone: { bg: "#1e293b", accent: "#fbbf24", text: "#f8fafc" },
    synopsis:
      "Sinh ra trong gia tộc pháp sư danh giá nhưng hoàn toàn không có chút ma lực nào, Arthur chỉ có thể rèn luyện kiếm thuật thuần túy suốt mười năm. Ngày học viện ma thuật bị hắc long tập kích, thanh kiếm thép bình thường của cậu lại chém đứt cả ma pháp cấm.",
    chapters: [
      {
        number: 1,
        title: "Thanh kiếm thép không phát sáng",
        updatedAt: "4 ngày trước",
        content: [
          "Trong sân tập Học viện Hoàng gia, tiếng cười nhạo vang lên mỗi lần Arthur giơ thanh kiếm gỗ lên đối luyện. Nhưng không ai để ý những vết chai dày đặc trên đôi bàn tay cậu.",
        ],
      },
      {
        number: 2,
        title: "Khi kết giới vỡ tan",
        updatedAt: "1 ngày trước",
        content: [
          "Khi kết giới bảo vệ học viện sụp đổ trước hơi thở rồng đen, mọi pháp sư đều cạn kiệt ma lực. Chỉ có Arthur bước lên phía trước, vững vàng như một bức tường sắt.",
        ],
      },
    ],
  },
  {
    slug: "hoa-giay-duoi-trang-khuyet",
    title: "Hoa Giấy Dưới Trăng Khuyết",
    author: "Phỉ Ngã Tư Tồn",
    translator: "Hoa Mộc Lan",
    origin: "Trung Quốc",
    genre: "Ngôn tình",
    status: "Hoàn thành",
    updatedAt: "3 ngày trước",
    views: "74.8K",
    viewsCount: 74800,
    votes: 3340,
    rating: 4.8,
    coverImage: "/covers/hoa-giay-duoi-trang-khuyet.jpg",
    coverTone: { bg: "#31102f", accent: "#f5d0fe", text: "#fdf4ff" },
    synopsis:
      "Giữa thời dân quốc đầy biến động ở Thượng Hải, cô tiểu thư nhà họ Tô và vị bác sĩ quân y trầm lặng nhiều lần lướt qua nhau giữa khói lửa chiến tranh, để rồi nhận ra tình cảm sâu nặng nhất lại nằm ở những bức thư chưa từng gửi.",
    chapters: [
      {
        number: 1,
        title: "Đêm mưa trên bến Bạch Đằng Thượng Hải",
        updatedAt: "6 ngày trước",
        content: [
          "Ánh đèn dầu từ bến tàu hắt xuống mặt sông Hoàng Phố đục ngầu. Tô Cẩm Sơ ôm chiếc vali nhỏ, lặng lẽ nhìn con tàu hơi nước chuẩn bị nhổ neo trong màn mưa bụi.",
        ],
      },
      {
        number: 2,
        title: "Bức thư trong ngăn kéo bệnh viện",
        updatedAt: "3 ngày trước",
        content: [
          "Ba năm sau ngày hòa bình lập lại, khi dọn dẹp phòng làm việc cũ, bác sĩ Thẩm tìm thấy chiếc hộp gỗ nhỏ đựng cành hoa giấy ép khô cùng nét chữ thanh tú năm nào.",
        ],
      },
    ],
  },
  {
    slug: "dai-thu-vien-akasha",
    title: "Đại Thư Viện Akasha",
    author: "Han Seo-yeon",
    translator: "Cú Đêm",
    origin: "Hàn Quốc",
    genre: "Huyền huyễn",
    status: "Đang cập nhật",
    updatedAt: "7 giờ trước",
    views: "88.9K",
    viewsCount: 88900,
    votes: 3690,
    rating: 4.8,
    coverImage: "/covers/dai-thu-vien-akasha.jpg",
    coverTone: { bg: "#0f172a", accent: "#818cf8", text: "#eef2ff" },
    synopsis:
      "Ở thế giới nơi tri thức là nguồn gốc của mọi ma pháp, cô thủ thư trẻ tuổi Seo-yeon vô tình mở khóa tầng hầm cấm của Đại Thư Viện Akasha và trở thành người giữ chìa khóa cho bảy cuốn ma điển thất truyền.",
    chapters: [
      {
        number: 1,
        title: "Cuốn sách không có trang cuối",
        updatedAt: "3 ngày trước",
        content: [
          "Ngọn nến xanh trên bàn đọc sách khẽ rung lên khi Seo-yeon chạm tay vào gáy cuốn sách bọc da bạc nằm ở ngăn cao nhất của tháp phía Tây.",
        ],
      },
      {
        number: 2,
        title: "Lời triệu hồi từ trang giấy trắng",
        updatedAt: "7 giờ trước",
        content: [
          "Từng dòng chữ cổ tự hiện lên trên mặt giấy vốn trống trơn, kéo theo một vòng tròn ma pháp rực sáng khắp sàn đá hoa cương của Đại Thư Viện.",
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
  chapterNumber: number,
): Chapter | undefined {
  return story.chapters.find((c) => c.number === chapterNumber);
}
