"use client";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Form, Input, Popconfirm, Upload } from "antd";
import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";

type Props = {};

const Hero = (props: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    console.log("cleaned values", values);
  };

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {t("HERO_SECTION")}
      </p>
      {/* uploaded images */}
      <div className="overflow-x-auto p-2">
        <div className="flex gap-6">
          {Array.from({ length: 12 }).map((_: any, idx: number) => (
            <div
              key={idx}
              className="relative h-[200px] lg:h-[250px] aspect-square shadow-card-1 bg-gray-300"
            >
              <Popconfirm
                title={t("ARE_YOU_SURE")}
                onConfirm={() => console.log("hello")}
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-2 right-2 text-ayda-pink-dark cursor-pointer w-fit h-fit"
                >
                  <DeleteOutlined />
                </motion.div>
              </Popconfirm>
            </div>
          ))}
        </div>
      </div>

      {/* hero form */}
      <div className="w-full max-w-[900px] mt-4">
        <Form
          onFinish={handleSubmit}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          form={form}
          layout="vertical"
        >
          {/* Hero Title */}
          <Form.Item
            name="title"
            label={t("TITLE")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("TITLE"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("TITLE")} />
          </Form.Item>

          {/* Hero Short Text */}
          <Form.Item
            name="text"
            label={t("SHORT_TEXT")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("SHORT_TEXT"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("SHORT_TEXT")} />
          </Form.Item>

          {/* Opening Hours - Weekdays */}
          <Form.Item
            name="openingHoursWeekdays"
            label={t("OPENING_HOURS_WEEKDAYS")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("OPENING_HOURS_WEEKDAYS"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("EG_MON_FRI_9AM_5PM")} />
          </Form.Item>

          {/* Opening Hours - Weekends */}
          <Form.Item
            name="openingHoursWeekends"
            label={t("OPENING_HOURS_WEEKENDS")}
            // rules={[
            //   {
            //     required: true,
            //     message: t("FIELD_IS_REQUIRED", {
            //       name: t("OPENING_HOURS_WEEKENDS"),
            //     }),
            //   },
            // ]}
          >
            <Input size="large" placeholder={t("EG_SAT_SUN_10AM_2PM")} />
          </Form.Item>

          {/* Hero Images */}
          <Form.Item
            name="images"
            label={t("HERO_IMAGES")}
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            // rules={[
            //   {
            //     required: true,
            //     message: t("FIELD_IS_REQUIRED", {
            //       name: t("HERO_IMAGES"),
            //     }),
            //   },
            // ]}
          >
            <Upload listType="picture" beforeUpload={() => false} multiple>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="bg-transparent border hover:border-ayda-pink-dark text-ayda-gray-dark hover:text-ayda-pink-dark transition-colors duration-300 ease-in h-[39.6px] py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
              >
                <UploadOutlined />
                <p className="font-medium">{t("CLICK_TO_UPLOAD")}</p>
              </motion.button>
            </Upload>
          </Form.Item>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 w-full"
          >
            <p className="font-medium">{t("SAVE_CHANGES")}</p>
          </motion.button>
        </Form>
      </div>
    </section>
  );
};

export default Hero;
