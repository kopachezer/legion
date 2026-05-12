import { effectiveness, DAMAGE_TYPES, ARMOR_TYPES } from './data/types.js';
import { fighters } from './data/fighters.js';
import { waves } from './data/waves.js';

document.addEventListener('DOMContentLoaded', () => {
  // ===== ЭКРАНЫ =====
  const screenStart = document.getElementById('screen-start');
  const screenTest = document.getElementById('screen-test');
  const screenReport = document.getElementById('screen-report');

  // ===== СТАРТОВЫЙ ЭКРАН =====
  const btnStart = document.getElementById('btn-start');

  // ===== ЭКРАН ТЕСТА =====
  const fighterNameEl = document.getElementById('fighter-name');
  const fighterImgEl = document.getElementById('fighter-img');
  const fighterCard = document.getElementById('fighter-card');
  const waveNameEl = document.getElementById('wave-name');
  const waveImgEl = document.getElementById('wave-img');
  const waveCard = document.getElementById('wave-card');
  const questionsContainer = document.getElementById('questions-container');
  const btnConfirm = document.getElementById('btn-confirm');
  const btnStop = document.getElementById('btn-stop');
  const btnContinue = document.getElementById('btn-continue');
  const feedbackEl = document.getElementById('feedback');
  const scoreCurrentEl = document.getElementById('score-current');

  // ===== ЭКРАН ОТЧЁТА =====
  const reportTitleEl = document.getElementById('report-title');
  const reportTotalEl = document.getElementById('report-total');
  const reportCorrectEl = document.getElementById('report-correct');
  const btnRestart = document.getElementById('btn-restart');

  // ===== ПЕРЕМЕННЫЕ СОСТОЯНИЯ =====
  let questionQueue = [];
  let currentIndex = 0;
  let correctAnswers = null;
  let totalCorrect = 0;
  let testFinished = false;

  // ===== ПУТИ К ИКОНКАМ =====
  // const ATK_ICON_PATH = 'images_attack_types/';
  // const ARM_ICON_PATH = 'images_armor_types/';

  // ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
  function getAttackImage(attackType) {
    let result = null;
    DAMAGE_TYPES.forEach(el => {
      if(el.type == attackType) {
        result = el.image;
      }
    });
    return result;
  }

    function getArmorImage(armorType) {
    let result = null;
    ARMOR_TYPES.forEach(el => {
      if(el.type == armorType) {
        result = el.image;
      }
    });
    return result;    
  }
  function getAttackTypeLabel(type) {
    return type ? type.charAt(0).toUpperCase() + type.slice(1) : '';
  }

  function getArmorTypeLabel(type) {
    return type ? type.charAt(0).toUpperCase() + type.slice(1) : '';
  }

  function getOverallRating(attackerType, defenderType, isAttack, fighterId) {
    const effect = effectiveness[attackerType][defenderType];
    const result = { fighterId };

    if (isAttack) {
      if (attackerType === 'Не атакует') {
        result.value = 'no_atack';
      } else if (effect > 0) {
        result.value = 'strong_attack';
      } else if (effect < 0) {
        result.value = 'weak_attack';
      } else {
        result.value = 'neutral_attack';
      }
    } else {
      if (effect > 0) {
        result.value = 'weak_armor';
      } else if (effect < 0) {
        result.value = 'strong_armor';
      } else {
        result.value = 'neutral_armor';
      }
    }
    return result;
  }

  function fightUnits(unit) {
    let units = [];
    units.push(unit);
    if (unit.children) {
      unit.children.forEach(childId => {
        let child = fighters.find(f => f.id === childId);
        if (child) units.push(child);
      });
    }
    return units;
  }

  function getOutcomeKey(fighter, wave) {
    let units = fightUnits(fighter);
    let result = [];
    console.log(wave);
    console.log(fighter);
    units.forEach(u => {
      result.push(getOverallRating(u.attackType, wave.armorType, true, u.id));
      result.push(getOverallRating(wave.attackType, u.armorType, false, u.id));
    });
    return result;
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildQuestionQueue() {
    const pairs = [];
    for (const fighter of fighters) {
      if (fighter.hasParent) continue;
      for (const wave of waves) {
        pairs.push({ fighter, wave });
      }
    }
    return shuffleArray(pairs);
  }

  // Заполнение блока характеристик для карточки
  function fillCharacterStats(statsContainer, attackType, armorType) {
    const attackIcon = statsContainer.querySelector('.stat-line:first-child .stat-icon');
    const attackText = statsContainer.querySelector('.stat-line:first-child span');
    const armorIcon = statsContainer.querySelector('.stat-line:last-child .stat-icon');
    const armorText = statsContainer.querySelector('.stat-line:last-child span');

    attackIcon.src = getAttackImage(attackType);
    attackIcon.alt = attackType;
    attackText.textContent = getAttackTypeLabel(attackType);

    armorIcon.src = getArmorImage(armorType);
    armorIcon.alt = armorType;
    armorText.textContent = getArmorTypeLabel(armorType);
  }

  // Показать все характеристики с анимацией
  function revealAllStats() {
    document.querySelectorAll('.character-card').forEach(card => {
      card.classList.add('reveal-stats');
    });
  }

  // Сброс анимации (убираем классы)
  function resetAllStats() {
    document.querySelectorAll('.character-card').forEach(card => {
      card.classList.remove('reveal-stats');
    });
  }

  // ===== ОТРИСОВКА ВОПРОСОВ ДЛЯ ВСЕХ ЮНИТОВ =====
  function renderQuestions(units, waveAttackType, waveArmorType) {
    questionsContainer.innerHTML = '';
    let globalIdx = 0;

    units.forEach((unit, index) => {
      const unitDiv = document.createElement('div');
      unitDiv.className = 'unit-block';

      const nameH4 = document.createElement('h4');
      nameH4.textContent = unit.name;
      unitDiv.appendChild(nameH4);

      // Для детей (индекс > 0) добавляем карточку с фото и характеристиками
      if (index > 0) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'character-card child-card';

        const img = document.createElement('img');
        img.src = unit.image;
        img.alt = unit.name;
        img.width = 80;
        cardDiv.appendChild(img);

        const statsDiv = document.createElement('div');
        statsDiv.className = 'character-stats';
        statsDiv.innerHTML = `
          <div class="stat-line">
            <img class="stat-icon" src="" alt="атака">
            <span></span>
          </div>
          <div class="stat-line">
            <img class="stat-icon" src="" alt="броня">
            <span></span>
          </div>
        `;
        cardDiv.appendChild(statsDiv);
        unitDiv.appendChild(cardDiv);

        // Заполняем характеристики ребенка
        fillCharacterStats(statsDiv, unit.attackType, unit.armorType);
      }

      // Атака
      const attackP = document.createElement('p');
      attackP.textContent = 'Атака:';
      unitDiv.appendChild(attackP);
      const attackValues = ['strong_attack', 'weak_attack', 'neutral_attack', 'no_atack'];
      const attackLabels = ['Сильна', 'Слаба', 'Нейтральна', 'Не атакует'];
      attackValues.forEach((val, i) => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="radio" name="answer-${globalIdx}" value="${val}" data-fighter-id="${unit.id}"> ${attackLabels[i]}`;
        unitDiv.appendChild(label);
      });

      // Броня
      const armorP = document.createElement('p');
      armorP.textContent = 'Броня:';
      unitDiv.appendChild(armorP);
      globalIdx++;
      const armorValues = ['strong_armor', 'weak_armor', 'neutral_armor'];
      const armorLabels = ['Сильна', 'Слаба', 'Нейтральна'];
      armorValues.forEach((val, i) => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="radio" name="answer-${globalIdx}" value="${val}" data-fighter-id="${unit.id}"> ${armorLabels[i]}`;
        unitDiv.appendChild(label);
      });

      questionsContainer.appendChild(unitDiv);
      globalIdx++;
    });
  }

  // ===== УПРАВЛЕНИЕ ЭКРАНАМИ =====
  function showScreen(screen) {
    screenStart.classList.add('hidden');
    screenTest.classList.add('hidden');
    screenReport.classList.add('hidden');
    screen.classList.remove('hidden');
  }

  // ===== ПОКАЗ ТЕКУЩЕГО ВОПРОСА =====
  function showCurrentQuestion() {
    if (currentIndex >= questionQueue.length) {
      finishTest(true);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    const { fighter, wave } = questionQueue[currentIndex];
    const units = fightUnits(fighter);
    correctAnswers = getOutcomeKey(fighter, wave);

    // Заполняем основного бойца
    fighterNameEl.textContent = fighter.name;
    fighterImgEl.src = fighter.image;
    fighterImgEl.alt = fighter.name;

    // Заполняем волну
    waveNameEl.textContent = wave.id;
    waveImgEl.src = wave.image;
    waveImgEl.alt = wave.name;

    // Заполняем характеристики верхних карточек
    const fighterStats = fighterCard.querySelector('.character-stats');
    fillCharacterStats(fighterStats, fighter.attackType, fighter.armorType);
    const waveStats = waveCard.querySelector('.character-stats');
    fillCharacterStats(waveStats, wave.attackType, wave.armorType);

    // Сброс анимаций характеристик (на случай повтора)
    resetAllStats();

    // Отрисовываем вопросы
    renderQuestions(units);

    feedbackEl.innerHTML = '';
    btnContinue.classList.add('hidden');
    btnConfirm.classList.remove('hidden');
    btnStop.classList.remove('hidden');
    scoreCurrentEl.textContent = `Правильно: ${totalCorrect} / ${currentIndex}`;
  }

  // ===== ОБРАБОТКА ОТВЕТА =====
  function handleConfirm() {
    const totalQuestions = correctAnswers.length;
    const userAnswers = [];
    let allSelected = true;

    for (let i = 0; i < totalQuestions; i++) {
      const selected = document.querySelector(`input[name="answer-${i}"]:checked`);
      if (!selected) {
        allSelected = false;
        break;
      }
      userAnswers.push({
        value: selected.value,
        fighterId: Number(selected.dataset.fighterId)
      });
    }

    if (!allSelected) {
      alert('Пожалуйста, ответьте на все вопросы.');
      return;
    }

    function getIncorrectAnswers(userAnswers, correctAnswers) {
      const incorrect = [];
      for (let i = 0; i < userAnswers.length; i++) {
        const ua = userAnswers[i];
        const ca = correctAnswers[i];
        if (ua.value !== ca.value || ua.fighterId !== ca.fighterId) {
          incorrect.push({ ...ua, index: i });
        }
      }
      return incorrect;
    }

    const incorrect = getIncorrectAnswers(userAnswers, correctAnswers);
    const isCorrect = incorrect.length === 0;

    if (isCorrect) totalCorrect++;
    currentIndex++;

    if (isCorrect) {
      feedbackEl.innerHTML = '✅ Верно! Все ответы правильные.';
      feedbackEl.style.color = 'green';
    } else {
      feedbackEl.innerHTML = '❌ Ошибка! Некоторые ответы неверны. Правильные ответы подсвечены.';
      feedbackEl.style.color = 'red';
    }

    highlightCorrectAnswers();
    if (incorrect.length > 0) {
      highlightIncorrectAnswers(incorrect);
    }

    // Показываем характеристики с анимацией для всех юнитов
    revealAllStats();

    btnConfirm.classList.add('hidden');
    btnContinue.classList.remove('hidden');
  }

  function highlightCorrectAnswers() {
    document.querySelectorAll('.correct-answer')
      .forEach(el => el.classList.remove('correct-answer'));

    for (let i = 0; i < correctAnswers.length; i++) {
      const radio = document.querySelector(
        `input[name="answer-${i}"][value="${correctAnswers[i].value}"]`
      );
      if (radio) {
        radio.closest('label').classList.add('correct-answer');
      }
    }
  }

  function highlightIncorrectAnswers(incorrectAnswers) {
    document.querySelectorAll('.incorrect-answer')
      .forEach(el => el.classList.remove('incorrect-answer'));

    incorrectAnswers.forEach(wrong => {
      const radio = document.querySelector(
        `input[name="answer-${wrong.index}"]` +
        `[value="${wrong.value}"]` +
        `[data-fighter-id="${wrong.fighterId}"]`
      );
      if (radio) {
        radio.closest('label').classList.add('incorrect-answer');
      }
    });
  }

  // ===== ПРОДОЛЖИТЬ / ОСТАНОВИТЬ =====
  function handleContinue() {
    if (currentIndex >= questionQueue.length) {
      finishTest(true);
      return;
    }
    questionsContainer.innerHTML = '';
    resetAllStats();
    showCurrentQuestion();
  }

  function handleStop() {
    finishTest(false);
  }

  function finishTest(naturalEnd) {
    testFinished = true;
    showScreen(screenReport);

    const totalQuestions = questionQueue.length;
    const answeredQuestions = naturalEnd ? totalQuestions : currentIndex;
    reportTitleEl.textContent = naturalEnd
      ? 'Поздравляем! Вы прошли тест до конца'
      : 'Тест остановлен';
    reportTotalEl.textContent = `Всего вопросов в тесте: ${answeredQuestions}`;
    reportCorrectEl.textContent = `Правильных ответов: ${totalCorrect}`;
  }

  // ===== ПЕРЕЗАПУСК =====
  function restartTest() {
    questionQueue = buildQuestionQueue();
    currentIndex = 0;
    totalCorrect = 0;
    testFinished = false;
    showScreen(screenStart);
  }

  // ===== ПРИВЯЗКА СОБЫТИЙ =====
  btnStart.addEventListener('click', () => {
    questionQueue = buildQuestionQueue();
    currentIndex = 0;
    totalCorrect = 0;
    testFinished = false;
    showScreen(screenTest);
    showCurrentQuestion();
  });

  btnConfirm.addEventListener('click', handleConfirm);
  btnContinue.addEventListener('click', handleContinue);
  btnStop.addEventListener('click', handleStop);
  btnRestart.addEventListener('click', restartTest);

  showScreen(screenStart);
});