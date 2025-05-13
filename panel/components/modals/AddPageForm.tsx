"use client";
import { Form, Input, InputNumber, Modal, Select, Switch } from "antd";
import React from "react";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

type Props = {
  isFormOpen: boolean;
  setIsFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AddPageForm = ({ isFormOpen, setIsFormOpen }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

  const handleAddPage = (values: any) => {
    console.log("cleaned values", values);
  };

  const pageType = [
    {
      label: t("DEFAULT"),
      value: "default",
    },
    {
      label: t("TREATMENT"),
      value: "treatment",
    },
  ];
  return (
    <Modal
      onCancel={() => {
        setIsFormOpen(false);
        form.resetFields();
      }}
      onClose={() => {
        setIsFormOpen(false);
        form.resetFields();
      }}
      open={isFormOpen}
      footer={null}
      centered
    >
      <div className="flex flex-col">
        <p className="uppercase font-bold mb-4 text-lg md:text-xl">
          {t("ADD_PAGE")}
        </p>
        <Form
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          onFinish={handleAddPage}
          layout="vertical"
          form={form}
        >
          {/* Page Type */}
          <Form.Item
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", {
                  name: t("PAGE_TYPE"),
                })}`,
              },
            ]}
            label={t("PAGE_TYPE")}
            name="pageType"
          >
            <Select
              size="large"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("PAGE_TYPE"),
              })}
              options={pageType}
            />
          </Form.Item>

          {/* Parent Page */}
          <Form.Item
            help={t("PARENT_PAGE_HELP_TEXT")}
            label={t("PARENT_PAGE")}
            name="parent"
          >
            <Select
              size="large"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("PARENT_PAGE"),
              })}
              allowClear
              options={[]}
            />
          </Form.Item>

          {/* Page Title */}
          <Form.Item
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", {
                  name: t("PAGE_TITLE"),
                })}`,
              },
            ]}
            label={t("PAGE_TITLE")}
            name="title"
          >
            <Input
              size="large"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("PAGE_TITLE"),
              })}
            />
          </Form.Item>

          {/* FOR TREATMENT */}
          <Form.Item className="!m-0" shouldUpdate>
            {() => {
              const pageType = form.getFieldsValue().pageType;
              if (pageType !== "treatment") return null;
              return (
                <div>
                  {/* price */}
                  <Form.Item
                    name="price"
                    label={`${t("PRICE")} (${t("EURO")})`}
                    rules={[
                      {
                        required: true,
                        message: `${t("FIELD_IS_REQUIRED", {
                          name: t("PRICE"),
                        })}`,
                      },
                    ]}
                  >
                    <InputNumber
                      placeholder={t("PLACEHOLDER_PREFIX", {
                        name: t("PRICE"),
                      })}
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
                        message: `${t("FIELD_IS_REQUIRED", {
                          name: t("PRICE_TYPE"),
                        })}`,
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
                    <Switch
                      checkedChildren={t("YES")}
                      unCheckedChildren={t("NO")}
                    />
                  </Form.Item>
                </div>
              );
            }}
          </Form.Item>
        </Form>
        <motion.button
          type="button"
          onClick={() => form.submit()}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
        >
          {true && (
            <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
          )}

          <p className="font-medium">{t("ADD_PAGE")}</p>
        </motion.button>
      </div>
    </Modal>
  );
};

export default AddPageForm;
