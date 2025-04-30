"use client";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Card, Form, Input, Space, Table, Tabs, Upload } from "antd";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Richtext from "../richtext/Richtext";

const SectionCard = ({ name, restField, onRemove }: any) => {
  const t = useTranslations();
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

  const langValue = languages.find((item) => item.value === locale)?.value;
  const langLabel = languages.find((item) => item.value === locale)?.label;

  const [tableData, setTableData] = useState<
    { key: string; [key: string]: string }[]
  >([]);
  const [columns, setColumns] = useState<any[]>([]);

  const handleAddColumn = () => {
    const newColKey = `col${columns.length + 1}`;
    const newColumns = [
      ...columns,
      {
        title: `Column ${columns.length + 1}`,
        dataIndex: newColKey,
        editable: true,
      },
    ];
    setColumns(newColumns);
    setTableData(
      tableData.map((row) => ({
        ...row,
        [newColKey]: "",
      }))
    );
  };

  const handleAddRow = () => {
    const newRow: any = { key: `${Date.now()}` };
    columns.forEach((col) => {
      newRow[col.dataIndex] = "";
    });
    setTableData([...tableData, newRow]);
  };

  const handleCellChange = (
    rowKey: string,
    dataIndex: string,
    value: string
  ) => {
    const newData = tableData.map((row) => {
      if (row.key === rowKey) {
        return { ...row, [dataIndex]: value };
      }
      return row;
    });
    setTableData(newData);
  };

  const mergedColumns = columns.map((col) => ({
    ...col,
    render: (_: any, record: any) => (
      <Input
        value={record[col.dataIndex]}
        onChange={(e) =>
          handleCellChange(record.key, col.dataIndex, e.target.value)
        }
      />
    ),
  }));

  return (
    <Card
      title={t("SECTION")}
      style={{ marginBottom: 24 }}
      className="w-full max-w-[900px]"
      extra={
        <motion.button
          type="button"
          onClick={onRemove}
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-pink-dark hover:bg-ayda-pink-light transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
        >
          <DeleteOutlined />
          <p className="font-medium">{t("REMOVE")}</p>
        </motion.button>
      }
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        <Form.Item
          {...restField}
          name={[name, "title", langValue]}
          label={t("TITLE")}
          rules={[
            {
              required: true,
              message: `${t("FIELD_IS_REQUIRED", { name: t("TITLE") })}`,
            },
          ]}
        >
          <Input
            className="dynamic-section-title"
            placeholder={t("PLACEHOLDER_PREFIX", { name: t("TITLE") })}
            size="large"
          />
        </Form.Item>

        <Form.Item
          name={[name, "description", langValue]}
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
            id={`description-${name}-${langValue}`}
            placeholder={t("PLACEHOLDER_PREFIX", {
              name: t("DESCRIPTION"),
            })}
          />
        </Form.Item>

        <Form.Item
          name={[name, "disclaimer", langValue]}
          label={`${t("DISCLAIMER")} (${t("OPTIONAL")})`}
          valuePropName="value"
          getValueFromEvent={(value) => value}
        >
          <Richtext
            id={`disclaimer-${name}-${langValue}`}
            placeholder={t("PLACEHOLDER_PREFIX", {
              name: t("DISCLAIMER"),
            })}
          />
        </Form.Item>
      </Space>

      {/* Image Upload */}
      <Form.Item
        {...restField}
        name={[name, "image"]}
        label={`${t("IMAGE")} (${t("OPTIONAL")})`}
        valuePropName="fileList"
        getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
      >
        <Upload name="image" listType="picture" beforeUpload={() => false}>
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

      {/* Table Editor */}
      {/* <Form.Item
        {...restField}
        name={[name, "tableData"]}
        label="Table Data (optional)"
        initialValue={tableData}
      >
        <>
          <Space style={{ marginBottom: 16 }}>
            <Button onClick={handleAddColumn}>Add Column</Button>
            <Button onClick={handleAddRow}>Add Row</Button>
          </Space>
          <Table
            bordered
            dataSource={tableData}
            columns={mergedColumns}
            pagination={false}
            size="small"
          />
        </>
      </Form.Item> */}
    </Card>
  );
};

export default SectionCard;
