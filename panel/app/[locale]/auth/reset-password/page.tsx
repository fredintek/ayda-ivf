"use client";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import { useRouter } from "@/i18n/navigation";
import { useResetPasswordMutation } from "@/redux/api";
import { setForgotPassword } from "@/redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { ReloadOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input } from "antd";
import FormItem from "antd/es/form/FormItem";
import OTP from "antd/es/input/OTP";
import Password from "antd/es/input/Password";
import { useTranslations } from "next-intl";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getErrorMessage } from "@/utils/helpers";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const router = useRouter();

  const [
    resetPassword,
    {
      isLoading: resetPasswordIsLoading,
      isError: resetPasswordIsError,
      isSuccess: resetPasswordIsSuccess,
      error: resetPasswordError,
    },
  ] = useResetPasswordMutation();

  const handleSubmit = async (values: any) => {
    try {
      await resetPassword({
        token: values.otp,
        email: values.email,
        password: values.password,
      }).unwrap();
      dispatch(setForgotPassword(""));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (authState.forgotPasswordEmail) {
      form.setFieldsValue({
        email: authState.forgotPasswordEmail,
      });
    }
  }, [authState]);

  useEffect(() => {
    if (resetPasswordIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      router.replace("login");
    }

    if (resetPasswordIsError) {
      const error = resetPasswordError as any;
      toast.error(getErrorMessage(error));
    }
  }, [resetPasswordIsSuccess, resetPasswordIsError, resetPasswordError]);

  return (
    <div className="bg-white relative max-w-[500px] w-[90%] flex flex-col border rounded-lg shadow-shadow-2 bg-login-box p-3">
      <div className="p-3 rounded-lg grid place-items-center bg-white shadow-shadow-1 w-fit mx-auto mb-4">
        <ReloadOutlined className="text-2xl" />
      </div>

      <p className="text-xl font-semibold text-center">{t("RESET_PASSWORD")}</p>
      <p className="text-sm font-normal text-[#666] text-center">
        {t("RESET_PASSWORD_DESCRIPTION")}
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
          className="mt-4 flex flex-col gap-1"
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
        >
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
              disabled
            />
          </FormItem>

          {/* OTP */}
          <FormItem
            label={t("OTP")}
            name="otp"
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", { name: t("OTP") })}`,
              },
            ]}
          >
            <OTP length={6} size="large" status={""} type="text" />
          </FormItem>

          <FormItem
            label={t("PASSWORD")}
            name="password"
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", { name: t("PASSWORD") })}`,
              },
              {
                pattern:
                  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                message: `${t("PASSWORD_VALIDATION_MESSAGE")}`,
              },
            ]}
          >
            <Password
              className="bg-gray-200"
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("PASSWORD") })}
              size="large"
            />
          </FormItem>

          <FormItem
            label={t("CONFIRM_PASSWORD")}
            name="confirmPassword"
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", {
                  name: t("CONFIRM_PASSWORD"),
                })}`,
              },
              {
                validator: (_, value) => {
                  if (!value || value === form.getFieldValue("password")) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(`${t("CONFIRM_PASSWORD_VALIDATION_MESSAGE")}`)
                  );
                },
              },
            ]}
          >
            <Password
              className="bg-gray-200"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("CONFIRM_PASSWORD"),
              })}
              size="large"
            />
          </FormItem>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark lg:hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
          >
            <p className="font-medium">{t("RESET_PASSWORD")}</p>
            {resetPasswordIsLoading && <LoadingSpinner />}
          </motion.button>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default page;
