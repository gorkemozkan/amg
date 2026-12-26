import type { Control } from "react-hook-form";
import type { ServiceRecord } from "@/data/schema";
import type { ServiceFormValues } from "./service-form-schema";

export type ServiceControl = Control<
  ServiceFormValues,
  unknown,
  Omit<ServiceRecord, "id">
>;
