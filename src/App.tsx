import Book from './components/Book'
import BorderSlide from './components/BorderSlide'
import Fireworks from './components/Fireworks'
import PhotoSlide from './components/PhotoSlide'
import TextSlide from './components/TextSlide'

import handholding1 from './assets/2026-09/nam-tay-1.webp'
import handholding2 from './assets/2026-09/nam-tay-2.webp'
import selfie_lan_dau from './assets/2026-09/selfie-lan-dau.webp'

import cafe from './assets/2026-10/cafe.webp'
import cafe_heo from './assets/2026-10/cafe-heo.webp'
import nba_event from './assets/2026-10/nba.webp'
import snackie_viet_first from './assets/2026-10/snackie-viet.webp'
import nha_heo from './assets/2026-10/nha-heo.webp'
import photobooth from './assets/2026-10/photobooth.webp'

import hackathon from './assets/2026-11/hackathon.webp'
import ramen_hackathon from './assets/2026-11/ramen-sau-hackathon.webp'
import ramen_hackathon_kiss from './assets/2026-11/ramen-hackathon-hun.webp'
import white_rock_heart from './assets/2026-11/white-rock-heart.webp'
import white_rock_heo from './assets/2026-11/white-rock-heo.webp'
import white_rock_heo_chup_hinh from './assets/2026-11/white-rock-heo-chup-hinh.webp'
import white_rock_together from './assets/2026-11/white-rock-together.webp'
import wait_ticket from './assets/2026-11/wait-ticket.webp'
import heo_kute from './assets/2026-11/heo-kute.webp'
import heo_tieu_hoc from './assets/2026-11/heo-tieu-hoc.webp'
import xien_nuong from './assets/2026-11/an-xien-nuong.webp'
import selfie_up from './assets/2026-11/down-up.webp'
import matcha from './assets/2026-11/matcha.webp'

import dec_tree from './assets/2026-12/chirstmas-tree.webp'
import dec_car from './assets/2026-12/christmas-car.webp'
import dec_train from './assets/2026-12/christmas-train.webp'
import dec_station from './assets/2026-12/christmas-train-station.webp'
import dec_town from './assets/2026-12/christmas-town.webp'
import dec_house from './assets/2026-12/christmas-house.webp'
import di_an_nuong from './assets/2026-12/di-an-nuong.webp'
import di_an_nuong_up from './assets/2026-12/di-an-nuong-up-top.webp'
import hinh_dim from './assets/2026-12/heo-selfie.webp'

