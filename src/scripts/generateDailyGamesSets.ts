import { GetSheetDoc } from "@/sheetsDB/GetSheetDoc";
import { generate } from "./generateDailyGameSetsFunc";

const doc = await GetSheetDoc();
await generate(doc)