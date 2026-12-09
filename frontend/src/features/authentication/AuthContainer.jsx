import React, { useState } from "react";
import SendOTPForm from "./SendOTPForm";
import CheckOTPForm from "./CheckOTPForm";
import { useMutation } from "@tanstack/react-query";
import { getOtp } from "../../services/authService";
import toast from "react-hot-toast";
import {useForm} from "react-hook-form"

function AuthContainer() {
  // use reactQuery for handle request and delay in change setSetep...
  const { isPending: isSendingOtp, mutateAsync,data: otpResponse} = useMutation({
    mutationFn: async ({ phoneNumber }) => {
      const startTime = Date.now();

      const data = await getOtp({ phoneNumber });
      const defTime = Date.now() - startTime;
      const remaindTime = Math.max(0, 500 - defTime);

      await new Promise((resolve) => {
        return setTimeout(resolve, remaindTime);
      });
      return data;
    },
  });

  // eventhaqndler...
  const sendOtpHandler = async (data) => {
    try {
      const {message} = await mutateAsync(data);
      setStep(2);

      toast.success(message);
    } catch (error) {
      console.log(error?.response?.data?.message);
  
      
    }
  };
  const [step, setStep] = useState(1);

  // for validation form with(react-hook-form)
  const {register, handleSubmit,getValues} = useForm();

  const renderStep = () => {
    switch (step) {
      case 1: {
        return (
          <SendOTPForm
            setStep={setStep}
            register={register}
            onSubmit={handleSubmit(sendOtpHandler)}
            isSendingOtp={isSendingOtp}
          />
        );
      }
      case 2: {
        return (
          <CheckOTPForm
            phoneNumber={getValues("phoneNumber")}
            onBack={() => setStep((s) => s - 1)}
            onResendOtp={sendOtpHandler}
            otpResponse={otpResponse}
          />
        );
      }
      default:
        return null;
    }
  };
  return <div className="w-full sm:max-w-screen-sm">{renderStep()}</div>;
}

export default AuthContainer;
