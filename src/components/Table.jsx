import TableHead from "./TableHead.jsx";
import TableBody from "./TableBody.jsx";
import Filter from "./Filter.jsx";
import { useState } from "react";
import Sort from "./Sort.jsx";

/*
   компонент, выводящий на страницу таблицу с пагинацией
   пропсы:
      data - данные для таблицы в виде массива объектов
*/

const Table = (props) => {
  const [dataTable, setDataTable] = useState(props.data);
  const [filteredData, setFilteredData] = useState(props.data);

  //количество страниц разбиения таблицы
  const showPagination = props.showPagination === true;
  const rowsPerPage = showPagination ? props.amountRows : dataTable.length;
  const n = Math.ceil(dataTable.length / rowsPerPage);

  const [activePage, setActivePage] = useState(n.toString());

  const changeActive = (event) => {
    setActivePage(event.target.innerHTML);
  };

  /*const updateDataTable = (value) => {
    setDataTable(value);
    //setActivePage("1");

    if (showPagination) {
      const last = Math.ceil(value.length / rowsPerPage);
      setActivePage(last.toString());
    } else {
      setActivePage("1");
    }
  };*/

  const updateFilteredData = (value) => {
    setFilteredData(value);
    setDataTable(value);

    if (showPagination) {
      const last = Math.ceil(value.length / rowsPerPage);
      setActivePage(last.toString());
    } else {
      setActivePage("1");
    }
  };

  const updateSortedData = (value) => {
    setDataTable(value);

    if (showPagination) {
      const last = Math.ceil(value.length / rowsPerPage);
      setActivePage(last.toString());
    } else {
      setActivePage("1");
    }
  };

  //TODO доделать п.4 шаг 3

  // массив с номерами страниц
  const arr = Array.from({ length: n }, (v, i) => i + 1);

  //формируем совокупность span с номерами страниц
  const pages = arr.map((item, index) => (
    <span
      key={index}
      onClick={changeActive}
      className={item == activePage ? "active" : "non-active"}
    >
      {" "}
      {item}{" "}
    </span>
  ));

  const reset = () => {
    setFilteredData(props.data);
    setDataTable(props.data);

    if (showPagination) {
      const last = Math.ceil(props.data.length / rowsPerPage);
      setActivePage(last.toString());
    } else {
      setActivePage("1");
    }
  };

  return (
    <>
      <h4>Фильтры</h4>
      <Filter
        filtering={updateFilteredData}
        data={dataTable}
        fullData={props.data}
        reset={reset}
      />
      <h4>Сортировка</h4>
      <Sort
        sortering={updateSortedData}
        data={filteredData}
        fullData={props.data}
        reset={reset}
      />

      <table>
        <TableHead head={Object.keys(props.data[0])} />
        <TableBody
          body={dataTable}
          amountRows={rowsPerPage}
          numPage={activePage}
        />
      </table>

      {/* <div className="pagination">{pages}</div> */}
      {showPagination && <div className="pagination">{pages}</div>}
    </>
  );
};

export default Table;
