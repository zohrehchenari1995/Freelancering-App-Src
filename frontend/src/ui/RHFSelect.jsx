import React from "react";

function RHFSelect({ label, name, register, options, required,errors,validationSchema }) {
  return (
    <div>
      <label htmlFor={name} className="block text-secondary-700 mb-2 font-bold  sm:text-sm md:text-base lg:text-lg  xl:text-xl">
        {label} {required && <span className="text-error">*</span>}
        </label>
      <select {...register(name, validationSchema)} id={name} className="textFeild__input w-full">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      
      </select>
      {errors && errors[name] && <span className="text-error">{errors[name]?.message}</span>}
    </div>
  );
}

export default RHFSelect;
