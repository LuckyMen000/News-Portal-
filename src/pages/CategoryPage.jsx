import HomeIcon from "../assets/img/Home.svg";
import FootballIcon from "../assets/img/football.svg";
import BasketballIcon from "../assets/img/basketball.svg";
import RugbyIcon from "../assets/img/rugby.svg";
import HockeyIcon from "../assets/img/Hokkey.svg";
import CybersportIcon from "../assets/img/Cybersport.png";
import BoxIcon from "../assets/img/Box.png";
import MixFightIcon from "../assets/img/Mix Fight.png";

const categories = [
  { id: 1, title: "Все новости", icon: HomeIcon, active: true },
  { id: 2, title: "Футбол", icon: FootballIcon },
  { id: 3, title: "Баскетбол", icon: BasketballIcon },
  { id: 4, title: "Регби", icon: RugbyIcon },
  { id: 5, title: "Хоккей", icon: HockeyIcon },
  { id: 6, title: "Киберспорт", icon: CybersportIcon },
  { id: 7, title: "Бокс", icon: BoxIcon },
  { id: 8, title: "Mix Fight", icon: MixFightIcon },
];

export default function CategoryPage() {
  return (
    <main className="category-page">
      <div className="category-wrapper">
        <div className="category-bar">
          <h1>Категории</h1>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div
              key={item.id}
              className={`category-card ${item.active ? "active" : ""}`}
            >
              <div className="category-icon">
                <img src={item.icon} alt={item.title} />
              </div>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}