import style from "./ListView.module.css"

const ListView = ({ list, sortingasc, sortingdec, Listreset }) => {
  return (
   <div id={style.ListView}>
      <h2>Number List</h2>

      {list.length === 0 ? (
        <p>No numbers added yet</p>
      ) : (
        list.map((n, i) => (
          <div key={i} id={style.numberlist}>
            <span style={{ fontWeight: "bold", color: "black" }}>{n}</span>
            <span id={style.indexnumber} style={{ color: "black", fontSize: "0.8rem" }}>
              {i + 1}
            </span>
          </div>
        ))
      )}

      <p>
        <b>Total Added Numbers:</b> {list.length}
      </p>

      <div id={style.buttondiv}>
        <button id={style.buttonlist} onClick={sortingasc}>Sort Asc</button>
        <button id={style.buttonlist} onClick={sortingdec}>Sort Dec</button>
        <button id={style.buttonlist} onClick={Listreset}>Reset </button>
      </div>
    </div>
  );
};

export default ListView;
