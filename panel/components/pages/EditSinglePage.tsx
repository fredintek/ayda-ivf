import { Form, Input, InputNumber, Switch } from "antd";
import React, { useEffect } from "react";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { PageTypeEnum } from "@/constants/enums";
import {
  useGetBasePagesQuery,
  useUpdatePageMutation,
} from "@/redux/api/pagesApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  data: any;
};

const EditSinglePage = ({ data }: Props) => {
  const t = useTranslations();
  const locale = useLocale();
  const [form] = Form.useForm();

  const { refetch: basePageRefetchFn } = useGetBasePagesQuery(undefined);
  const [
    updatePageFn,
    {
      isLoading: updatePageIsLoading,
      isSuccess: updatePageIsSuccess,
      isError: updatePageIsError,
      error: updatePageError,
    },
  ] = useUpdatePageMutation();

  const handleSubmit = async (values: any) => {
    try {
      await updatePageFn({
        pageId: data?.id,
        body: { ...values, type: data.type },
      }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (data?.title) {
      form.setFieldsValue({
        title: {
          [locale]: data.title[locale],
        },
      });
    }

    if (data?.type === PageTypeEnum.TREATMENT) {
      form.setFieldsValue({
        treatment: {
          price: data.treatment.price,
          isPublish: data.treatment.isPublish,
          priceType: {
            [locale]: data.treatment.priceType[locale],
          },
        },
      });
    }
  }, [form, data]);

  useEffect(() => {
    if (updatePageIsSuccess) {
      toast.success(t("CREATED_SUCCESSFULLY"));
      basePageRefetchFn();
    }

    if (updatePageIsError) {
      const error = updatePageError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updatePageIsError, updatePageIsSuccess, updatePageError]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl text-center">
        {data?.title[locale]}
      </p>

      <Form
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark={(label, info) => (
          <CustomFormRequiredMark label={label} info={info} />
        )}
        className="max-w-[900px] flex flex-col"
      >
        <Form.Item
          name={["title", locale]}
          label={t("TITLE")}
          rules={[
            {
              required: true,
              message: t("FIELD_IS_REQUIRED", {
                name: t("TITLE"),
              }),
            },
          ]}
        >
          <Input size="large" placeholder={t("TITLE")} />
        </Form.Item>

        {/* IF PAGE TYPE === TREATMENT DISPLAY TREATMENT EDIT */}
        {data?.type === PageTypeEnum.TREATMENT && (
          <div>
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

            <Form.Item
              name={["treatment", "isPublish"]}
              label={t("PUBLISH_PAGE")}
              valuePropName="checked"
              getValueFromEvent={(value) => value}
            >
              <Switch checkedChildren={t("YES")} unCheckedChildren={t("NO")} />
            </Form.Item>
          </div>
        )}

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => form.submit()}
          className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 w-fit"
        >
          {updatePageIsLoading && (
            <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
          )}
          <p className="font-medium">{t("SAVE_CHANGES")}</p>
        </motion.button>
      </Form>
    </section>
  );
};

export default EditSinglePage;
