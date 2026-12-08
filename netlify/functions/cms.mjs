import { getStore } from '@netlify/blobs';
import { createHandler } from '../../lib/cms.mjs';
export default async req=>createHandler({store:()=>getStore({name:'digital-assessment-content',consistency:'strong'}),assets:()=>getStore({name:'digital-assessment-assets',consistency:'strong'}),secret:process.env.CMS_ADMIN_PASSWORD})(req);
