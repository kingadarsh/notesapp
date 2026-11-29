function InptBtn({ placeholder, inpt, setInpt, onAdd }) {
  const handleChange = (e) => {
    setInpt(e.target.value);
    console.log(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onAdd();
    }
  };

  return (
    <div className="text-black flex items-center flex-wrap justify-center">
      <input
        type="text"
        id="InptBtn"
        value={inpt}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="bg-white text-center w-80 sm:w-96 h-10 rounded-2xl px-4"
      />

      <button
        type="button"
        onClick={onAdd}
        className="bg-red-200 w-20 h-10 rounded ml-3 hover:bg-red-300 hover:cursor-pointer font-medium"
      >
        Add
      </button>
    </div>
  );
}

export default InptBtn;