
import { urlModel } from "../models/url-schema.js";
import { addURL, getSmallToBig } from "../services/url-services.js";
import { nanoid } from "nanoid";
export const getBigURL=async(req,res)=>{
const {code}=req.params;
console.log('code is', code);
try{
const doc= await getSmallToBig(code);
if(doc && doc._id){
    res.redirect(doc.bigurl);

}else{
    res.json({message:"invalid url"})

}

}catch(err){
    console.log('error is', err)
    res.json({message:"invalid url"})

}
}

export const urlShort = async (req, res) => {
  const { bigurl, email } = req.body; // 👈 FIX

  console.log("Big URL", bigurl);
  console.log("Email", email);

  try {
    const num = nanoid(6);

    const doc = await addURL({
      email,           // ✅ now defined
      shortid: num,
      bigurl: bigurl,
    });

    if (doc && doc._id) {
      res.json({
        shorturl: process.env.BASE_URL + "small/" + num,
      });
    } else {
      res.json({ error: "something went wrong" });
    }
  } catch (err) {
    console.log("error in short url", err);
    res.json({ error: "something went wrong" });
  }
};
export const getAllLinks = async (req, res) => {
  try {
    const email = req.query.email;

    const links = await urlModel.find({ email });

    res.json({ links }); // 👈 key change
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error fetching links" });
  }
};