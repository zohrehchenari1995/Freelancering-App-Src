import React from "react";

function TextField({ label, name, type = "text", register, required,validationSchema,errors }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-bold sm:text-sm md:text-base lg:text-lg mb-2 xl:text-xl text-secondary-700"
      >
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        {... register(name,validationSchema)}
        id={name}
        type={type}
        className="textFeild__input w-full"
        autoComplete="off"
        name={name}
      />
      { errors && errors[name] && <span className="text-error block text-sm mt-2">{errors[name]?.message}</span>}
    </div>
  );
}

export default TextField;