function App() {
  return (
    <Book>
      <BorderSlide
        owned_by={["heo Bi", "heo Na"]}
        title="Nhìn lại 2026"
        subtitle="❤️🐖 Album 2026 của heo Bi với heo Na 🐖❤️"
      />

      <TextSlide title="September" subtitle="❤️ Hồi mới yêu nèeeee ❤️" />
      <PhotoSlide
        title={"Mới iu, mới nắm tay lần đầu nèeeee"}
        images={[handholding1, handholding2,]}
        caption={
          "Hồi này mới iu còn ngại ngại nắm tay thui nà, mà này cũng là lúc " +
          "mà heo nó hỉu tui ngồi lab nhìu cỡ nào óoo. Ơ mà nha, hồi mới iu " +
          "tui hok có chăm như giờ nhoaaa, có cái tay cái má ở bên không có tập trung " +
          "học nổi ó 😘\n\n" +
          "Giờ quen òi, tập trung học xong lâu lâu hít lấy hít để rồi học típ ✨"
        }
      />
      <PhotoSlide
        title="Một trong mấy quả selfie đầu tiên nèeee"
        images={[selfie_lan_dau]}
        caption={
          "Quả selfie hồi mới iu nó ngây ngô... " +
          "Cộng quả đầu độc nhất vô nhị ạ 😭"
        }
      />

      <TextSlide title="October" subtitle="Tháng này thuần dỗi 😭, mà cũng đi chơi nhiều nhể" />
      <PhotoSlide
        title="Madam Heo de la Vietnam... quý xì tộc thật sự"
        images={[cafe, cafe_heo]}
        caption={
          "Hồi này mới tìm ra quán cafe dưới Historic Downtown nè, nhớ là lúc đó " +
          "đi coi mặt trời mọc nhưng mà bị fail tiếc quá trời :(...\n\n" +
          "Mà lúc đó vô khu có mấy cái nhà xịn xịn xong đặt mục tiêu Steinway từ đó ra ó, " +
          "life goal + 1 hehe 🙂‍↕️."
        }
      />
      <PhotoSlide
        title="First time for everything"
        images={[snackie_viet_first, nba_event, nha_heo, photobooth]}
        caption={
          "Mà tháng này anh với em cũng đi chơi nhiều hơn á, cộng thêm mấy event ngoài lunnn! " +
          "Snackie Viet này lần đầu anh đi ăn nè, heo lần đầu đi coi nba nè (chú Kyrie...) " +
          "lần đầu photobooth nè, lần qua nhà heo nè (nghiện nhoa 🫣).\n\n" +
          "Toàn mấy cái lần đầu không he, more to come đoá nhaaa 🤫."
        }
      />


      <TextSlide title="November" subtitle="✨ Hackathon nè, White Rock nè, lum la nè ✨" />
      <PhotoSlide
        title="UTDHack (lần đầu của anh lun ó hehe)"
        images={[hackathon, ramen_hackathon, ramen_hackathon_kiss]}
        caption={
          "Sau hackathon mà mình hok được giải heo dỗ tui thấy thương luôn á 🥺... " +
          "Mà kiểu lần đầu hackathon với em vui lắm á, ngủ chung nè, code thâu đêm (1h sáng 🥱) nè, " +
          "lum la mấy cái đó nè... 🥰\n\n" +
          "Lúc này anh hạnh phúc lắm ó, kiểu em cố giúp anh vô hackathon nè, em động viên đủ kiểu " +
          "nè, sau hackathon đi ăn cũng vui nữa nèeee... anh cảm ơn em nhiều vì đã bên anh nhaaaa 😘"
        }
      />
      <PhotoSlide
        title="White Rock (lẽ ra tháng 10 mà tui làm mấy quả...)"
        images={[white_rock_heart, white_rock_heo, white_rock_heo_chup_hinh, white_rock_together]}
        caption={
          "Lẽ ra cái này phải từ tháng 10 gòi mà anh làm mấy quả để em giận tai hại quóooo 😬 " +
          "Mà mấy bức hình đây đẹp nhoa, ông ấn độ my GOAT. Gòi coi nhà lum la, gòi hầm bà lằng nữa... " +
          "với cả lúc này hình như là tối hôm đó bà gọi em kêu anh qua nhà đấy nhở hehehe"
        }
      />
      <PhotoSlide
        title="Cộng thêm ty tỷ thứ khác nữa"
        images={[heo_kute, heo_tieu_hoc, xien_nuong, selfie_up, wait_ticket, matcha,]}
      />

      <TextSlide title="December" subtitle="🎄 Giáng sinh đầu tiên chung với nhau nèeee 🎄" />
      <PhotoSlide
        title="Giáng sinh kute xĩuuuuuuu"
        images={[dec_tree, dec_car, dec_train, dec_station,
          dec_town, dec_house, di_an_nuong, di_an_nuong_up
        ]}
        caption={
          "Hok biết heo tin không, nhưng mà đây là giáng sinh ý nghĩa nhất với anh đó giờ á. " +
          "Tại đó giờ nhà anh cũng không gọi là chơi giáng sinh nhiều (cùng lắm ra Nguyễn Huệ " +
          "đi bộ xí thoi à). Mà kiểu giáng sinh này cũng là lần đầu tiên anh có em trong tay " +
          "nên là chụp quá trời giữ kỉ niệm luônnnnn. Thật ra ý tưởng làm album là từ đây ra chứ đâu " +
          "hehe.\n\n" +
          "P.S. công nhận làm quả đầu mới xong đẹp hơn thiệt 🙂‍↕️"
        }
      />
      <PhotoSlide title="Hình dìm hehe 😈 (cũng kute chứ bộ)" images={[hinh_dim]} />

      <TextSlide
        title="Hết òi 😛"
        subtitle="Năm sau zui zui tui làm cho thêm cái nhoaaaa 😚😚😚"
      >
        <Fireworks />
      </TextSlide>
    </Book>
  )
}

export default App
