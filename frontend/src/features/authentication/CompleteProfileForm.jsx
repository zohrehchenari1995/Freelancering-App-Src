import React, { useState } from "react";
import TextField from "../../ui/TextField";
import RadioInput from "../../ui/RadioInput";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { CompleteProfile } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import Loading from "../../ui/Loading";
import { useForm } from "react-hook-form";
import RadioInputGroup from "../../ui/RadioInputGroup";

function CompleteProfileForm() {
  // for validate form.....
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  // send request to backend...
  const { isPending, mutateAsync } = useMutation({
    mutationFn: async ({ name, email, role }) => {
      const startTime = Date.now();

      const data = await CompleteProfile({ name, email, role });
      const difTime = Date.now() - startTime;
      console.log(data);
      const remaindTime = Math.max(0, 500 - difTime);

      await new Promise((resolve) => {
        return setTimeout(resolve, remaindTime);
      });
      return data;
    },
  });

  // send info form to backend....
  const onSubmit = async (data) => {
    try {
      const { user, message } = await mutateAsync(data);
      console.log(user, message);
      toast.success(message);

      // check isActive user....
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتطار تایید است", { icon: "👏" });
        return;
      }

      if (user.isActive) {
        // if(user.role=== "OWNER") navigate("/owner");
        // if(user.role === "FREELANCER") navigate("/freelancer");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-10">
      <div className="p-4 mb-8 font-bold text-secondary-900 text-lg md:text-xl">
        تکمیل اطلاعات
      </div>
      <div className="container sm:max-w-screen-sm">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="نام و نام خانوادگی"
            name="name"
            type="text"
            register={register}
            validationSchema={{ required: "نام و نام خانوادگی ضروری است" }}
            errors={errors}
          />

          <TextField
            label="ایمیل"
            name="email"
            type="email"
            register={register}
            validationSchema={{ required: "ایمیل ضروری است",
             pattern:{
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
               message:"ایمیل نامعتبر"
             }

             }}
            errors={errors}
          />
          <div>
          <RadioInputGroup 
              errors={errors}
              register={register}
              watch={watch}
              configs={{
                name:"role",
                validationSchema:{required:"انتخاب نقش ضروری است"},
                options:[
                  {value:"OWNER",label:"کارفرما"},
                  {value:"FREELANCER",label:"فریلنسر"}
                ]
              }}
          />
          </div>

          {isPending ? (
            <Loading />
          ) : (
            <button className="btn btn--primary w-full" type="submit">
              تایید اطلاعات
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default CompleteProfileForm;
