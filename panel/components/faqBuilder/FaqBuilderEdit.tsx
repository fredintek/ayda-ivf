"use client";
import { Card, ConfigProvider, Form, Input, Space } from "antd";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Richtext from "../richtext/Richtext";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { Lato } from "next/font/google";
import toast from "react-hot-toast";
import { useUpdateSectionMutation } from "@/redux/api/sectionApiSlice";
import { getErrorMessage } from "@/utils/helpers";
import { useGetBasePagesQuery } from "@/redux/api/pagesApiSlice";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

type Props = {
  defaultData: any;
};

const FaqBuilderEdit = ({ defaultData }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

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

  const langValue = languages.find((item) => item.value === locale)
    ?.value as string;

  const { refetch: basePageRefetchFn } = useGetBasePagesQuery(undefined);
  const [
    updateSectionFn,
    {
      isLoading: updateSectionIsLoading,
      isSuccess: updateSectionIsSuccess,
      isError: updateSectionIsError,
      error: updateSectionError,
    },
  ] = useUpdateSectionMutation();

  const handleSubmit = async (values: any) => {
    try {
      const formattedSection: any = {
        title: values.title,
        description: values.description,
      };
      await updateSectionFn({
        sectionId: defaultData?.id as number,
        body: formattedSection,
      }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue({
        title: {
          [locale]: defaultData?.title[locale],
        },
        description: {
          [locale]: defaultData?.description[locale],
        },
      });
    }
  }, [form, defaultData]);

  useEffect(() => {
    if (updateSectionIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      basePageRefetchFn();
    }

    if (updateSectionIsError) {
      const error = updateSectionError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updateSectionIsError, updateSectionIsSuccess, updateSectionError]);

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
        <Card title={t("FAQ")} style={{ marginBottom: 24 }} className="w-full">
          <Space direction="vertical" style={{ width: "100%" }}>
            {/* question */}
            <Form.Item
              name={["title", langValue]}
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

            {/* answer */}
            <Form.Item
              name={["description", langValue]}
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
                id="answer-1"
                placeholder={t("PLACEHOLDER_PREFIX", {
                  name: t("ANSWER"),
                })}
              />
            </Form.Item>
          </Space>
        </Card>

        <motion.button
          type="button"
          onClick={() => form.submit()}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
        >
          {updateSectionIsLoading && (
            <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
          )}
          <p className="font-medium">{t("SAVE_CHANGES")}</p>
        </motion.button>
      </Form>
    </ConfigProvider>
  );
};

export default FaqBuilderEdit;
