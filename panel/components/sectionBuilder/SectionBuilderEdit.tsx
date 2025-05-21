"use client";
import {
  Card,
  ConfigProvider,
  Form,
  Input,
  Space,
  Table,
  Upload,
  UploadFile,
} from "antd";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Richtext from "../richtext/Richtext";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { Lato } from "next/font/google";
import toast from "react-hot-toast";
import { useGetBasePagesQuery } from "@/redux/api/pagesApiSlice";
import {
  useDeleteFileFromSectionMutation,
  useUpdateSectionMutation,
} from "@/redux/api/sectionApiSlice";
import { getErrorMessage } from "@/utils/helpers";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

type Props = {
  defaultData: any;
};

const SectionBuilderEdit = ({ defaultData }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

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

  const [
    deleteFileFromSectionFn,
    {
      isSuccess: deleteFileFromSectionIsSuccess,
      isError: deleteFileFromSectionIsError,
      error: deleteFileFromSectionError,
    },
  ] = useDeleteFileFromSectionMutation();

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();

      if (values.title) formData.append("title", JSON.stringify(values.title));
      if (values.description)
        formData.append("description", JSON.stringify(values.description));

      // Table (optional)
      if (
        values.table?.headers?.length &&
        values.table?.rows?.length &&
        Array.isArray(values.table.rows)
      ) {
        formData.append(
          "table",
          JSON.stringify({
            headers: values.table.headers,
            rows: values.table.rows,
          })
        );
      }

      // Disclaimer (optional)
      if (
        values.disclaimer &&
        Object.keys(values.disclaimer).length > 0 &&
        Object.values(values.disclaimer).some(Boolean)
      ) {
        formData.append("disclaimer", JSON.stringify(values.disclaimer));
      }

      // Images (optional)
      const editedImages =
        values.image &&
        values.image.length > 0 &&
        values.image.filter((obj: any) => obj.originFileObj);

      if (editedImages && editedImages.length > 0) {
        editedImages.forEach((fileObj: any, index: number) => {
          formData.append("images", fileObj.originFileObj);
        });
      }

      // Log for debugging
      // for (const [key, value] of formData.entries()) {
      //   console.log(`${key}:`, value);
      // }
      await updateSectionFn({
        sectionId: defaultData?.id as number,
        body: formData,
      }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (defaultData?.title && defaultData?.description) {
      form.setFieldsValue({
        title: {
          [locale]: defaultData?.title[locale],
        },
        description: {
          [locale]: defaultData?.description[locale],
        },
      });
    }

    if (defaultData?.disclaimer) {
      form.setFieldsValue({
        disclaimer: {
          [locale]: defaultData?.disclaimer[locale],
        },
      });
    }

    if (defaultData?.image && defaultData?.image?.length > 0) {
      form.setFieldsValue({
        image: defaultData?.image?.map((img: string) => {
          return {
            uid: `${img}`,
            name: `${img}-${defaultData?.id}`,
            status: "done",
            url: `${process.env.NEXT_PUBLIC_API_UPLOADS}${img}`,
          };
        }),
      });
    }

    if (defaultData?.table && Object.keys(defaultData?.table).length > 0) {
      form.setFieldsValue({
        table: defaultData?.table,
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

  useEffect(() => {
    if (deleteFileFromSectionIsSuccess) {
      toast.success(t("DELETED_SUCCESSFULLY"));
      basePageRefetchFn();
    }

    if (deleteFileFromSectionIsError) {
      const error = deleteFileFromSectionError as any;
      toast.error(getErrorMessage(error));
    }
  }, [
    deleteFileFromSectionIsError,
    deleteFileFromSectionIsSuccess,
    deleteFileFromSectionError,
  ]);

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
        <Card
          title={t("EDIT_SECTION")}
          style={{ marginBottom: 24 }}
          className="w-full"
        >
          <Space direction="vertical" style={{ width: "100%" }}>
            {/* title */}
            <Form.Item
              name={["title", locale]}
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

            {/* description */}
            <Form.Item
              name={["description", locale]}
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
                id="description-1"
                placeholder={t("PLACEHOLDER_PREFIX", {
                  name: t("DESCRIPTION"),
                })}
              />
            </Form.Item>

            {/* disclaimer */}
            <Form.Item
              name={["disclaimer", locale]}
              label={`${t("DISCLAIMER")}`}
              valuePropName="value"
              getValueFromEvent={(value) => value}
            >
              <Richtext
                id="disclaimer-1"
                placeholder={t("PLACEHOLDER_PREFIX", {
                  name: t("DISCLAIMER"),
                })}
              />
            </Form.Item>
          </Space>

          {/* Image Upload */}
          <Form.Item
            name={"image"}
            label={`${t("IMAGE")}`}
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e.fileList)}
          >
            <Upload
              name="image"
              listType="picture"
              beforeUpload={() => false}
              multiple
              onRemove={(file: UploadFile<any>) => {
                deleteFileFromSectionFn({
                  sectionId: defaultData?.id,
                  files: file.uid,
                });
              }}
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

          {/* dynamic table */}
          <div className="flex flex-col">
            <p className="mb-4">{`${t("EDIT_TABLE_DATA")}`}</p>
            {/* header */}
            <Form.List name={["table", "headers"]}>
              {(fields, { add, remove }) => (
                <div>
                  <p className={`font-semibold mb-2`}>{t("TABLE_HEADERS")}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-6">
                    {fields.map(({ key, name: fieldName, ...restField }) => {
                      return (
                        <div key={key} className="flex items-center gap-x-1">
                          <Form.Item
                            {...restField}
                            name={[fieldName, locale]}
                            rules={[
                              {
                                required: true,
                                message: t("FIELD_IS_REQUIRED", {
                                  name: t("HEADER"),
                                }),
                              },
                            ]}
                            className="!m-0"
                          >
                            <Input
                              size="large"
                              placeholder={t("HEADER_TITLE")}
                            />
                          </Form.Item>
                          <DeleteOutlined onClick={() => remove(fieldName)} />
                        </div>
                      );
                    })}
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => add()}
                    whileTap={{ scale: 0.9 }}
                    className={`${
                      fields?.length > 0 ? "mt-6" : ""
                    }  bg-transparent border hover:border-ayda-pink-dark text-ayda-gray-dark hover:text-ayda-pink-dark transition-colors duration-300 ease-in h-[39.6px] py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 w-fit`}
                  >
                    {t("ADD_HEADER")}
                  </motion.button>
                </div>
              )}
            </Form.List>

            {/* rows */}
            <Form.List name={["table", "rows"]}>
              {(fields, { add, remove }) => (
                <div className="flex flex-col">
                  <p className="font-semibold mt-6 mb-2">{t("TABLE_ROWS")}</p>
                  <div className="">
                    {fields.map(({ key, name: rowIndex }) => (
                      <Form.Item className="!m-0" key={key} shouldUpdate>
                        {() => {
                          const head = form.getFieldsValue()["table"] || {};
                          const headers = head?.headers || [];
                          return (
                            <div className="flex items-center gap-2">
                              <div className="flex flex-wrap gap-x-2 items-center">
                                {headers.map(
                                  (header: any, colIndex: number) => {
                                    const headerLabel =
                                      header?.[locale] ?? t("NO_HEADER_TEXT");
                                    return (
                                      <Form.Item
                                        key={colIndex}
                                        name={[rowIndex, headerLabel, locale]}
                                        label={headerLabel}
                                        rules={[
                                          {
                                            required: true,
                                            message: t("FIELD_IS_REQUIRED", {
                                              name: headerLabel,
                                            }),
                                          },
                                        ]}
                                      >
                                        <Input
                                          placeholder={t("ENTER_VALUE", {
                                            name: headerLabel,
                                          })}
                                          size="large"
                                        />
                                      </Form.Item>
                                    );
                                  }
                                )}
                              </div>
                              <DeleteOutlined
                                onClick={() => remove(rowIndex)}
                              />
                            </div>
                          );
                        }}
                      </Form.Item>
                    ))}
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => add()}
                    whileTap={{ scale: 0.9 }}
                    className="bg-transparent border hover:border-ayda-pink-dark text-ayda-gray-dark hover:text-ayda-pink-dark transition-colors duration-300 ease-in h-[39.6px] py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 w-fit"
                  >
                    {t("ADD_ROW")}
                  </motion.button>
                </div>
              )}
            </Form.List>

            <div className="mt-6">
              {/* Table Preview */}
              <Form.Item className="!m-0" shouldUpdate>
                {() => {
                  const head = form.getFieldsValue()["table"] || {};
                  const row = form.getFieldsValue()["table"] || {};

                  const headers = head?.headers || [];
                  const rows = row?.rows || [];

                  const columns = headers.map((header: any) => {
                    const titleKey = header?.[locale] ?? "";

                    return {
                      title: titleKey,
                      dataIndex: titleKey,
                      key: titleKey,
                      render: (text: any) => {
                        if (
                          text &&
                          typeof text === "object" &&
                          locale in text
                        ) {
                          return text[locale];
                        }
                        return typeof text === "string" ? text : "";
                      },
                    };
                  });

                  return rows.length && headers.length ? (
                    <>
                      <p className={`font-semibold mb-2`}>
                        {t("TABLE_DATA_VIEW")}
                      </p>
                      <Table
                        className=""
                        size="small"
                        bordered
                        columns={columns || []}
                        dataSource={rows.map((row: any, index: number) => ({
                          key: index,
                          ...row,
                        }))}
                        pagination={false}
                      />
                    </>
                  ) : null;
                }}
              </Form.Item>
            </div>
          </div>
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

export default SectionBuilderEdit;
