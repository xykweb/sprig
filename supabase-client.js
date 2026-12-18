'use strict';
// Auth and Data API via native fetch: no remote JavaScript library is required.
class SprigCloud {
  constructor({config,storage,storageKey,fetcher=fetch,onStatus=()=>{}}) {
    this.config=config;this.storage=storage;this.storageKey=storageKey;this.fetcher=fetcher;this.onStatus=onStatus;
    this.pending=null;this.running=null;this.timer=null;this.session=null;this.lastAck=null;
    try {this.session=JSON.parse(storage.getItem(storageKey));}catch{}
  }
  async request(path,body,token) {
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),this.config.TimeoutMilliseconds);
    try {
      const response=await this.fetcher(this.config.Url+path,{method:'POST',signal:controller.signal,headers:{apikey:this.config.PublishableKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
      let data;try{data=await response.json();}catch{data=null;}
      if(!response.ok){const error=Error(data?.message||data?.msg||data?.error_description||'Unable to save your answers. Please try again.');error.status=response.status;error.code=data?.code;throw error;}
      return data;
    }catch(error){if(error.name==='AbortError')throw Error('Saving timed out. Your answers are kept on this device. Please try again.');throw error;}
    finally{clearTimeout(timer);}
  }
  async identity(force=false) {
    if(!force&&this.session?.access_token&&this.session.expires_at>Date.now()/1000+60)return this.session;
    const previous=this.session;
    const data=previous?.refresh_token
      ?await this.request('/auth/v1/token?grant_type=refresh_token',{refresh_token:previous.refresh_token})
      :await this.request('/auth/v1/signup',{});
    if(!data?.access_token||!data.user?.id)throw Error('Could not start a secure study session. Please try again.');
    if(previous?.user?.id&&previous.user.id!==data.user.id)throw Error('Study session identity changed. Please return using your original browser tab.');
    this.session={...data,expires_at:data.expires_at||Date.now()/1000+data.expires_in};
    this.storage.setItem(this.storageKey,JSON.stringify(this.session));
    return this.session;
  }
  schedule(job) {
    this.pending=structuredClone(job);
    clearTimeout(this.timer);
    this.timer=setTimeout(()=>{this.drain().catch(()=>{});},1200);
  }
  async send(job) {
    let identity=await this.identity();
    let ack;
    try{ack=await this.request('/rest/v1/rpc/sprig_save_response',{p_record:job.Record,p_events:job.Events,p_revision:job.Revision},identity.access_token);}
    catch(error){if(error.status!==401)throw error;identity=await this.identity(true);ack=await this.request('/rest/v1/rpc/sprig_save_response',{p_record:job.Record,p_events:job.Events,p_revision:job.Revision},identity.access_token);}
    if(ack?.ResponseId!==job.Record.ResponseId||ack.Revision!==job.Revision||Boolean(ack.Finished)!==job.Record.Finished||job.Record.Finished&&ack.CompletionCode!=='A992F91650')throw Error('The server could not confirm this submission. Please try again.');
    this.lastAck=ack;return ack;
  }
  drain() {
    if(this.running)return this.running;
    this.running=(async()=>{
      while(this.pending){
        const job=this.pending;this.pending=null;
        try{this.onStatus('Saving');await this.send(job);this.onStatus('Saved');}
        catch(error){if(!this.pending||this.pending.Revision<job.Revision)this.pending=job;this.onStatus('Error',error);throw error;}
      }
      return this.lastAck;
    })().finally(()=>{this.running=null;});
    return this.running;
  }
  async flush(job) {
    clearTimeout(this.timer);
    this.pending=structuredClone(job);
    // An older in-flight request may fail; the explicit submission still gets a bounded retry.
    if(this.running){try{await this.running;}catch{}}
    for(let attempt=0;attempt<3;attempt++){
      if(this.lastAck?.ResponseId===job.Record.ResponseId&&this.lastAck.Revision===job.Revision&&this.lastAck.Finished===job.Record.Finished)return this.lastAck;
      this.pending=structuredClone(job);
      try{return await this.drain();}
      catch(error){if(error.status&&error.status<500&&error.status!==429)throw error;if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,500*2**attempt));}
    }
  }
}
