import { urlModel } from "../models/url-schema.js";

export const getSmallToBig=async(code)=>{
    const doc=await urlModel.findOne({shortid:  code}).exec();
     return doc;
    
}

export const addURL= async (urlObject)=>{
    try{
    const doc=await  urlModel.create(urlObject);
    return doc;
    }
    catch(err){
        throw err;
    }
   
}