"use client";
import { useAppSelector } from "@/redux/store";
import React, { useState } from "react";
import SidebarLink from "./SidebarLink";
import { sidebarData } from "./data";
import { motion } from "framer-motion";
import { PlusOutlined } from "@ant-design/icons";
import { useTranslations } from "next-intl";
import {
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Switch,
} from "antd";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";

type Props = {};

const Sidebar = (props: Props) => {
  const t = useTranslations();
  const sidebarState = useAppSelector((state) => state.sidebar);
  const [activeSidebarLink, setActiveSidebarLink] = useState<string>("");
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
    <div
      className={`h-screen-minus-60 md:h-screen-minus-120 flex flex-col gap-4 fixed md:relative z-30 bg-ayda-white
        transition-all duration-300 ease-in ${
          sidebarState.isOpen
            ? "translate-x-0 md:w-[220px] md:p-4 md:visible"
            : "-translate-x-full md:w-0 md:p-0 md:invisible"
        }
        w-[220px] p-4 md:translate-x-0`}
    >
      <div className="overflow-y-auto flex-1">
        <div className="flex flex-col gap-4">
          {sidebarData?.map((data, idx: number) => (
            <SidebarLink
              key={idx}
              activeSidebarLink={activeSidebarLink}
              setActiveSidebarLink={setActiveSidebarLink}
              data={data}
            />
          ))}
        </div>
      </div>
      <div
        className={`transition-all duration-500 ease-in-out flex items-center ${
          sidebarState.isOpen
            ? "translate-x-0 opacity-100 max-w-[220px]"
            : "-translate-x-full opacity-0 max-w-0"
        }`}
      >
        <motion.button
          type="button"
          onClick={() => setIsFormModalOpen(true)}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-blue text-white py-[7px] px-[11px] rounded-[8px] w-full flex justify-center items-center gap-2"
        >
          <PlusOutlined />
          <p className="font-medium">{t("ADD_PAGE")}</p>
        </motion.button>
      </div>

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

export default Sidebar;
