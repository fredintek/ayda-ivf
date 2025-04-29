"use client";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Card, Form, Input, Space, Table, Tabs, Upload } from "antd";
import React, { useState } from "react";
import QuillEditor from "./QuillEditor";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const SectionCard = ({ name, restField, onRemove, languages }: any) => {
  const t = useTranslations();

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
      {/* Language Tabs */}
      <Tabs
        id={name}
        destroyInactiveTabPane={true}
        defaultActiveKey="tr"
        items={languages.map((obj: { label: string; value: string }) => ({
          key: obj.value,
          label: obj.label,
          children: (
            <Space direction="vertical" style={{ width: "100%" }}>
              <Form.Item
                {...restField}
                name={[name, "title", obj.value]}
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

              <Form.Item
                name={[name, "description", obj.value]}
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
                <QuillEditor
                  id={`description-${name}-${obj.value}`}
                  key={`description-${name}-${obj.value}`}
                  placeholder={t("PLACEHOLDER_PREFIX", {
                    name: t("DESCRIPTION"),
                  })}
                />
              </Form.Item>

              <Form.Item
                name={[name, "disclaimer", obj.value]}
                label={`${t("DISCLAIMER")} (${t("OPTIONAL")})`}
                valuePropName="value"
                getValueFromEvent={(value) => value}
              >
                <QuillEditor
                  id={`disclaimer-${name}-${obj.value}`}
                  key={`disclaimer-${name}-${obj.value}`}
                  placeholder={t("PLACEHOLDER_PREFIX", {
                    name: t("DISCLAIMER"),
                  })}
                />
              </Form.Item>
            </Space>
          ),
        }))}
      />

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
