"use client";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import { Link } from "@/i18n/navigation";
import { LoginOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input } from "antd";
import FormItem from "antd/es/form/FormItem";
import Password from "antd/es/input/Password";
import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLoginMutation } from "@/redux/api";
import LoadingSpinner from "@/components/LoadingSpinner";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

  const [login, { isLoading: loginIsLoading }] = useLoginMutation();

  const handleSubmit = async (values: any) => {
    try {
      await login({ email: values.email, password: values.password }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white relative max-w-[500px] w-[90%] flex flex-col rounded-lg shadow-shadow-2 bg-login-box p-3 border">
      <div className="p-3 rounded-lg grid place-items-center bg-white shadow-shadow-1 w-fit mx-auto mb-4">
        <LoginOutlined className="text-2xl" />
      </div>

      <p className="text-xl font-semibold text-center">{t("LOGIN_PROMPT")}</p>
      <p className="text-sm font-normal text-[#666] text-center">
        {t("LOGIN_DESCRIPTION")}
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

          <div className="">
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
            <Link
              href="/auth/forgot-password"
              className="block w-fit ml-auto mt-1 text-sm font-medium text-[#666] cursor-pointer hover:text-ayda-pink-dark transition-colors duration-300"
            >
              {t("FORGOT_PASSWORD")}
            </Link>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark lg:hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
          >
            <p className="font-medium">{t("LOGIN")}</p>
            {loginIsLoading && <LoadingSpinner />}
          </motion.button>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default page;
