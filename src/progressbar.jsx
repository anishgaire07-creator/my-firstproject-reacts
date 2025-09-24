import "./App.css";
function Progressbar({ value }) {
  return (
    <div className="progressbar">
      <progress value={value} max="100"></progress>
      <span>{value}%</span>
    </div>
  );
}

export default Progressbar;