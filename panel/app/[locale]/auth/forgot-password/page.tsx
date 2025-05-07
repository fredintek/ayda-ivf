"use client";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import { UnlockOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input } from "antd";
import FormItem from "antd/es/form/FormItem";
import { useTranslations } from "next-intl";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useForgotPasswordMutation } from "@/redux/api";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useRouter } from "@/i18n/navigation";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/redux/store";
import { setForgotPassword } from "@/redux/slices/authSlice";
import { getErrorMessage } from "@/utils/helpers";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [
    forgotPassword,
    {
      isLoading: forgotPasswordIsLoading,
      isError: forgotPasswordIsError,
      isSuccess: forgotPasswordIsSuccess,
      error: forgotPasswordError,
    },
  ] = useForgotPasswordMutation();

  const handleSubmit = async (values: any) => {
    try {
      await forgotPassword({ email: values.email }).unwrap();
      dispatch(setForgotPassword(values.email));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (forgotPasswordIsSuccess) {
      toast.success(t("CODE_SENT_TO_EMAIL"));
      router.push("reset-password");
    }

    if (forgotPasswordIsError) {
      const error = forgotPasswordError as any;
      toast.error(getErrorMessage(error));
    }
  }, [forgotPasswordIsSuccess, forgotPasswordIsError, forgotPasswordError]);

  return (
    <div className="bg-white relative max-w-[500px] w-[90%] flex flex-col border rounded-lg shadow-shadow-2 bg-login-box p-3">
      <div className="p-3 rounded-lg grid place-items-center bg-white shadow-shadow-1 w-fit mx-auto mb-4">
        <UnlockOutlined className="text-2xl" />
      </div>

      <p className="text-xl font-semibold text-center">
        {t("FORGOT_PASSWORD")}
      </p>
      <p className="text-sm font-normal text-[#666] text-center">
        {t("FORGOT_PASSWORD_DESCRIPTION")}
      </p>

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#41d3f8",
            borderRadius: 6,
            colorBorder: "#cecece",
            colorTextPlaceholder: "#cecece",
            fontFamily: "lato",
          },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="mt-4 flex flex-col gap-4"
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
        >
          <div className="">
            <FormItem
              label={t("EMAIL")}
              name="email"
              rules={[
                {
                  required: true,
                  message: `${t("FIELD_IS_REQUIRED", { name: t("EMAIL") })}`,
                },
                {
                  type: "email",
                  message: `${t("PLACEHOLDER_PREFIX_VALIDATE", {
                    name: t("EMAIL"),
                  })}`,
                },
              ]}
            >
              <Input
                className="bg-gray-200"
                placeholder={t("PLACEHOLDER_PREFIX", { name: t("EMAIL") })}
                size="large"
              />
            </FormItem>
          </div>
          <motion.button
            type="button"
            onClick={() => form.submit()}
            className="bg-ayda-pink-dark lg:hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
          >
            <p className="font-medium">{t("FORGOT_PASSWORD")}</p>
            {forgotPasswordIsLoading && <LoadingSpinner />}
          </motion.button>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default page;
