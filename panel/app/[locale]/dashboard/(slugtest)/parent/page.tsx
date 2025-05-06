"use client";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Table,
} from "antd";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import Link from "next/link";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

type Props = {};

const sectionData = [
  {
    key: "1",
    title: "Introduction",
    description:
      "A brief overview of the clinic's history and services provided.",
  },
  {
    key: "2",
    title: "Meet the Founder",
    description:
      "An insight into Tanyel Felek's background, experience, and achievements in embryology.",
  },
  {
    key: "3",
    title: "Success Stories",
    description:
      "Testimonials and stories from couples who achieved their dream with Ayda IVF.",
  },
  {
    key: "4",
    title: "Our Mission",
    description:
      "To provide compassionate and effective fertility care with world-class standards.",
  },
];

const truncateText = (text: string, maxLength: number = 100) => {
  if (!text) return "";
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

const page = (props: Props) => {
  const t = useTranslations();
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  const sectionColumn = [
    {
      title: t("TITLE"),
      dataIndex: "title",
      key: "title",
      render: (text: any, record: any) => {
        return <>{text || "-"}</>;
      },
    },
    {
      title: t("DESCRIPTION"),
      dataIndex: "description",
      key: "description",
      render: (text: any, record: any) => {
        return <>{truncateText(text) || "-"}</>;
      },
    },
    {
      title: t("ACTION"),
      key: "action",
      render: (text: any, record: any) => {
        return (
          <div className="flex items-center gap-4">
            <Link
              href="parent/edit-data"
              className="cursor-pointer hover:text-ayda-pink-dark"
            >
              <EditOutlined />
            </Link>
            <Popconfirm
              title={t("ARE_YOU_SURE")}
              onConfirm={() => console.log("hello")}
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="cursor-pointer hover:text-ayda-pink-dark"
              >
                <DeleteOutlined />
              </motion.div>
            </Popconfirm>
          </div>
        );
      },
    },
  ];

  const handleSubmit = (values: any) => {
    console.log("values", values);
  };

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#f46197",
          },
          components: {
            Table: {
              headerColor: "#000",
              colorText: "#595959",
            },
          },
        }}
      >
        <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
          <p className="mb-2 capitalize text-lg md:text-xl font-bold text-center">
            PAGE NAME
          </p>
          <div className="flex items-center gap-4 mb-4">
            <motion.button
              type="button"
              onClick={() => setIsFormModalOpen(true)}
              whileTap={{ scale: 0.9 }}
              className="bg-ayda-pink-dark hover:bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-pink-dark border border-ayda-pink-dark py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
            >
              <p className="font-medium">
                {t("EDIT_PAGE", { name: "PAGE NAME" })}
              </p>
            </motion.button>

            {/* IF HAS PARENT PAGE ?? */}
            <motion.button
              type="button"
              onClick={() => setIsFormModalOpen(true)}
              whileTap={{ scale: 0.9 }}
              className="bg-ayda-blue hover:bg-transparent border border-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-blue py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
            >
              <p className="font-medium">{t("EDIT_PARENT_PAGE")}</p>
            </motion.button>

            {/* add default section or faq section or treatment section */}
            <Link
              href="parent/add-data"
              className="bg-gray-400 hover:bg-transparent border border-gray-400 transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-gray-400 py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
            >
              <p className="font-medium">{t("ADD_DATA")}</p>
            </Link>
          </div>

          {/* SECTIONS */}
          <Table columns={sectionColumn} dataSource={sectionData} />
        </section>

        <Modal
          onCancel={() => {
            setIsFormModalOpen(false);
            form.resetFields();
          }}
          onClose={() => {
            setIsFormModalOpen(false);
            form.resetFields();
          }}
          open={isFormModalOpen}
          footer={null}
        >
          <div className="flex flex-col">
            <p className="uppercase font-bold mb-4 text-lg md:text-xl">
              {t("EDIT_PAGE", { name: "PAGE NAME" })}
            </p>
            <Form
              requiredMark={(label, info) => (
                <CustomFormRequiredMark label={label} info={info} />
              )}
              onFinish={handleSubmit}
              layout="vertical"
              form={form}
            >
              {/* IF PAGE HAS Parent Page THEN SHOW COMPONENT */}
              {/* <Form.Item
                rules={[
                  {
                    required: true,
                    message: `${t("FIELD_IS_REQUIRED", {
                      name: t("PARENT_PAGE"),
                    })}`,
                  },
                ]}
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
              </Form.Item> */}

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
                name="pageTitle"
              >
                <Input
                  size="large"
                  placeholder={t("PLACEHOLDER_PREFIX", {
                    name: t("PAGE_TITLE"),
                  })}
                />
              </Form.Item>

              {/* IF PAGE TYPE === TREATMENT DISPLAY TREATMENT EDIT */}
              {/* <div>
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
              </div> */}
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

              <p className="font-medium">{t("SAVE_CHANGES")}</p>
            </motion.button>
          </div>
        </Modal>
      </ConfigProvider>
    </div>
  );
};

export default page;
