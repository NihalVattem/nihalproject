import handler from 'vinext/server/fetch-handler';
export default {
 fetch(request:Request,env:Cloudflare.Env,ctx:ExecutionContext){
  const url=new URL(request.url);
  if(url.pathname.startsWith('/api/')&&!['GET','HEAD','OPTIONS'].includes(request.method)&&request.headers.get('origin')!==url.origin){
   return Response.json({error:'Invalid request origin.'},{status:403});
  }
  const headers=new Headers(request.headers);
  for(const name of [...headers.keys()])if(name.startsWith('oai-authenticated-'))headers.delete(name);
  return handler.fetch(new Request(request,{headers}),env,ctx);
 }
};
