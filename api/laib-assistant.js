import {handleAssistant} from '../server/assistant/service.js'
export default function handler(req,res){return handleAssistant(req,res,process.env)}
