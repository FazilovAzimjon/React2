import React from 'react'
import Hello from './components/hello'
import About from './components/About'
import Dex from './components/Dex'
import Section from './components/Section'
import Sectiondiv from './components/Sectiondiv'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Section5 from './components/Section5'
import Section6 from './components/Section6'
import Section7 from './components/Section7'
import Section8 from './components/Section8'
import Section9 from './components/Section9'
import Sectiondiv1 from './components/Sectiondiv1'
import Sectiondiv2 from './components/Sectiondiv2'
import Sectiondiv3 from './components/Sectiondiv3'
import Sectiondiv4 from './components/Sectiondiv4'
import Sectiondiv5 from './components/Sectiondiv5'
import Sectiondiv6 from './components/Sectiondiv6'
import Sectiondiv9 from './components/Sectiondiv9'
import img20 from "../src/assets/image 20.png"
import img21 from "../src/assets/image 21.png"
import img22 from "../src/assets/Group 39.png"
import img23 from "../src/assets/image.png"
import img24 from "../src/assets/image copy.png"
import img25 from "../src/assets/image copy 2.png"
import Sectiondiv7 from './components/Sectiondiv7'


const App = () => {
  return (
    <>
      <Hello>
        <img src="../src/assets/Group 161.png" alt="" />

        <About
          name="Подбор рациона"
          nav="Программы питания"
          surname="О нас"
          hello="Доставка"
          poter="Контакты"
        />

        <Dex
          name="Перезвоните мне"
          number="+996 555 55 55 55"
          clock="с 9:00 до 18:00"
        />

        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="lg:hidden w-[30px]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </Hello>

      <Section>
        <Sectiondiv
          name="Прогрессивное питание на каждый день"
          surname="Сбалансированный рацион в современном формате — Супер-боул"
          button="Подобрать питание"
          button1="Получить консультацию"
        />
        <img src="../src/assets/107823765_764851841011463_3291585847262786341_n 1.svg" alt="" />
      </Section>
      <Section1 >
        <Sectiondiv1
          name="Программа питания"
          surname="Калорийность"
          text="Норма калорий позволяет достигать цели. Как расчитать? На сайте есть калькулятор"
        />
        <Section2>
          <Sectiondiv2
            name="900 ккал"
            surname="3 блюда"
          />
          <Sectiondiv2
            name="900 ккал"
            surname="3 блюда"
          />
          <Sectiondiv2
            name="900 ккал"
            surname="3 блюда"
          />
          <Sectiondiv2
            name="900 ккал"
            surname="3 блюда"
          />
          <Sectiondiv2
            name="900 ккал"
            surname="3 блюда"
          />
        </Section2>
        <Section2>
          <Sectiondiv2
            name="Пробные 2 дня"
            surname="за 2 900 ₽"
          />
          <Sectiondiv2
            name="1 неделя"
            surname="1 700 ₽ в день"
          />
          <Sectiondiv2
            name="2 недели"
            surname="1 600 ₽ в день"
          />
          <Sectiondiv2
            name="3 недели"
            surname="1 520 ₽ в день"
          />
          <Sectiondiv2
            name="4 недели"
            surname="1 450 ₽  в день"
          />
        </Section2>
        <Section3>
          <Sectiondiv3
            name="Пример недельного рациона"
            surname="6 блюд. Калорийность — 1 235 ккал. Белки — 103 г; жиры — 37 г; углеводы — 120 г"
          />
        </Section3>
        <Section4>
          <Sectiondiv4
            name="понедельник"
          />
          <Sectiondiv4
            name="вторник"
          />
          <Sectiondiv4
            name="четверг"
          />
          <Sectiondiv4
            name="пятница"
          />
          <Sectiondiv4
            name="суббота"
          />
          <Sectiondiv4
            name="воскресенье"
          />
        </Section4>
        <Section5>
          <Sectiondiv5
            img={img20}
            name="Завтрак"
            about="Геркулес с зелёным яблоком и семенами льна"
          />
          <Sectiondiv5
            img={img21}
            name="Завтрак"
            about="Геркулес с зелёным яблоком и семенами льна"
          />
          <Sectiondiv5
            img={img20}
            name="Завтрак"
            about="Геркулес с зелёным яблоком и семенами льна"
          />
          <Sectiondiv5
            img={img20}
            name="Завтрак"
            about="Геркулес с зелёным яблоком и семенами льна"
          />
        </Section5>
        <Section6 name="О нашем сервисе">
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
          <Sectiondiv6
            img={img22}
            name="Мы жарим на сухом гриле через пергамент, запека ем в су-вид"
            about="Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд"
          />
        </Section6>
        <Section7 img={img23}>
          <Sectiondiv7
            name="Доставка правильного питания «Пора поесть» – это специально разработанные программы здорового, раздельного и, несомненно, вкусного питания. "
            about="Уникальность проекта заключается в объединении медицинских знаний и современных методов приготовления пищи."
            text="Программы питания разработаны шеф-поваром нашей компании совместно с диетологами. А это предполагает, что организм регулярно будет получать в необходимом количестве и оптимальных соотношениях многие питательные вещества – белки, жиры, воду, минеральные вещества и витамины, а наш шеф-повар позаботился о вкусовых качествах наших блюд"
          />
        </Section7>
        <Section8 img={img24} img1={img25} />
        <Section9 name="Частые вопросы">
          <Sectiondiv9
            name="Продукты"
          />
          <Sectiondiv9
            name="Программы"
          />
          <Sectiondiv9
            name="Оплата и доставка"
          />
          <Sectiondiv9
            name="Хранение"
          />
        </Section9>
      </Section1>
    </>
  )
}

export default App