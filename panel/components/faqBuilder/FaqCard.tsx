"use client";
import { DeleteOutlined } from "@ant-design/icons";
import { Card, Form, Input, Space } from "antd";
import React from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Richtext from "../richtext/Richtext";

const FaqCard = ({ name, restField, onRemove }: any) => {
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
      title={t("FAQ")}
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
          name={[name, "question", langValue]}
          label={t("QUESTION")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", { name: t("QUESTION") })}`,
            },
          ]}
        >
          <Input
            placeholder={t("PLACEHOLDER_PREFIX", { name: t("QUESTION") })}
            size="large"
          />
        </Form.Item>

        <Form.Item
          name={[name, "answer", langValue]}
          label={t("ANSWER")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", {
                name: t("ANSWER"),
              })}`,
            },
          ]}
          valuePropName="value"
          getValueFromEvent={(value) => value}
        >
          <Richtext
            id={`answer-${name}-${langValue}`}
            placeholder={t("PLACEHOLDER_PREFIX", {
              name: t("ANSWER"),
            })}
          />
        </Form.Item>
      </Space>
    </Card>
  );
};

export default FaqCard;
