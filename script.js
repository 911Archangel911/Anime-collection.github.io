document.addEventListener("DOMContentLoaded", function () {
  const animeKey = "animeCollection";
  const ratingsKey = "animeRatings";
  const animeForm = document.getElementById("animeForm");
  const ratingForm = document.getElementById("ratingForm");
  const animeList = document.getElementById("animeList");
  const ratingList = document.getElementById("ratingList");
  const themeToggle = document.getElementById("themeToggle");
  /*ТЕМА */
  function updateThemeButtonText() {
    if (!themeToggle) return;
    if (document.body.classList.contains("dark-theme")) {
      themeToggle.textContent = "Светлая тема";
    } else {
      themeToggle.textContent = "Тёмная тема";
    }
  }
  function applySavedTheme() {
    const savedTheme = localStorage.getItem("siteTheme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
    updateThemeButtonText();
  }
  applySavedTheme();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");

      if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("siteTheme", "dark");
      } else {
        localStorage.setItem("siteTheme", "light");
      }
      updateThemeButtonText();
    });
  }
  /*localStorage*/
  function getAnimeCollection() {
    const data = localStorage.getItem(animeKey);
    return data ? JSON.parse(data) : [];
  }
  function saveAnimeCollection(data) {
    localStorage.setItem(animeKey, JSON.stringify(data));
  }
  function getRatings() {
    const data = localStorage.getItem(ratingsKey);
    return data ? JSON.parse(data) : [];
  }
  function saveRatings(data) {
    localStorage.setItem(ratingsKey, JSON.stringify(data));
  }
  /*КОЛЛЕКЦИЯ АНИМЕ */
  function renderAnimeList() {
    if (!animeList) return;
    const collection = getAnimeCollection();
    if (collection.length === 0) {
      animeList.innerHTML = '<p class="empty-message">Пока нет добавленных аниме.</p>';
      return;
    }
    animeList.innerHTML = "";
    collection.forEach(function (anime, index) {
      const safeTotal = anime.total > 0 ? anime.total : 1;
      const progressPercent = Math.min(
        100,
        Math.round((anime.watched / safeTotal) * 100)
      );
      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML = `
        <h3>${anime.title}</h3>
        <p>Сезон: ${anime.season}</p>
        <p>Серии: ${anime.watched} / ${anime.total}</p>
        <p class="progress">Прогресс: ${progressPercent}%</p>
        <button type="button" class="delete-anime" data-index="${index}">Удалить</button>
      `;
      animeList.appendChild(item);
    });
    const deleteButtons = document.querySelectorAll(".delete-anime");
    deleteButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(this.dataset.index);
        deleteAnime(index);
      });
    });
  }
  function deleteAnime(index) {
    const collection = getAnimeCollection();
    if (index >= 0 && index < collection.length) {
      collection.splice(index, 1);
      saveAnimeCollection(collection);
      renderAnimeList();
    }
  }
  if (animeForm) {
    animeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const titleInput = document.getElementById("title");
      const seasonInput = document.getElementById("season");
      const watchedInput = document.getElementById("watched");
      const totalInput = document.getElementById("total");
      if (!titleInput || !seasonInput || !watchedInput || !totalInput) return;
      const title = titleInput.value.trim();
      const season = Number(seasonInput.value);
      const watched = Number(watchedInput.value);
      const total = Number(totalInput.value);
      if (!title || season < 1 || watched < 0 || total < 1 || watched > total) {
        alert("Проверьте правильность введённых данных.");
        return;
      }
      const collection = getAnimeCollection();
      collection.push({
        title: title,
        season: season,
        watched: watched,
        total: total
      });
      saveAnimeCollection(collection);
      animeForm.reset();
      renderAnimeList();
    });
  }
  /*ОЦЕНКИ*/
  function renderRatingList() {
    if (!ratingList) return;
    const ratings = getRatings();
    if (ratings.length === 0) {
      ratingList.innerHTML = '<p class="empty-message">Пока нет оценок.</p>';
      return;
    }
    ratingList.innerHTML = "";
    ratings.forEach(function (rating, index) {
      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML = `
        <h3>${rating.title}</h3>
        <p>Сезон: ${rating.season}</p>
        <p>Оценка: ${rating.value} / 10</p>
        <button type="button" class="delete-rating" data-index="${index}">Удалить</button>
      `;
      ratingList.appendChild(item);
    });
    const deleteButtons = document.querySelectorAll(".delete-rating");
    deleteButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(this.dataset.index);
        deleteRating(index);
      });
    });
  }
  function deleteRating(index) {
    const ratings = getRatings();
    if (index >= 0 && index < ratings.length) {
      ratings.splice(index, 1);
      saveRatings(ratings);
      renderRatingList();
    }
  }
  if (ratingForm) {
    ratingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const titleInput = document.getElementById("ratingTitle");
      const seasonInput = document.getElementById("ratingSeason");
      const valueInput = document.getElementById("ratingValue");
      if (!titleInput || !seasonInput || !valueInput) return;
      const title = titleInput.value.trim();
      const season = Number(seasonInput.value);
      const value = Number(valueInput.value);
      if (!title || season < 1 || value < 1 || value > 10) {
        alert("Введите корректную оценку от 1 до 10.");
        return;
      }
      const ratings = getRatings();
      ratings.push({
        title: title,
        season: season,
        value: value
      });

      saveRatings(ratings);
      ratingForm.reset();
      renderRatingList();
    });
  }
  /*ПЕРВИЧНАЯ ОТРИСОВКА*/
  renderAnimeList();
  renderRatingList();
});