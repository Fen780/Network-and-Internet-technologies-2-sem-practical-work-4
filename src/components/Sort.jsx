import { useState, useEffect } from "react";

const Sort = (props) => {
  const head = Object.keys(props.fullData[0]);

  const defaultSortLevels = [
    { field: "", desc: false },
    { field: "", desc: false },
    { field: "", desc: false },
  ];

  const [sortLevels, setSortLevels] = useState(defaultSortLevels);

  useEffect(() => {
    if (props.data === props.fullData) {
      setSortLevels(defaultSortLevels);
    }
  }, [props.data, props.fullData]);

  const handleSortLevelChange = (index, event) => {
    const value = event.target.value;
    const newSortLevels = [...sortLevels];
    newSortLevels[index].field = value;

    if (value === "") {
      for (let i = index + 1; i < newSortLevels.length; i++) {
        newSortLevels[i].field = "";
        newSortLevels[i].desc = false;
      }
    }
    setSortLevels(newSortLevels);
  };

  const handleDescChange = (index, event) => {
    const checked = event.target.checked;
    const newSortLevels = [...sortLevels];
    newSortLevels[index].desc = checked;
    setSortLevels(newSortLevels);
  };

  const handleSort = (event) => {
    event.preventDefault();

    const sorts = sortLevels.filter((level) => level.field !== "");

    if (sorts.length === 0) {
      props.sortering(props.data);
      return;
    }

    const dataToSort = [...props.data];

    dataToSort.sort((first, second) => {
      for (let { field, desc } of sorts) {
        let firstCell = first[field];
        let secondCell = second[field];

        if (firstCell === secondCell) continue;

        const num1 = Number(firstCell);
        const num2 = Number(secondCell);

        let comparison = 0;

        if (!isNaN(num1) && !isNaN(num2)) {
          comparison = num1 - num2;
        } else {
          comparison = String(firstCell).localeCompare(String(secondCell));
        }

        if (comparison !== 0) {
          return desc ? -comparison : comparison;
        }
      }
      return 0;
    });

    props.sortering(dataToSort);
  };

  /*const handleReset = () => {
    setSortLevels([
      { field: "", desc: false },
      { field: "", desc: false },
      { field: "", desc: false },
    ]);
    props.sortering(props.fullData);
  };*/

  const handleReset = () => {
    setSortLevels(defaultSortLevels);
    props.reset();
  };

  const getOptions = (colums) => {
    let options = [...colums];

    return [
      <option key="none" value="">
        Нет
      </option>,
      options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      )),
    ];
  };

  return (
    <form onSubmit={handleSort} onReset={handleReset}>
      <p>
        <label>Первый уровень: </label>
        <select
          value={sortLevels[0].field}
          onChange={(e) => handleSortLevelChange(0, e)}
        >
          {getOptions(head)}
        </select>
        <input
          type="checkbox"
          checked={sortLevels[0].desc}
          onChange={(e) => handleDescChange(0, e)}
          disabled={sortLevels[0].field === ""}
        />
        <label> по убыванию?</label>
      </p>

      <p>
        <label>Второй уровень: </label>
        <select
          value={sortLevels[1].field}
          onChange={(e) => handleSortLevelChange(1, e)}
          disabled={sortLevels[0].field === ""}
        >
          {getOptions(head.filter((h) => h !== sortLevels[0].field))}
        </select>
        <input
          type="checkbox"
          checked={sortLevels[1].desc}
          onChange={(e) => handleDescChange(1, e)}
          disabled={sortLevels[0].field === "" || sortLevels[1].field === ""}
        />
        <label> по убыванию?</label>
      </p>

      <p>
        <label>Третий уровень: </label>
        <select
          value={sortLevels[2].field}
          onChange={(e) => handleSortLevelChange(2, e)}
          disabled={sortLevels[1].field === ""}
        >
          {getOptions(
            head.filter(
              (h) => h !== sortLevels[0].field && h !== sortLevels[1].field,
            ),
          )}
        </select>
        <input
          type="checkbox"
          checked={sortLevels[2].desc}
          onChange={(e) => handleDescChange(2, e)}
          disabled={sortLevels[1].field === "" || sortLevels[2].field === ""}
        />
        <label> по убыванию?</label>
      </p>

      <div>
        <button type="submit">Сортировать</button>
        <button type="reset">Сбросить сортировку</button>
      </div>
    </form>
  );
};

export default Sort;
