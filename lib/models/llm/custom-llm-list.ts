import { LLM } from "@/types"

const AGRO: LLM = {
  modelId: "agro",
  modelName: "Agro",
  provider: "custom",
  hostedId: "agro",
  platformLink: "",
  imageInput: false
}

export const CUSTOM_LLM_LIST: LLM[] = [AGRO]
