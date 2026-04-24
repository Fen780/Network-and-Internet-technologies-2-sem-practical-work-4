import { useState, useEffect } from "react";
/*
   компонент, для фильтрации таблицы
*/

const Filter = (props) => {
  const defaultFilter = {
    nameMovie: "",
    genre: "",
    country: "",
    yearFrom: "",
    yearTo: "",
    durationFrom: "",
    durationTo: "",
  };

  const [filter, setFilter] = useState(defaultFilter);

  useEffect(() => {
    if (props.data === props.fullData) {
      setFilter(defaultFilter);
    }
  }, [props.data, props.fullData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // создаем словарь со значениями полей формы
    const filterField = {
      Название: event.target["nameMovie"].value.toLowerCase(),
      Жанр: event.target["genre"].value.toLowerCase(),
      Страна: event.target["country"].value.toLowerCase(),
      Год: [
        event.target["yearFrom"].value === ""
          ? -Infinity
          : Number(event.target["yearFrom"].value),
        event.target["yearTo"].value === ""
          ? Infinity
          : Number(event.target["yearTo"].value),
      ],
      Продолжительность: [
        event.target["durationFrom"].value === ""
          ? -Infinity
          : Number(event.target["durationFrom"].value),
        event.target["durationTo"].value === ""
          ? Infinity
          : Number(event.target["durationTo"].value),
      ],
    };

    //фильтруем данные по значениям всех полей формы
    let arr = props.fullData;
    arr = arr.filter((item) =>
      String(item["Название"]).toLowerCase().includes(filterField["Название"]),
    );

    arr = arr.filter((item) =>
      String(item["Жанр"]).toLowerCase().includes(filterField["Жанр"]),
    );

    arr = arr.filter((item) =>
      String(item["Страна"]).toLowerCase().includes(filterField["Страна"]),
    );

    const [yearMin, yearMax] = filterField["Год"];
    arr = arr.filter(
      (item) =>
        Number(item["Год"]) >= yearMin && Number(item["Год"]) <= yearMax,
    );

    const [durationMin, durationMax] = filterField["Продолжительность"];
    arr = arr.filter(
      (item) =>
        Number(item["Продолжительность"]) >= durationMin &&
        Number(item["Продолжительность"]) <= durationMax,
    );

    //передаем родительскому компоненту новое состояние - отфильтрованный массив
    props.filtering(arr);
  };

  const handleReset = () => {
    //props.filtering(props.fullData);
    setFilter(defaultFilter);

    props.reset();
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      {/* <form onSubmit={handleSubmit} onReset={props.reset}> */}
      <p>
        <label>Название:</label>
        <input
          name="nameMovie"
          type="text"
          value={filter.nameMovie}
          onChange={handleChange}
        />{" "}
      </p>
      <p>
        <label>Жанр:</label>
        <input
          name="genre"
          type="text"
          value={filter.genre}
          onChange={handleChange}
        />{" "}
      </p>
      <p>
        <label>Страна:</label>
        <input
          name="country"
          type="text"
          value={filter.country}
          onChange={handleChange}
        />{" "}
      </p>
      <p>
        <label>Год от:</label>
        <input
          name="yearFrom"
          type="number"
          value={filter.yearFrom}
          onChange={handleChange}
        />{" "}
        <label> до: </label>
        <input
          name="yearTo"
          type="number"
          value={filter.yearTo}
          onChange={handleChange}
        />{" "}
      </p>
      <p>
        <label>Продолжительность (мин) от:</label>
        <input
          name="durationFrom"
          type="number"
          value={filter.durationFrom}
          onChange={handleChange}
        />{" "}
        <label> до: </label>
        <input
          name="durationTo"
          type="number"
          value={filter.durationTo}
          onChange={handleChange}
        />{" "}
      </p>
      <p>
        <button type="submit">Фильтровать</button>
        <button type="reset">Очистить фильтр</button>
      </p>
    </form>
  );
};

export default Filter;
