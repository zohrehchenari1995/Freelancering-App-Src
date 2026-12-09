import React from 'react'
import RadioInput from './RadioInput'

function RadioInputGroup({register,watch,errors,configs}) {
  const {name,validationSchema={},options} =configs;
  return (
    <div>

     <div className="flex flex-wrap justify-center items-center gap-x-8">
            {options.map(({label, value})=>(
              
             
               <RadioInput
               key={value}
                name={name}
                id={value}
                value={value}
                label={label}
                register={register}
                watch={watch}
                validationSchema={validationSchema}
                errors={errors}
              />
           
              
           ) )}
             
            </div>
            {errors && errors["role"] && (
              <span className="text-error block flex-1">{errors["role"]?.message}</span>
            )}
                </div>
  )
}

export default RadioInputGroup