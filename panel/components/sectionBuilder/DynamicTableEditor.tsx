"use client";
import React from "react";
import { Form, Input, Table } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";

const DynamicTableEditor = ({
  name,
  form,
}: {
  name: (string | number)[];
  form: any;
}) => {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="">
      <p className="mb-4">{`${t("ADD_TABLE_DATA")} (${t("OPTIONAL")})`}</p>
      {/* Table Headers */}
      <Form.List name={[...name, "headers"]}>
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
                      <Input size="large" placeholder={t("HEADER_TITLE")} />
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

      {/* Table Rows */}
      <Form.List name={[...name, "rows"]}>
        {(fields, { add, remove }) => (
          <div className="flex flex-col">
            <p className="font-semibold mt-6 mb-2">{t("TABLE_ROWS")}</p>
            <div className="">
              {fields.map(({ key, name: rowIndex }) => (
                <Form.Item className="!m-0" key={key} shouldUpdate>
                  {() => {
                    const head =
                      form.getFieldsValue()["sections"][name[0]] || {};
                    const headers = head[name[1]]?.headers || [];
                    return (
                      <div className="flex items-center gap-2">
                        <div className="flex flex-wrap gap-x-2 items-center">
                          {headers.map((header: any, colIndex: number) => {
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
                          })}
                        </div>
                        <DeleteOutlined onClick={() => remove(rowIndex)} />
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

      {/* Table Preview */}
      <div className="mt-6">
        <Form.Item className="!m-0" shouldUpdate>
          {() => {
            const head = form.getFieldsValue()["sections"][name[0]] || {};
            const row = form.getFieldsValue()["sections"][name[0]] || {};

            const headers = head[name[1]]?.headers || [];
            const rows = row[name[1]]?.rows || [];

            const columns = headers.map((header: any) => {
              const titleKey = header?.[locale] ?? "";

              return {
                title: titleKey,
                dataIndex: titleKey,
                key: titleKey,
                render: (text: any) => {
                  if (text && typeof text === "object" && locale in text) {
                    return text[locale];
                  }
                  return typeof text === "string" ? text : "";
                },
              };
            });

            return rows.length && headers.length ? (
              <>
                <p className={`font-semibold`}>{t("TABLE_DATA_VIEW")}</p>
                <Table
                  className="mt-4"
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
  );
};

export default DynamicTableEditor;
