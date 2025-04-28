"use client";
import React from "react";
import { Form, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import SectionCard from "./SectionCard";

const SectionBuilder = () => {
  const [form] = Form.useForm();
  const languages = ["en", "tr"]; // English and Turkish

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={(values) => {
        console.log("Final Values:", values);
      }}
    >
      <Form.List name="sections">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <SectionCard
                key={key}
                name={name}
                restField={restField}
                onRemove={() => remove(name)}
                languages={languages}
              />
            ))}

            <Button
              type="dashed"
              onClick={() => add()}
              block
              icon={<PlusOutlined />}
              style={{ marginTop: 16 }}
            >
              Add Section
            </Button>
          </>
        )}
      </Form.List>

      <Button type="primary" htmlType="submit" style={{ marginTop: 32 }}>
        Save Sections
      </Button>
    </Form>
  );
};

export default SectionBuilder;
