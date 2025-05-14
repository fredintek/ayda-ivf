"use client";
import { Form, Input, InputNumber, Modal, Select, Switch } from "antd";
import React, { useEffect } from "react";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { PageTypeEnum } from "@/constants/enums";
import {
  useAddPageMutation,
  useGetBasePagesQuery,
} from "@/redux/api/pagesApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  isFormOpen: boolean;
  setIsFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
  subPages: any[];
};

const AddPageForm = ({ isFormOpen, setIsFormOpen, subPages = [] }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

  const [
    addPageFn,
    {
      isLoading: addPageIsLoading,
      isSuccess: addPageIsSuccess,
      isError: addPageIsError,
      error: addPageError,
    },
  ] = useAddPageMutation();
  const { refetch: basePageRefetchFn } = useGetBasePagesQuery(undefined);

  const handleAddPage = async (values: any) => {
    try {
      await addPageFn(values).unwrap();
    } catch (error) {
      console.error(error);
    }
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

  useEffect(() => {
    if (addPageIsSuccess) {
      toast.success(t("CREATED_SUCCESSFULLY"));
      basePageRefetchFn();
      setIsFormOpen(false);
      form.resetFields();
    }

    if (addPageIsError) {
      const error = addPageError as any;
      toast.error(getErrorMessage(error));
    }
  }, [addPageIsError, addPageIsSuccess, addPageError]);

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
            name="type"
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
            className="!m-0"
            shouldUpdate={(prev, curr) => prev.type !== curr.type}
          >
            {({ getFieldValue, setFieldsValue }) => {
              const pageType = getFieldValue("type");
              const isPageType = pageType === PageTypeEnum.TREATMENT;

              if (isPageType) {
                const matchingSubPage = subPages?.find(
                  (item) => item?.type === pageType
                );
                // Set parentPageId if not already set
                const currentParentId = getFieldValue("parentPageId");
                if (
                  matchingSubPage?.id &&
                  currentParentId !== matchingSubPage.id
                ) {
                  setFieldsValue({ parentPageId: matchingSubPage.id });
                }
              }
              return (
                <Form.Item
                  help={t("PARENT_PAGE_HELP_TEXT")}
                  label={t("PARENT_PAGE")}
                  name="parentPageId"
                >
                  <Select
                    size="large"
                    placeholder={t("PLACEHOLDER_PREFIX", {
                      name: t("PARENT_PAGE"),
                    })}
                    disabled={pageType === PageTypeEnum.TREATMENT}
                    allowClear
                    options={
                      subPages?.length > 0
                        ? subPages?.map((subPage: any) => ({
                            label: subPage?.title[locale],
                            value: subPage?.id,
                          }))
                        : []
                    }
                  />
                </Form.Item>
              );
            }}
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
            name={["title", locale]}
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
              const pageType = form.getFieldsValue().type;
              if (pageType !== "treatment") return null;
              return (
                <div>
                  {/* price */}
                  <Form.Item
                    name={["treatment", "price"]}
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
                    name={["treatment", "priceType", locale]}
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
                    name={["treatment", "isPublish"]}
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
          {addPageIsLoading && (
            <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
          )}

          <p className="font-medium">{t("ADD_PAGE")}</p>
        </motion.button>
      </div>
    </Modal>
  );
};

export default AddPageForm;
