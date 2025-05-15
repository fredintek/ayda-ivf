"use client";
import { Link } from "@/i18n/navigation";
import {
  useGetAllPagesQuery,
  useGetAllSubPagesQuery,
} from "@/redux/api/pagesApiSlice";
import { useGetAllUsersMutation } from "@/redux/api/userApiSlice";
import { useTranslations } from "next-intl";
import React, { useEffect } from "react";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const [getAllUsersFn, { data: getAllUsersData }] = useGetAllUsersMutation();

  const { data: getAllPagesData } = useGetAllPagesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const { data: getAllSubPagesData } = useGetAllSubPagesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    getAllUsersFn({ paginate: false });
  }, []);

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <div className="grid breaking-500:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Users Card */}
          <div className="bg-ayda-white rounded-md h-[250px] lg:h-[300px] shadow-card-1 p-4 flex flex-col">
            <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2">
              <h3 className="text-ayda-black text-lg font-semibold uppercase">
                {t("USERS")}
              </h3>
              <Link
                href="users"
                className="text-sm text-ayda-pink-dark hover:underline capitalize"
              >
                {t("MANAGE_USERS")}
              </Link>
            </div>
            <div className="flex flex-col h-full justify-center items-center gap-2">
              <p className="text-3xl font-bold text-ayda-pink-dark">
                {getAllUsersData?.data?.length}
              </p>
              <p className="text-sm text-gray-500 capitalize">
                {t("ACTIVE_USERS")}
              </p>
            </div>
          </div>

          {/* Pages Card */}
          <div className="bg-ayda-white rounded-md h-[250px] lg:h-[300px] shadow-card-1 p-4 flex flex-col">
            <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2">
              <h3 className="text-ayda-black text-lg font-semibold uppercase">
                {t("PAGES")}
              </h3>
            </div>
            <div className="flex flex-col h-full justify-center items-center gap-2">
              <p className="text-3xl font-bold text-ayda-pink-dark">
                {getAllPagesData?.data?.length}
              </p>
              <p className="text-sm text-gray-500 capitalize">
                {t("PUBLISHED_PAGES")}
              </p>
            </div>
          </div>

          {/* Subpages Card */}
          <div className="bg-ayda-white rounded-md h-[250px] lg:h-[300px] shadow-card-1 p-4 flex flex-col">
            <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2">
              <h3 className="text-ayda-black text-lg font-semibold uppercase">
                {t("SUBPAGES")}
              </h3>
            </div>
            <div className="flex flex-col h-full justify-center items-center gap-2">
              <p className="text-3xl font-bold text-ayda-pink-dark">
                {getAllSubPagesData?.data?.length}
              </p>
              <p className="text-sm text-gray-500 capitalize">
                {t("LINKED_TO_MAIN_PAGES")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
