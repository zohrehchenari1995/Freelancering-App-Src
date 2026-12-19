import React, { useState } from "react";
import TextFielod from "../../ui/TextField.jsx";
import { useForm } from "react-hook-form";
import TextField from "../../ui/TextField.jsx";
import RHFSelect from "../../ui/RHFSelect.jsx";
import {WithContext as ReactTags,SEPARATORS} from "react-tag-input";
import DatePickerField from "../../ui/DatePickerField.jsx";
import useCategories from "../../hooks/useCategories.js";



function CreateProjectForm() {
  const [title, setTitle] = useState("");
  // for validation......
  const { register, formState:{errors}, handleSubmit} = useForm();
  //for tags input...
  const[tags,setTags] = useState([])
  // for datepicker(dedline)...
  const [date,setDate] = useState(new Date());

  // on submit for all form and input-tags....
  const onSubmit=(data)=>{
    console.log({
      ...data,tags
    });
  }
  
  // call customhooks useCategories for input category....
  const {categories} = useCategories();

  // handler for handle Tags with(handleAddition and handleDelete)...
  const handleAddition= (tag)=>{
    setTags((prevTags)=> [...prevTags , tag]);
  }

  const handleDelete = (index)=>{
    setTags((prevTags)=>prevTags.filter((element,i)=> i!== index));
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {/* project title.... */}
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
      {/* description.... */}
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
      {/* budget.... */}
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
    {/* category.... */}
     <RHFSelect label="دسته بندی" name="category" register={register} required options={categories}
     validationSchema={{
      required:"انتخاب دسته بندی ضروری است"
    }}
     errors={errors}/>

    {/* tags.... */}
    <div>
      <label htmlFor="" className="block text-secondary-700 mb-2 font-bold  sm:text-sm md:text-base lg:text-lg  xl:text-xl">تگ</label>
        <ReactTags tags={tags} handleAddition={handleAddition} handleDelete={handleDelete} separators={[SEPARATORS.ENTER, SEPARATORS.COMMA]}
      inputFieldPosition="bottom"
    />
    </div>

    {/* dedline... */}
    <DatePickerField  date={date} setDate={setDate} label="ددلاین"/>


      <button type="submit" className="btn btn--primary w-full">تایید</button>
    </form>
  );
}

export default CreateProjectForm;
