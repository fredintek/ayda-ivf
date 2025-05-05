"use client";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ConfigProvider, Form, Input, Modal } from "antd";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    console.log("values", values);
  };

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            type="button"
            onClick={() => setIsFormModalOpen(true)}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-pink-dark border border-ayda-pink-dark py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
          >
            <p className="font-medium">{t("EDIT_PAGE")}</p>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setIsFormModalOpen(true)}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-blue hover:bg-transparent border border-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-blue py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
          >
            <p className="font-medium">{t("EDIT_PARENT_PAGE")}</p>
          </motion.button>
        </div>
        <SectionBuilder />
      </section>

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
        >
          <div className="flex flex-col">
            <p className="uppercase font-bold mb-4 text-lg md:text-xl">
              {t("EDIT_PAGE")}
            </p>
            <Form
              requiredMark={(label, info) => (
                <CustomFormRequiredMark label={label} info={info} />
              )}
              onFinish={handleSubmit}
              layout="vertical"
              form={form}
            >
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
