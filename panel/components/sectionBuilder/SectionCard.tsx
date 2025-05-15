"use client";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Card, Form, Input, Space, Upload } from "antd";
import React from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Richtext from "../richtext/Richtext";
import DynamicTableEditor from "./DynamicTableEditor";

const SectionCard = ({ name, restField, onRemove, form }: any) => {
  const t = useTranslations();
  const locale = useLocale();

  const languages = [
    {
      label: `${t("TURKISH")}`,
      value: "tr",
    },
    {
      label: `${t("ENGLISH")}`,
      value: "en",
    },
  ];

  const langValue = languages.find((item) => item.value === locale)?.value;
  // const langLabel = languages.find((item) => item.value === locale)?.label;

  return (
    <Card
      title={t("SECTION")}
      style={{ marginBottom: 24 }}
      className="w-full max-w-[1024px]"
      extra={
        <motion.button
          type="button"
          onClick={onRemove}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-pink-light transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
        >
          <DeleteOutlined />
          <p className="font-medium">{t("REMOVE")}</p>
        </motion.button>
      }
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        <Form.Item
          {...restField}
          name={[name, "title", langValue]}
          label={t("TITLE")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", { name: t("TITLE") })}`,
            },
          ]}
        >
          <Input
            placeholder={t("PLACEHOLDER_PREFIX", { name: t("TITLE") })}
            size="large"
          />
        </Form.Item>

        <Form.Item
          name={[name, "description", langValue]}
          label={t("DESCRIPTION")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", {
                name: t("DESCRIPTION"),
              })}`,
            },
          ]}
          valuePropName="value"
          getValueFromEvent={(value) => value}
        >
          <Richtext
            id={`description-${name}-${langValue}`}
            placeholder={t("PLACEHOLDER_PREFIX", {
              name: t("DESCRIPTION"),
            })}
          />
        </Form.Item>

        <Form.Item
          name={[name, "disclaimer", langValue]}
          label={`${t("DISCLAIMER")} (${t("OPTIONAL")})`}
          valuePropName="value"
          getValueFromEvent={(value) => value}
        >
          <Richtext
            id={`disclaimer-${name}-${langValue}`}
            placeholder={t("PLACEHOLDER_PREFIX", {
              name: t("DISCLAIMER"),
            })}
          />
        </Form.Item>

        {/* Image Upload */}
        <Form.Item
          {...restField}
          name={[name, "image"]}
          label={`${t("IMAGE")} (${t("OPTIONAL")})`}
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e.fileList)}
        >
          <Upload
            name="image"
            listType="picture"
            beforeUpload={() => false}
            multiple
          >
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

        <DynamicTableEditor form={form} name={[name, "table"]} />
      </Space>
    </Card>
  );
};

export default SectionCard;
