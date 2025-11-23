import { useState } from "react";

function App() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [age, setAge] = useState({ years: "--", months: "--", days: "--" });
  const [errors, setErrors] = useState({ day: "", month: "", year: "", global: "" });
 const [buttonImage, setButtonImage] = useState("/images/high-quality isolate2.png");


  const validate = () => {
    const newErrors = { day: "", month: "", year: "", global: "" };
    const today = new Date();
    const currentYear = today.getFullYear();

    // روز
    if (!day) {
      newErrors.day = "enter a day";
    } else if (day < 1 || day > 31) {
      newErrors.day = "enter a valid day";
    }

    // ماه
    if (!month) {
      newErrors.month = "enter a  month";
    } else if (month < 1 || month > 12) {
      newErrors.month = "enter a valid month";
    }

    // سال
    if (!year) {
      newErrors.year = "enter a valid year";
    } else if (year < 1900 || year > currentYear) {
      newErrors.year = `enter a year between 1900 and ${currentYear}`;
    }

 

    setErrors(newErrors);
    return Object.values(newErrors).every((msg) => msg === "");
  };

  const handleCalculate = () => {
    if (!validate()) {
      setAge({ years: "--", months: "--", days: "--" });
      return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
        setButtonImage("/images/high-quality isolate.png");

        setTimeout(() => {
      setButtonImage("/images/high-quality isolate2.png");
    }, 300);

  };

  return (
    <>
      <div className="bg-white w-[400px] h-[400px] flex pl-8 justify-center flex-col rounded-xl rounded-br-[130px] max-md:w-[380px] max-sm:p-7  ">
        {/* inputs */}
        <div className="flex">
          {/* day input */}
          <div className="flex flex-col">
            <label htmlFor="day" className="text-gray-400 text-xs font-bold mb-1">
              DAY
            </label>
            <input
              type="number"
              id="day"
              placeholder="DD"
              className={`w-20 border p-1.5 rounded-[4px] font-black text-black focus:outline-purple-300 ${
                errors.day ? "border-red-500" : "border-gray-300"
              }`}
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
            {errors.day && <span className="text-red-500 text-xs">{errors.day}</span>}
          </div>

          {/* month input */}
          <div className="flex flex-col mx-4.5">
            <label htmlFor="month" className="text-xs font-bold mb-1 text-gray-400">
              MONTH
            </label>
            <input
              type="number"
              id="month"
              placeholder="MM"
              className={`w-20 border p-1.5 rounded-[4px] font-black text-black focus:outline-purple-300 ${
                errors.month ? "border-red-500" : "border-gray-300"
              }`}
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
            {errors.month && <span className="text-red-500 text-xs">{errors.month}</span>}
          </div>

          {/* year input */}
          <div className="flex flex-col">
            <label htmlFor="year" className="text-xs font-bold mb-1 text-gray-400">
              YEAR
            </label>
            <input
              type="number"
              id="year"
              placeholder="YYYY"
              className={`w-20 border p-1.5 rounded-[4px] font-black text-black focus:outline-purple-300 ${
                errors.year ? "border-red-500" : "border-gray-300"
              }`}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
            {errors.year && <span className="text-red-500 text-xs">{errors.year}</span>}
          </div>
        </div>

        {/* button */}
        <div className="flex items-center mt-4">
          <hr className="text-[1px] text-gray-200 w-72" />
          <button onClick={handleCalculate} className="cursor-pointer">
  <img src={buttonImage} alt="button icon" className="w-14" />
          </button>
        </div>


        {/* date by age */}
        <div className="mt-4">
          <div>
            <span className="text-6xl font-bold text-purple-500">{age.years}</span>
            <span className="text-6xl font-bold text-black"> years</span>
          </div>
          <div>
            <span className="text-6xl font-bold text-purple-500">{age.months}</span>
            <span className="text-6xl font-bold text-black"> months</span>
          </div>
          <div>
            <span className="text-6xl font-bold text-purple-500">{age.days}</span>
            <span className="text-6xl font-bold text-black"> days</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;