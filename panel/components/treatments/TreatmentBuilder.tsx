"use client";
import { ConfigProvider, Form, Input, InputNumber, Switch } from "antd";
import React from "react";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import toast from "react-hot-toast";
import { Lato } from "next/font/google";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

type Props = {};

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

const TreatmentBuilder = (props: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const handleSubmit = (values: any) => {
    let formattedData: any = {
      price: values.price,
      priceType: values.priceType,
    };

    // Optional: table
    if (values.isPublish !== undefined) {
      formattedData.isPublish = values.isPublish;
    }

    console.log("Final Data for DB:", formattedData);
    form.resetFields();
  };
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#f46197",
          boxShadow: "none",
          fontFamily: latoFont.style.fontFamily,
        },
        components: {
          Input: {
            activeShadow: "none",
            hoverBorderColor: "none",
            activeBorderColor: "none",
          },
        },
      }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={(label, info) => (
          <CustomFormRequiredMark label={label} info={info} />
        )}
        onFinishFailed={({ errorFields }) => {
          const errorMessage = errorFields
            .map((item) => item.errors.join(", "))
            .join(", ");
          toast.error(errorMessage);
        }}
      >
        {/* price */}
        <Form.Item
          name="price"
          label={`${t("PRICE")} (${t("EURO")})`}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", { name: t("PRICE") })}`,
            },
          ]}
        >
          <InputNumber
            placeholder={t("PLACEHOLDER_PREFIX", { name: t("PRICE") })}
            size="large"
            controls={false}
            className="!w-full"
          />
        </Form.Item>

        {/* price type */}
        <Form.Item
          name="priceType"
          label={t("PRICE_TYPE")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", { name: t("PRICE_TYPE") })}`,
            },
          ]}
        >
          <Input
            placeholder={`${t("PLACEHOLDER_PREFIX", {
              name: t("PRICE_TYPE"),
            })}, ${t("PRICE_TYPE_EXAMPLE")}`}
            size="large"
          />
        </Form.Item>

        {/* publish page */}
        <Form.Item
          name="isPublish"
          label={t("PUBLISH_PAGE")}
          valuePropName="checked"
          getValueFromEvent={(value) => value}
        >
          <Switch checkedChildren={t("YES")} unCheckedChildren={t("NO")} />
        </Form.Item>

        {/* submit */}
        <motion.button
          type="button"
          onClick={() => form.submit()}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
        >
          <p className="font-medium">{t("SUBMIT")}</p>
        </motion.button>
      </Form>
    </ConfigProvider>
  );
};

export default TreatmentBuilder;
