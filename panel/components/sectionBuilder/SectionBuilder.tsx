import { Lato } from "next/font/google";
import React from "react";
import { ConfigProvider, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import SectionCard from "./SectionCard";
import { motion } from "framer-motion";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useTranslations } from "next-intl";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: "400",
});

const SectionBuilder = () => {
  const t = useTranslations();
  const [form] = Form.useForm();

  return (
    <>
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
              colorErrorBorder: "transparent",
              colorErrorOutline: "transparent",
              colorErrorHover: "transparent",
            },
            Form: {
              colorErrorBorder: "transparent",
              colorErrorOutline: "transparent",
            },
          },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => {
            console.log("Final Values:", values);
          }}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
        >
          <Form.List name="sections">
            {(fields, { add, remove }) => {
              return (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <SectionCard
                      key={key}
                      name={name}
                      restField={restField}
                      onRemove={() => remove(name)}
                      form={form}
                    />
                  ))}

                  <motion.button
                    type="button"
                    onClick={() => add()}
                    whileTap={{ scale: 0.9 }}
                    className="bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-ayda-blue py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 border border-ayda-blue border-dashed w-full max-w-[900px]"
                  >
                    <PlusOutlined />
                    <p className="font-medium">{t("ADD_SECTION")}</p>
                  </motion.button>
                </>
              );
            }}
          </Form.List>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
          >
            <p className="font-medium">{t("SAVE_SECTION")}</p>
          </motion.button>
        </Form>
      </ConfigProvider>
    </>
  );
};

export default SectionBuilder;
