"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Form, Input, InputNumber, Modal, Switch } from "antd";
import { useLocale, useTranslations } from "next-intl";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { Page } from "@/constants/enums";
import {
  useGetBasePagesQuery,
  useUpdatePageMutation,
} from "@/redux/api/pagesApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  isFormOpen: boolean;
  setIsFormOpenActions: {
    setIsFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
    record: Page | null;
    setRecord: React.Dispatch<React.SetStateAction<Page | null>>;
  };
};

const EditPageForm = ({ isFormOpen, setIsFormOpenActions }: Props) => {
  const t = useTranslations();
  const locale = useLocale();
  const [form] = Form.useForm();

  const [
    updatePageFn,
    {
      isLoading: updatePageIsLoading,
      isSuccess: updatePageIsSuccess,
      isError: updatePageIsError,
      error: updatePageError,
    },
  ] = useUpdatePageMutation();
  const { refetch: basePageRefetchFn } = useGetBasePagesQuery(undefined);

  const handleEditPage = async (values: any) => {
    try {
      await updatePageFn({
        pageId: Number(setIsFormOpenActions.record?.key),
        body: values,
      }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (setIsFormOpenActions.record) {
      form.setFieldsValue({
        title: { [locale]: setIsFormOpenActions.record.title },
      });
    }
  }, [form, setIsFormOpenActions.record]);

  useEffect(() => {
    if (updatePageIsSuccess) {
      toast.success(t("CREATED_SUCCESSFULLY"));
      basePageRefetchFn();
      setIsFormOpenActions.setIsFormOpen(false);
      form.resetFields();
    }

    if (updatePageIsError) {
      const error = updatePageError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updatePageIsError, updatePageIsSuccess, updatePageError]);
  return (
    <Modal
      onCancel={() => {
        setIsFormOpenActions.setIsFormOpen(false);
        setIsFormOpenActions.setRecord(null);
        form.resetFields();
      }}
      onClose={() => {
        setIsFormOpenActions.setIsFormOpen(false);
        setIsFormOpenActions.setRecord(null);
        form.resetFields();
      }}
      open={isFormOpen}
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
          onFinish={handleEditPage}
          layout="vertical"
          form={form}
        >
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
            name={["title", locale]}
          >
            <Input
              size="large"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("PAGE_TITLE"),
              })}
            />
          </Form.Item>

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
              <Switch checkedChildren={t("YES")} unCheckedChildren={t("NO")} />
            </Form.Item>
          </div> */}
        </Form>
        <motion.button
          type="button"
          onClick={() => form.submit()}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
        >
          {updatePageIsLoading && (
            <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
          )}

          <p className="font-medium">{t("SAVE_CHANGES")}</p>
        </motion.button>
      </div>
    </Modal>
  );
};

export default EditPageForm;
