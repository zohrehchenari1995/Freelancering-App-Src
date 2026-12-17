
import {default as DatePicker} from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"



function DatePickerField({label,date,setDate}) {
  const Picker = DatePicker.default;
  return (
    <div>
      <span className="mb-2 block text-secondary-700 font-bold  sm:text-sm md:text-base lg:text-lg  xl:text-xl">
        {label}
      </span>
      <Picker
      containerClassName="w-full"
      inputClass="textFeild__input w-full border border-secondary-400"
      value={date}
      onChange={(date)=>setDate(date)}
      format="YYYY/MM/DD"
      calendar={persian}
      locale={persian_fa}
     calendarPosition="bottom-center"

      />
    </div>
  )
}

export default DatePickerField