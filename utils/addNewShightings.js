import { getData } from "./getData.js";
import path from "node:path"
import fs from "node:fs/promises"

export async function addNewShighting(newShighting){
   try{
      const shighting = await getData();
      shighting.push(newShighting)
      const pathJSON = path.join('data','data.json')
      await fs.writeFile(
        pathJSON,
        JSON.stringify(shighting, null, 2),
        'utf-8'
      )
   }catch(err){
      throw new Error(err);
   }
}