"use client";
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Switch,
  Table,
  TableColumnsType,
} from "antd";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import {
  CaretDownOutlined,
  CaretRightOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  RightOutlined,
} from "@ant-design/icons";

type Props = {};

interface Page {
  key: string;
  title: string;
  subPages?: Page[] | null;
}

const data: Page[] = [
  {
    key: "1",
    title: "Home",
    subPages: [
      {
        key: "1-1",
        title: "About Us",
      },
      {
        key: "1-2",
        title: "Team",
      },
    ],
  },
  {
    key: "2",
    title: "Blog",
    subPages: [
      {
        key: "2-1",
        title: "Tech",
      },
      {
        key: "2-2",
        title: "News",
      },
    ],
  },

  {
    key: "3",
    title: "Trip",
    subPages: null,
  },
];

const baseColumns: TableColumnsType<Page> = [
  {
    title: "Page Name",
    dataIndex: "title",
    key: "title",
    width: "75%",
  },
  {
    title: "Actions",
    key: "actions",
    width: "25%",
    render: (_, record) => (
      <Space>
        <Button icon={<EyeOutlined />} size="small" />
        <Button icon={<EditOutlined />} size="small" />
        <Button icon={<DeleteOutlined />} size="small" danger />
      </Space>
    ),
  },
];

const subpageColumns: TableColumnsType<Page> = [...baseColumns];

const page = (props: Props) => {
  const t = useTranslations();

  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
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
          <div className="flex items-center justify-end gap-4 mb-4 mt-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsFormModalOpen(true)}
              className="bg-ayda-pink-dark hover:bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-pink-dark border border-ayda-pink-dark py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
            >
              <p className="font-medium">{t("ADD_PAGE")}</p>
            </motion.button>
          </div>

          {/* PAGES */}
          <Table
            columns={baseColumns}
            dataSource={data}
            rowKey="key"
            pagination={false}
            expandable={{
              expandIcon: ({ expanded, onExpand, record }) =>
                record.subPages ? (
                  expanded ? (
                    <DownOutlined onClick={(e) => onExpand(record, e)} />
                  ) : (
                    <RightOutlined onClick={(e) => onExpand(record, e)} />
                  )
                ) : null,
              expandedRowRender: (record) =>
                record.subPages ? (
                  <Table
                    columns={subpageColumns}
                    dataSource={record.subPages}
                    rowKey="key"
                    pagination={false}
                  />
                ) : null,
            }}
          />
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
      </ConfigProvider>
    </div>
  );
};

export default page;
