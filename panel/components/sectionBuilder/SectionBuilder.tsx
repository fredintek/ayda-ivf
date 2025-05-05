import { Lato } from "next/font/google";
import React from "react";
import { ConfigProvider, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import SectionCard from "./SectionCard";
import { motion } from "framer-motion";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

type Props = {
  pageId?: number;
};

const SectionBuilder = ({ pageId }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    if (
      !values.sections ||
      (Array.isArray(values.sections) && !(values.sections.length > 0))
    ) {
      toast.error(t("EMPTY_FORM_MESSAGE"));
      return;
    }
    const cleanedData = values.sections.map((section: any) => {
      const formattedSection: any = {
        title: section.title,
        description: section.description,
      };

      // Optional: table
      if (
        section.table?.headers?.length &&
        section.table?.rows?.length &&
        Array.isArray(section.table.rows)
      ) {
        formattedSection.table = {
          headers: section.table.headers,
          rows: section.table.rows,
        };
      }

      // Optional: image
      if (
        section.image &&
        Array.isArray(section.image) &&
        section.image.length > 0
      ) {
        // If image is stored as file object, extract URL or filename
        formattedSection.image = section.image.map(
          (obj: any) => obj.originFileObj
        );
      }

      // Optional: disclaimer
      if (
        section.disclaimer &&
        Object.values(section.disclaimer).some(Boolean)
      ) {
        formattedSection.disclaimer = section.disclaimer;
      }

      return formattedSection;
    });

    console.log("Final Data for DB:", cleanedData);
    form.resetFields();
  };

  return (
    <div>
      <p className="mb-2 capitalize text-lg md:text-xl font-bold">
        {t("ADD_SECTION")}
      </p>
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
                    className="bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-ayda-blue py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 border border-ayda-blue border-dashed w-full max-w-[1024px]"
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
            <p className="font-medium">{t("SUBMIT")}</p>
          </motion.button>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default SectionBuilder;
