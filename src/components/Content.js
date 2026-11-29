import React from 'react';
import './Content.css';

function getNextClass(currentClass, primaryClass, secondaryClass) {
  return currentClass === primaryClass ? secondaryClass : primaryClass;
}

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      educationClass: '',
      schoolsClass: '',
    };
  }

  handleEducationClick = () => {
    this.setState((state) => ({
      educationClass: getNextClass(
        state.educationClass,
        'first-color-primary',
        'first-color-secondary',
      ),
    }));
  };

  handleSchoolsClick = () => {
    this.setState((state) => ({
      schoolsClass: getNextClass(
        state.schoolsClass,
        'second-color-primary',
        'second-color-secondary',
      ),
    }));
  };

  render() {
    return (
      <main>
        <h3
          id='education'
          className={this.state.educationClass}
          onClick={this.handleEducationClick}
        >
          Освіта:
        </h3>
        <p
          className={this.state.schoolsClass}
          onClick={this.handleSchoolsClick}
        >
          Острозька гімназія, м. Острог; Гімназія "Гармонія", м. Рівне; Обласний
          науковий ліцей в м. Рівне, м. Рівне; НТУУ "КПІ", м. Київ.
        </p>

        <h3>Хобі:</h3>
        <ul>
          <li>Гра в комп'ютерні ігри</li>
          <li>Гра на фортепіано</li>
          <li>Написання книжок</li>
          <li>Гра у футбол, настільний теніс</li>
        </ul>

        <h3>Улюблені фільми:</h3>
        <ol>
          <li>"Оппенгеймер", 2023</li>
          <li>"З міркувань совісті", 2016</li>
          <li>"Шерлок Холмс: Гра тіней", 2011</li>
          <li>"Зелена книга", 2018</li>
        </ol>

        <h3>Про Яремче:</h3>
        <p>
          Яремче - це невелике курортне містечко в Івано-Франківській області,
          яке заслужено називають воротами в Карпати. Воно розташоване в
          глибокій гірській долині на берегах річки Прут і з усіх боків оточене
          мальовничими вершинами.
        </p>

        <p>
          По суті, це ідеальна база для туристів: сюди легко дістатися, тут
          класна інфраструктура, знаменитий водоспад прямо в центрі та зручні
          старти для гірських маршрутів.
        </p>

        <p>
          А для мене це місто є особливим, тому що саме тут я провів найбільше
          свого часу, відпочиваючи з сім'єю.Частково я навіть можу назвати його
          ностальгічним: я не тільки часто його згадую, але час від часу вулиці
          й основні місці Яремча з'являються у моїх снах.
        </p>
      </main>
    );
  }
}

export default Content;
