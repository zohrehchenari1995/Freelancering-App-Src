import React, { useState } from "react";
import TextFielod from "../../ui/TextField.jsx";
import { useForm } from "react-hook-form";
import TextField from "../../ui/TextField.jsx";

function CreateProjectForm() {
  const [title, setTitle] = useState("");
  const { register, formState:{errors}, handleSubmit} = useForm();

  const onSubmit=(data)=>{
    console.log(data);
  }
  return (
    <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
      <TextField label="عنوان پروژه" name="title" register={register} required 
         validationSchema={{
          required:"عنوان ضروری است",
          minLength:{
            value:10,
            message:"حداقل طول کاراکتر ۱۰ عدد"
          },
         }}
         errors={errors} 
      />

      <TextField label="توضیحات" name="description" register={register} required 
        validationSchema={{
         required :"توضیحات ضروری است",
          minLength:{
            value:15,
            message:"حداقل تعداد کاراکتر۱۵ عدد"
          }
        }}
        errors={errors}
      />
      <TextField label="بودجه" name="budget" register={register} required
        validationSchema={{
          required:"بودجه ضروری است",
          minLength:{
            value:6,
            message:"حداقل تعداد۶ رقم"
          }
        }}
        errors={errors}
      />
      <button type="submit" className="btn btn--primary w-full">تایید</button>
    </form>
  );
}

export default CreateProjectForm;
