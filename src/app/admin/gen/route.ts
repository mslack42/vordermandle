import type { NextRequest } from 'next/server'
import { GetSheetDoc } from "@/sheetsDB/GetSheetDoc";
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { generate } from '@/scripts/generateDailyGameSetsFunc';

type AuthBody = {
    token: string
}

export async function POST(request: NextRequest) {
    const body = await request.json() as AuthBody;
    const token = body.token;

    const doc = await GetSheetDoc();
    const authPasses = await CheckToken(token, doc);

    if (!authPasses) {
        return Response.json({success:false});
    }

    await generate(doc)

    return Response.json({success:true});
}

async function CheckToken(token: string, doc: GoogleSpreadsheet) {
    const configSheet = doc.sheetsByTitle["Config"];
    const config = await configSheet.getRows();
    const configRow = config.filter((c) => c.get("Key") == "PuzzleGenKey")[0];
    const targetToken:string = configRow.get("Value");

    return targetToken == token;
} 