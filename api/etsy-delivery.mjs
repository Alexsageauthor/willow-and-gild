import {createHash} from 'node:crypto';
import {issueSignedToken,presignUrl} from '@vercel/blob';

const COLLECTIONS = {"3c3debe689bef8d24c149ca8ba18af484a2a4b3865dc7b3e181fcee063d9f143":{"name":"English Rose","files":[{"part":1,"filename":"EnglishRose_01_Complete_Collection_V2_QA.zip","size":111645032},{"part":2,"filename":"EnglishRose_02_Complete_Collection.zip","size":345950512},{"part":3,"filename":"EnglishRose_03_Complete_Collection_V2_QA.zip","size":74417352},{"part":4,"filename":"EnglishRose_04_Complete_Collection.zip","size":56369628},{"part":5,"filename":"EnglishRose_05_Signage.zip","size":329147882}]},"cd4001dbfa3c57c6704c503214eb6037c75a0b0dd4e2b40d9d3a5b9819422415":{"name":"Kyoto","files":[{"part":1,"filename":"Kyoto_01_Complete_Collection.zip","size":113679665},{"part":2,"filename":"Kyoto_02_Complete_Collection.zip","size":363319118},{"part":3,"filename":"Kyoto_03_Complete_Collection.zip","size":79063569},{"part":4,"filename":"Kyoto_04_Complete_Collection.zip","size":46736700},{"part":5,"filename":"Kyoto_05_Signage.zip","size":337775614}]},"9b86499cd98af054c1e504914437410f57f07ecd315cd9243ce2a0d19379ceaf":{"name":"Mid-Century","files":[{"part":1,"filename":"MidCentury_01_Complete_Collection.zip","size":88396818},{"part":2,"filename":"MidCentury_02_Complete_Collection.zip","size":153457463},{"part":3,"filename":"MidCentury_03_Complete_Collection.zip","size":46846090},{"part":4,"filename":"MidCentury_04_Complete_Collection.zip","size":54667725},{"part":5,"filename":"MidCentury_05_Signage.zip","size":134708581}]},"fb826a6b24ae9784f315662a6e36af4a03149b4575f924e6fa320ae6a6590f3f":{"name":"Olive & Gold","files":[{"part":1,"filename":"OliveGold_01_Complete_Collection.zip","size":83282849},{"part":2,"filename":"OliveGold_02_Complete_Collection.zip","size":140809581},{"part":3,"filename":"OliveGold_03_Complete_Collection.zip","size":52039663},{"part":4,"filename":"OliveGold_04_Complete_Collection.zip","size":62798897},{"part":5,"filename":"OliveGold_05_Signage.zip","size":120532614}]},"c946eba71c8443c6b7980f056e17e2625af63caa70564a817a77ac85de623deb":{"name":"Blue Willow","files":[{"part":1,"filename":"BlueWillow_01_Complete_Collection.zip","size":82949080},{"part":2,"filename":"BlueWillow_02_Complete_Collection.zip","size":153504684},{"part":3,"filename":"BlueWillow_03_Complete_Collection.zip","size":52833149},{"part":4,"filename":"BlueWillow_04_Complete_Collection.zip","size":60845275},{"part":5,"filename":"BlueWillow_05_Signage.zip","size":132017275}]}};
const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const reply = (data,status=200)=>Response.json(data,{status,headers});
export function GET(){return reply({error:'Use the download page to access your files.'},405);}
export async function POST(request){
  try{
    if(request.headers.get('sec-fetch-site') === 'cross-site')return reply({error:'Invalid request.'},403);
    if(!request.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Invalid request.'},400);
    const body=await request.text();
    if(body.length>512)return reply({error:'Invalid request.'},400);
    const {code,part}=JSON.parse(body);
    if(typeof code!=='string'||code.length>80)return reply({error:'Check your download code.'},403);
    const normalized=code.trim().replace(/[- ]/g,'').toUpperCase();
    if(!/^[A-F0-9]{32}$/.test(normalized))return reply({error:'Check your download code.'},403);
    const key=createHash('sha256').update(normalized).digest('hex');
    const collection=COLLECTIONS[key];
    if(!collection)return reply({error:'Check your download code.'},403);
    if(part===undefined)return reply(collection);
    if(!Number.isInteger(part)||part<1||part>5)return reply({error:'Invalid file selection.'},400);
    const file=collection.files.find(f=>f.part===part);
    if(!file)return reply({error:'Invalid file selection.'},400);
    const validUntil=Date.now()+10*60*1000;
    const token=await issueSignedToken({pathname:file.filename,operations:['get'],validUntil});
    const {presignedUrl}=await presignUrl(token,{pathname:file.filename,operation:'get',access:'private',validUntil});
    return reply({url:presignedUrl});
  }catch(error){
    if(error instanceof SyntaxError)return reply({error:'Invalid request.'},400);
    return reply({error:'We could not prepare your download just now. Please try again.'},503);
  }
}
