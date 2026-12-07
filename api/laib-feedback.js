import {handleFeedback} from '../server/feedback/service.js'
export default function handler(req,res){return handleFeedback(req,res,process.env)}
